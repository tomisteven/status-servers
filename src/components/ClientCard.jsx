import StatusBadge from './StatusBadge';

const ClientCard = ({ client, onEdit, onDelete, onRefresh }) => {
    const formatResponseTime = (ms) => {
        if (!ms) return '-';
        if (ms < 200) return { text: `${ms}ms`, class: 'fast' };
        if (ms < 1000) return { text: `${ms}ms`, class: 'medium' };
        return { text: `${(ms / 1000).toFixed(1)}s`, class: 'slow' };
    };

    const formatLastChecked = (date) => {
        if (!date) return 'Nunca';
        const d = new Date(date);
        return d.toLocaleTimeString('es-AR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    const responseTimeInfo = formatResponseTime(client.responseTime);

    return (
        <div className={`client-card ${client.status || 'pending'}`}>
            <div className="client-card-header">
                <div className="client-info">
                    <h3 className="client-name">{client.name}</h3>
                    <span className="client-category">{client.category || 'General'}</span>
                </div>
                <StatusBadge status={client.status || 'pending'} />
            </div>

            <div className="client-url">
                <span>🔗</span>
                <span title={client.url}>{client.url}</span>
            </div>

            {client.description && (
                <p className="client-description">{client.description}</p>
            )}

            <div className="client-stats">
                <div className="client-stat">
                    <span className="client-stat-label">Tiempo de respuesta</span>
                    <span className={`client-stat-value ${responseTimeInfo.class || ''}`}>
                        {typeof responseTimeInfo === 'object' ? responseTimeInfo.text : responseTimeInfo}
                    </span>
                </div>
                <div className="client-stat">
                    <span className="client-stat-label">Status Code</span>
                    <span className="client-stat-value">
                        {client.statusCode || '-'}
                    </span>
                </div>
                <div className="client-stat">
                    <span className="client-stat-label">Última verificación</span>
                    <span className="client-stat-value">
                        {formatLastChecked(client.lastChecked)}
                    </span>
                </div>
            </div>

            <div className="card-actions">
                <button className="btn btn-secondary" onClick={() => onRefresh(client.id)}>
                    🔄 Verificar
                </button>
                <button className="btn btn-secondary" onClick={() => onEdit(client)}>
                    ✏️ Editar
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(client.id)}>
                    🗑️
                </button>
            </div>
        </div>
    );
};

export default ClientCard;
