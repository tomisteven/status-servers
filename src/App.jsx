import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ClientCard from './components/ClientCard';
import ClientModal from './components/ClientModal';
import * as api from './services/api';

function App() {
    const [clients, setClients] = useState([]);
    const [stats, setStats] = useState({ total: 0, online: 0, offline: 0, error: 0 });
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Cargar y verificar estados
    const loadClients = useCallback(async () => {
        try {
            setIsRefreshing(true);
            const data = await api.checkAllStatus();
            setClients(data.clients);
            setStats(data.stats);
        } catch (error) {
            console.error('Error loading clients:', error);
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    }, []);

    // Cargar al iniciar
    useEffect(() => {
        loadClients();
    }, [loadClients]);

    // Auto-refresh cada 30 segundos
    useEffect(() => {
        const interval = setInterval(loadClients, 30000);
        return () => clearInterval(interval);
    }, [loadClients]);

    // Verificar un cliente específico
    const handleRefreshClient = async (id) => {
        try {
            const updatedClient = await api.checkClientStatus(id);
            setClients(prev => prev.map(c => c.id === id ? updatedClient : c));

            // Recalcular stats
            const newClients = clients.map(c => c.id === id ? updatedClient : c);
            setStats({
                total: newClients.length,
                online: newClients.filter(c => c.status === 'online').length,
                offline: newClients.filter(c => c.status === 'offline').length,
                error: newClients.filter(c => c.status === 'error').length
            });
        } catch (error) {
            console.error('Error refreshing client:', error);
        }
    };

    // Guardar cliente (crear o actualizar)
    const handleSaveClient = async (formData, clientId) => {
        try {
            if (clientId) {
                await api.updateClient(clientId, formData);
            } else {
                await api.createClient(formData);
            }
            setIsModalOpen(false);
            setEditingClient(null);
            loadClients();
        } catch (error) {
            console.error('Error saving client:', error);
        }
    };

    // Eliminar cliente
    const handleDeleteClient = async (id) => {
        if (!window.confirm('¿Estás seguro de eliminar este cliente?')) return;

        try {
            await api.deleteClient(id);
            loadClients();
        } catch (error) {
            console.error('Error deleting client:', error);
        }
    };

    // Abrir modal para editar
    const handleEditClient = (client) => {
        setEditingClient(client);
        setIsModalOpen(true);
    };

    // Abrir modal para agregar
    const handleAddClient = () => {
        setEditingClient(null);
        setIsModalOpen(true);
    };

    // Filtrar clientes
    const filteredClients = clients.filter(client => {
        // Filtro por status
        if (filter !== 'all' && client.status !== filter) return false;

        // Filtro por búsqueda
        if (search) {
            const searchLower = search.toLowerCase();
            return (
                client.name.toLowerCase().includes(searchLower) ||
                client.url.toLowerCase().includes(searchLower) ||
                (client.category && client.category.toLowerCase().includes(searchLower))
            );
        }

        return true;
    });

    return (
        <div className="app">
            <Header
                onAddClient={handleAddClient}
                onRefresh={loadClients}
                isRefreshing={isRefreshing}
            />

            <div className="main-layout">
                <Sidebar
                    stats={stats}
                    filter={filter}
                    onFilterChange={setFilter}
                />

                <main className="content">
                    {/* Search Bar */}
                    <div className="search-bar">
                        <div className="search-input-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Buscar por nombre, URL o categoría..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Loading State */}
                    {isLoading ? (
                        <div className="loading">
                            <div className="loading-spinner"></div>
                            <p className="loading-text">Verificando estados de las APIs...</p>
                        </div>
                    ) : filteredClients.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-icon">📡</div>
                            <h3 className="empty-state-title">
                                {clients.length === 0
                                    ? 'No hay clientes registrados'
                                    : 'No se encontraron resultados'}
                            </h3>
                            <p className="empty-state-text">
                                {clients.length === 0
                                    ? 'Agrega tu primer cliente para comenzar a monitorear sus APIs'
                                    : 'Intenta con otros términos de búsqueda o cambia los filtros'}
                            </p>
                            {clients.length === 0 && (
                                <button className="btn btn-primary" onClick={handleAddClient}>
                                    ➕ Agregar Cliente
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="clients-grid">
                            {filteredClients.map(client => (
                                <ClientCard
                                    key={client.id}
                                    client={client}
                                    onEdit={handleEditClient}
                                    onDelete={handleDeleteClient}
                                    onRefresh={handleRefreshClient}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>

            <ClientModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingClient(null);
                }}
                onSave={handleSaveClient}
                client={editingClient}
            />
        </div>
    );
}

export default App;
