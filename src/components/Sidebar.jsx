const Sidebar = ({ stats, filter, onFilterChange }) => {
    const filters = [
        { id: 'all', label: 'Todos', icon: '📋' },
        { id: 'online', label: 'Online', icon: '🟢' },
        { id: 'offline', label: 'Offline', icon: '🔴' },
        { id: 'pending', label: 'Pendientes', icon: '🟡' },
    ];

    return (
        <aside className="sidebar">
            {/* Stats Card */}
            <div className="sidebar-card">
                <h3 className="sidebar-title">Estadísticas</h3>
                <div className="stats-grid">
                    <div className="stat-item">
                        <div className="stat-icon total">📊</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.total}</div>
                            <div className="stat-label">Total Clientes</div>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon online">✓</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.online}</div>
                            <div className="stat-label">Online</div>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon offline">✗</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.offline}</div>
                            <div className="stat-label">Offline</div>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon error">⚠</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.error || 0}</div>
                            <div className="stat-label">Errores</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters Card */}
            <div className="sidebar-card">
                <h3 className="sidebar-title">Filtros</h3>
                <div className="filter-list">
                    {filters.map(f => (
                        <div
                            key={f.id}
                            className={`filter-item ${filter === f.id ? 'active' : ''}`}
                            onClick={() => onFilterChange(f.id)}
                        >
                            <span>{f.icon}</span>
                            <span>{f.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
