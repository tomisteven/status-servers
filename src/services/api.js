// Datos iniciales de clientes
const DEFAULT_CLIENTS = [
    {
        "id": "1769009761601",
        "name": "Doctor Aecos",
        "url": "https://api.doctoraecos.com/health",
        "description": "",
        "category": "Vitalmed",
        "createdAt": "2026-01-21T15:36:01.601Z"
    },
    {
        "id": "1769010814445",
        "name": "Al vuelo mayorista",
        "url": "http://api.alvuelomayorista.com/health",
        "description": "",
        "category": "Importadora",
        "createdAt": "2026-01-21T15:53:34.445Z"
    },
    {
        "id": "1769010944433",
        "name": "Movex",
        "url": "https://api.movexapp.com.ar/",
        "description": "",
        "category": "Gym",
        "createdAt": "2026-01-21T15:55:44.433Z"
    }
];

const STORAGE_KEY = 'status-monitor-clients';

// Helper para leer clientes desde localStorage
const getStoredClients = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Primera vez: cargar datos por defecto
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CLIENTS));
    return DEFAULT_CLIENTS;
};

// Helper para guardar clientes
const saveClients = (clients) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
};

// Verificar status de una URL (client-side)
const checkUrlStatus = async (url) => {
    const startTime = Date.now();

    try {
        // Usamos un proxy CORS para evitar problemas
        // O intentamos hacer la petición directamente
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(url, {
            method: 'HEAD', // HEAD es más rápido
            mode: 'no-cors', // Permite requests sin CORS (no podemos leer la respuesta, pero sabemos si funcionó)
            signal: controller.signal
        });

        clearTimeout(timeoutId);
        const responseTime = Date.now() - startTime;

        // Con no-cors, si no hay error, asumimos que está online
        return {
            status: 'online',
            statusCode: 200, // Asumido porque no-cors no da acceso al status real
            responseTime,
            lastChecked: new Date().toISOString()
        };
    } catch (error) {
        const responseTime = Date.now() - startTime;

        // Si hay error de abort, es timeout
        if (error.name === 'AbortError') {
            return {
                status: 'offline',
                statusCode: null,
                responseTime: null,
                error: 'Timeout - No responde',
                lastChecked: new Date().toISOString()
            };
        }

        // Otros errores (network, CORS bloqueado completamente, etc)
        return {
            status: 'offline',
            statusCode: null,
            responseTime: responseTime > 0 ? responseTime : null,
            error: error.message,
            lastChecked: new Date().toISOString()
        };
    }
};

// Obtener todos los clientes
export const getClients = async () => {
    return getStoredClients();
};

// Verificar status de todos los clientes
export const checkAllStatus = async () => {
    const clients = getStoredClients();

    const statusPromises = clients.map(async (client) => {
        const statusInfo = await checkUrlStatus(client.url);
        return {
            ...client,
            ...statusInfo
        };
    });

    const results = await Promise.all(statusPromises);

    // Estadísticas
    const stats = {
        total: results.length,
        online: results.filter(c => c.status === 'online').length,
        offline: results.filter(c => c.status === 'offline').length,
        error: results.filter(c => c.status === 'error').length
    };

    return { clients: results, stats };
};

// Verificar status de un cliente
export const checkClientStatus = async (id) => {
    const clients = getStoredClients();
    const client = clients.find(c => c.id === id);

    if (!client) {
        throw new Error('Cliente no encontrado');
    }

    const statusInfo = await checkUrlStatus(client.url);
    return {
        ...client,
        ...statusInfo
    };
};

// Crear nuevo cliente
export const createClient = async (clientData) => {
    const clients = getStoredClients();

    const newClient = {
        id: Date.now().toString(),
        name: clientData.name,
        url: clientData.url,
        description: clientData.description || '',
        category: clientData.category || 'General',
        createdAt: new Date().toISOString()
    };

    clients.push(newClient);
    saveClients(clients);

    return newClient;
};

// Actualizar cliente
export const updateClient = async (id, clientData) => {
    const clients = getStoredClients();
    const index = clients.findIndex(c => c.id === id);

    if (index === -1) {
        throw new Error('Cliente no encontrado');
    }

    clients[index] = {
        ...clients[index],
        name: clientData.name || clients[index].name,
        url: clientData.url || clients[index].url,
        description: clientData.description !== undefined ? clientData.description : clients[index].description,
        category: clientData.category || clients[index].category,
        updatedAt: new Date().toISOString()
    };

    saveClients(clients);
    return clients[index];
};

// Eliminar cliente
export const deleteClient = async (id) => {
    const clients = getStoredClients();
    const index = clients.findIndex(c => c.id === id);

    if (index === -1) {
        throw new Error('Cliente no encontrado');
    }

    clients.splice(index, 1);
    saveClients(clients);

    return { message: 'Cliente eliminado correctamente' };
};

// Exportar clientes como JSON (para backup)
export const exportClients = () => {
    const clients = getStoredClients();
    const dataStr = JSON.stringify({ clients }, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'status-monitor-clients.json';
    a.click();

    URL.revokeObjectURL(url);
};

// Importar clientes desde JSON
export const importClients = (jsonData) => {
    try {
        const data = JSON.parse(jsonData);
        if (data.clients && Array.isArray(data.clients)) {
            saveClients(data.clients);
            return data.clients;
        }
        throw new Error('Formato inválido');
    } catch (error) {
        throw new Error('Error al importar: ' + error.message);
    }
};
