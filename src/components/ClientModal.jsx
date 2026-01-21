import { useState, useEffect } from 'react';

const ClientModal = ({ isOpen, onClose, onSave, client }) => {
    const [formData, setFormData] = useState({
        name: '',
        url: '',
        description: '',
        category: ''
    });

    useEffect(() => {
        if (client) {
            setFormData({
                name: client.name || '',
                url: client.url || '',
                description: client.description || '',
                category: client.category || ''
            });
        } else {
            setFormData({
                name: '',
                url: '',
                description: '',
                category: ''
            });
        }
    }, [client, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData, client?.id);
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">
                        {client ? 'Editar Cliente' : 'Agregar Cliente'}
                    </h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">
                                Nombre del Cliente *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                placeholder="Ej: API Principal"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="url">
                                URL de la API *
                            </label>
                            <input
                                type="url"
                                id="url"
                                name="url"
                                className="form-input"
                                placeholder="https://api.micliente.com/health"
                                value={formData.url}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="category">
                                Categoría
                            </label>
                            <input
                                type="text"
                                id="category"
                                name="category"
                                className="form-input"
                                placeholder="Ej: Producción, Desarrollo, Cliente"
                                value={formData.category}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="description">
                                Descripción
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                className="form-input"
                                placeholder="Describe brevemente este endpoint..."
                                value={formData.description}
                                onChange={handleChange}
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {client ? 'Guardar Cambios' : 'Agregar Cliente'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientModal;
