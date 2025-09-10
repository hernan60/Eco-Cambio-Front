import React from "react";
import "./Producto_descripcion.css";

export default function ProductDescription() {
  return (
    <div className="product-container">
      <h2 className="product-title">Descripción del producto</h2>

      {/* Imagen desde la web */}
      <div className="product-image">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Tshirt.svg/640px-Tshirt.svg.png"
          alt="Camiseta ecológica"
        />
      </div>

      {/* Contenido */}
      <div className="product-info">
        <h3 className="product-name">
          Camiseta ecológica reciclada <br />
          <span className="product-price">$10.000 COP</span>
        </h3>

        <p className="product-description">
          Esta camiseta está hecha con materiales 100% reciclados y teñida con
          tintes naturales. Perfecta para quienes buscan vestir con estilo y
          cuidar el planeta. Está en excelente estado y lista para una segunda
          vida.
        </p>

        <p className="product-meta">
          <strong>Condición:</strong> Usado en buen estado <br />
          <strong>Ubicación:</strong> Medellín
        </p>

        {/* Ícono de carrito */}
        <div className="cart-icon">🛒</div>
      </div>
    </div>
  );
}
