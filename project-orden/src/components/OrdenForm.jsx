

const OrdenForm = ({ formData, onChange, onSubmit, onCancel }) => {

    
    return (
        <div className="orden-form">
            <h1>Nueva Orden</h1>
            <p>Completa los datos para generar la orden de trabajo y asignar al técnico responsable</p>

            <form onSubmit={onSubmit}>
                <div className="form-grid">
                    <div>
                        <label>Cliente</label>
                        <select name="cliente" value={formData.cliente} onChange={onChange} required>
                            <option value="">Selecciona cliente</option>
                            <option value="Carlos Pingo">Carlos Pingo</option>
                            <option value="Juan Quino">Juan Quino</option>
                        </select>
                    </div>
                    <div>
                        <label>Equipo</label>
                        <select name="equipo" value={formData.equipo} onChange={onChange} required>
                            <option value="">Selecciona equipo del cliente</option>
                            <option value="TI">Tecnologia e Información</option>
                            <option value="Sec">Seguridad</option>
                        </select>
                    </div>
                </div>
                <div className="form-grid">
                    <div>
                        <label>Fecha último mantenimiento</label>
                        <input 
                            type="date" 
                            name="fecha_ultimo_mantenimiento"
                            value={formData.fecha_ultimo_mantenimiento}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Tipo de atención</label>
                        <select name="tipo_atencion" value={formData.tipo_atencion} onChange={onChange} required>
                            <option value="preventivo">Preventivo</option>
                        </select>
                    </div>
                </div>
                <div className="form-grid">
                    <div>
                        <label>Técnico responsable</label>
                        <select name="tecnico" value={formData.tecnico} onChange={onChange} required>
                            <option value="">Selecciona técnico responsable</option>
                            <option value="Sandra Ruiz">Sandra Ruiz</option>
                        </select>
                    </div>
                    <div>
                        <label>Prioridad</label>
                        <select name="prioridad" value={formData.prioridad} onChange={onChange} required>
                            <option value="baja">Baja</option>
                            <option value="media">Media</option>
                            <option value="alta">Alta</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label>Observaciones</label>
                    <textarea 
                        name="observaciones" 
                        required
                        value={formData.observaciones}
                        onChange={onChange}
                        placeholder="Información Adicional">
                    </textarea>
                </div>

                <div className="buttons-grid">
                    <button type="button" onClick={onCancel} className="btn-cancel">Cancelar</button>
                    <button type="submit" className="btn-save">Guardar Orden</button>
                </div>

            </form>    
        
        </div>
    )
}

export default OrdenForm;