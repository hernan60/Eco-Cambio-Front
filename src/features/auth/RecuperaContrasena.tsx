import React, { useState } from "react";
import "./RecuperaContrasena.css"; // 🔹 ojo, el nombre debe coincidir

const API_URL = "http://localhost:3000/user";

const RecuperaContrasena = () => {
  const [correo, setCorreo] = useState("");
  const [pregunta, setPregunta] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [nuevaContrasena, setNuevaContrasena] = useState("");
  const [paso, setPaso] = useState(1);
  const [mensaje, setMensaje] = useState("");

  const pedirPregunta = async () => {
    try {
      const res = await fetch(`${API_URL}/pedirPregunta`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo }),
      });
      const data = await res.json();
      if (res.ok) {
        setPregunta(data.pregunta);
        setPaso(2);
      } else {
        setMensaje(data.message);
      }
    } catch {
      setMensaje("Error de conexión");
    }
  };

  const validarRespuesta = async () => {
    try {
      const res = await fetch(`${API_URL}/solicitarRespuesta`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, respuesta }),
      });
      const data = await res.json();
      if (res.ok) {
        setPaso(3);
      } else {
        setMensaje(data.message);
      }
    } catch {
      setMensaje("Error de conexión");
    }
  };

  const resetContrasena = async () => {
    try {
      const res = await fetch(`${API_URL}/resetContrasena/${correo}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contrasena: nuevaContrasena }),
      });
      const data = await res.json();
      if (res.ok) {
        setMensaje("Contraseña actualizada correctamente ✅");
      } else {
        setMensaje(data.message);
      }
    } catch {
      setMensaje("Error de conexión");
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <div className="icon-lock">🔒</div>
        <h2>Recuperar Contraseña</h2>
        <p>Por favor sigue los pasos para restablecer tu contraseña</p>

        {paso === 1 && (
          <form
            className="form-forgot"
            onSubmit={(e) => {
              e.preventDefault();
              pedirPregunta();
            }}
          >
            <input
              type="email"
              placeholder="Ingresa tu correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
            <button type="submit">Validar correo</button>
          </form>
        )}

        {paso === 2 && (
          <form
            className="form-forgot"
            onSubmit={(e) => {
              e.preventDefault();
              validarRespuesta();
            }}
          >
            <p>{pregunta}</p>
            <input
              type="text"
              placeholder="Tu respuesta"
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
              required
            />
            <button type="submit">Validar respuesta</button>
          </form>
        )}

        {paso === 3 && (
          <form
            className="form-forgot"
            onSubmit={(e) => {
              e.preventDefault();
              resetContrasena();
            }}
          >
            <input
              type="password"
              placeholder="Nueva contraseña"
              value={nuevaContrasena}
              onChange={(e) => setNuevaContrasena(e.target.value)}
              required
            />
            <button type="submit">Guardar cambios</button>
          </form>
        )}

        {mensaje && <p className="mensaje">{mensaje}</p>}
        <a href="/login" className="back-link">
          ← Volver al login
        </a>
      </div>
    </div>
  );
};

export default RecuperaContrasena;
