import "./Perfil.css";
import ecoLogo from "/eco-logo.png"; // Usa tu logo en public
import { useNavigate } from "react-router-dom";

export default function Perfil() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Aquí puedes limpiar el localStorage si guardas el token
    localStorage.removeItem("token");

    // Redirigir al inicio
    navigate("/");
  };

  return (
    <div className="perfil-container">
      {/* Logo */}
      <div className="perfil-logo">
        <img src={ecoLogo} alt="Eco Cambio Logo" />
      </div>

      {/* Título */}
      <h2 className="perfil-title">Mi perfil</h2>

      {/* Opciones */}
      <div className="perfil-menu">
        <button className="perfil-item">
          <span className="icon">📧</span> Correo
        </button>
        <button className="perfil-item">
          <span className="icon">📰</span> Mis publicaciones
        </button>
        <button className="perfil-item">
          <span className="icon">🛒</span> Mis compras
        </button>
        <button className="perfil-item">
          <span className="icon">📜</span> Política de privacidad
        </button>
        <button className="perfil-item">
          <span className="icon">💬</span> Mensajes
        </button>
        <button className="perfil-item cerrar" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
