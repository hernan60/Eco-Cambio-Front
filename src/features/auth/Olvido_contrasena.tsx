import { useState } from "react";
import { Link } from "react-router-dom";
import "./Olvido_contrasena.css";

function OlvidoContrasena() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Correo enviado a: ${email}`);
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <div className="icon-lock">🔒</div>
        <h2>¿Olvidaste tu contraseña?</h2>
        <p>Ingresa tu correo electrónico para restablecer tu contraseña.</p>

        <form onSubmit={handleSubmit} className="form-forgot">
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Enviar</button>
        </form>

        <Link to="/login" className="back-link">
          Volver a inicio de sesión
        </Link>
      </div>
    </div>
  );
}

export default OlvidoContrasena;
