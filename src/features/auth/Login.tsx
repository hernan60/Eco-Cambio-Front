import { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Correo:", email, "Contraseña:", password);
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
          <span className="icon">👤</span>
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <span className="icon">🔒</span>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn">
          Iniciar sesión
        </button>
      </form>

      {/* Links */}
      <div className="links">
        <a href="#">Registrarse</a>
        <a href="#">¿Olvidaste la contraseña?</a>
      </div>
     
    </div>
  );
}

export default Login;
