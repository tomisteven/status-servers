const StatusBadge = ({ status }) => {
    const statusMap = {
        online: { label: 'Online', class: 'online' },
        offline: { label: 'Offline', class: 'offline' },
        pending: { label: 'Verificando...', class: 'pending' },
        error: { label: 'Error', class: 'error' },
    };

    const statusInfo = statusMap[status] || statusMap.pending;

    return (
        <span className={`status-badge ${statusInfo.class}`}>
            {statusInfo.label}
        </span>
    );
};

export default StatusBadge;
