 import { useState } from 'react'
import './App.css'

import OrdenForm from './components/OrdenForm'

function App() {

    const [formData, setFormData] = useState({
      cliente: "",
      equipo: "",
      tecnico: "",
      fecha_ultimo_mantenimiento: "",
      tipo_atencion: "Preventivo",
      prioridad: "Media",
      observaciones: ""
    })

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({
        ...formData,
        [name]: value
      });
    };
    
    const resetForm = () => {
      setFormData({
        cliente: "",
        equipo: "",
        tecnico: "",
        fecha_ultimo_mantenimiento: "",
        tipo_atencion: "Preventivo",
        prioridad: "Media",
        observaciones: ""
      });
    };
    
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const res = await fetch("http://localhost:3001/ordenes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        console.log("Orden guardada:", data);
        resetForm()
      } catch (error) {
        console.error("Error al guardar orden:", error);
      }
    };


  return (
    <>
      <OrdenForm 
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
    </>
  )
}

export default App
