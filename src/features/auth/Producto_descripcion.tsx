import { useLocation, useNavigate } from "react-router-dom";
import "./Producto_descripcion.css";

export default function ProductDescription() {
  const location = useLocation();
  const navigate = useNavigate();
  const producto = location.state; // 👈 Aquí llega el producto seleccionado

  if (!producto) {
    return (
      <div className="product-container">
        <h2>No se encontró el producto</h2>
        <button onClick={() => navigate("/productos")}>⬅️ Volver</button>
      </div>
    );
  }

  return (
    <div className="product-container">
      <h2 className="product-title">Descripción del producto</h2>

      {/* Imagen dinámica */}
      <div className="product-image">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      {/* Contenido dinámico */}
      <div className="product-info">
        <h3 className="product-name">
          {producto.nombre} <br />
          <span className="product-price">{producto.precio}</span>
        </h3>

        <p className="product-description">{producto.descripcion}</p>

        <p className="product-meta">
          <strong>Ubicación:</strong> {producto.ubicacion}
        </p>

        <div className="cart-icon">🛒</div>

        <button className="btn-volver" onClick={() => navigate("/productos")}>
          ⬅️ Volver
        </button>
      </div>
    </div>
  );
}
