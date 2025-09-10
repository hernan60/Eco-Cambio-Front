import React, { useState } from "react";
import "./Crear_cuenta.css";

export default function Register() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    contrasena: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Registro con:", formData);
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
            name="email"
            placeholder="Email"
            value={formData.email}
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

        <button type="submit" className="register-button">
          Crear cuenta
        </button>
      </form>
    </div>
  );
}
