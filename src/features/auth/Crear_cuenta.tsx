import React, { useState } from "react";
import "./Crear_cuenta.css";

export default function Register() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    contrasena: "",
    pregunta: "",
    respuesta: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje(""); // Limpiamos el mensaje antes de un nuevo intento

    try {
      const response = await fetch("http://localhost:3000/user/registro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje("✅ Registro exitoso: " + data.message);
        console.log("Registro exitoso:", data);
      } else {
        setMensaje("❌ Error: " + data.message);
        console.error("Error del backend:", data.message);
      }
    } catch (error) {
      setMensaje("❌ Error de conexión. Por favor, intente de nuevo más tarde.");
      console.error("Error de conexión:", error);
    }
  };

  return (
    <div className="register-container">
      {/* Logo */}
      <img src="/eco-logo.png" alt="Eco Cambio Logo" className="register-logo" />

      {/* Formulario */}
      <form className="register-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <span className="icon">👤</span>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">✉️</span>
          <input
            type="email"
            name="correo"
            placeholder="Correo"
            value={formData.correo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">📞</span>
          <input
            type="tel"
            name="telefono"
            placeholder="Teléfono"
            value={formData.telefono}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">🔒</span>
          <input
            type="password"
            name="contrasena"
            placeholder="Contraseña"
            value={formData.contrasena}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">❓</span>
          <input
            type="text"
            name="pregunta"
            placeholder="Pregunta de seguridad"
            value={formData.pregunta}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">💬</span>
          <input
            type="text"
            name="respuesta"
            placeholder="Respuesta"
            value={formData.respuesta}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="register-button">
          Crear cuenta
        </button>
      </form>

      {/* Mensaje de feedback */}
      {mensaje && <p className="register-message">{mensaje}</p>}
    </div>
  );
}