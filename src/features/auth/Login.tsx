import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 Importar useNavigate
import "./Login.css";

function Login() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate(); // 👈 Inicializar

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          correo: correo.trim(),
          contrasena: contrasena,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMensaje("❌ " + (data.message || "Error al iniciar sesión"));
        throw new Error(data.message);
      }

      // Guardar token en localStorage
      localStorage.setItem("token", data.createToken);

      setMensaje("✅ Bienvenido " + data.login.nombre);
      console.log("Usuario logueado:", data);

      // 👇 Redirigir a productos si login es exitoso
      navigate("/productos"); 
    } catch (error) {
      console.error("Error en login:", error);
    }
  };

  return (
    <div className="login-container">
      {/* Logo */}
      <div className="logo">
        <img src="/eco-logo.png" alt="Eco Cambio" />
      </div>

      {/* Formulario */}
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <span className="icon">✉️</span>
          <input
            type="email"
            placeholder="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">🔒</span>
          <input
            type="password"
            placeholder="Contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn">
          Iniciar sesión
        </button>
      </form>

      {/* Mensaje de feedback */}
      {mensaje && <p className="login-message">{mensaje}</p>}

      {/* Links */}
      <div className="links">
        <a href="/crear-cuenta">Registrarse</a>
        <a href="/RecuperaContrasena">¿Olvidaste la contraseña?</a>
      </div>
    </div>
  );
}

export default Login;
