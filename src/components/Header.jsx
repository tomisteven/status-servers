const Header = ({ onAddClient, onRefresh, isRefreshing }) => {
    return (
        <header className="header">
            <div className="header-content">
                <div className="header-left">
                    <div className="logo">
                        <div className="logo-icon">🌐</div>
                        <span className="logo-text">Status Monitor</span>
                    </div>
                </div>

                <div className="header-actions">
                    <button
                        className="btn btn-secondary btn-icon"
                        onClick={onRefresh}
                        title="Actualizar estados"
                    >
                        <span className={isRefreshing ? 'refreshing' : ''}>🔄</span>
                    </button>
                    <button className="btn btn-primary" onClick={onAddClient}>
                        <span>➕</span>
                        Agregar Cliente
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
