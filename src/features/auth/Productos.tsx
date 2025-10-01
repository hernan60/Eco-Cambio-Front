// App.js
import React from "react";
import { FaSearch, FaHome, FaUser, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // 👈 Importa useNavigate
import "./Productos.css";

const productos = [
  {
    id: 1,
    nombre: "Camiseta ecológica reciclada",
    precio: "$10.000 COP",
    ubicacion: "Medellín",
    imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    descripcion:
      "Camiseta hecha con materiales 100% reciclados y teñida con tintes naturales. Perfecta para un estilo sostenible.",
  },
  {
    id: 2,
    nombre: "Camiseta ecológica reciclada",
    precio: "$15.000 COP",
    ubicacion: "Bogotá",
    imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
    descripcion:
      "Versión premium de camiseta reciclada con mayor durabilidad y comodidad.",
  },
  {
    id: 3,
    nombre: "Portátil de segunda",
    precio: "Donación",
    ubicacion: "Medellín",
    imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    descripcion:
      "Portátil en buenas condiciones, ideal para estudiantes y donaciones solidarias.",
  },
  {
    id: 4,
    nombre: "Portátil de segunda",
    precio: "$300.000 COP",
    ubicacion: "Medellín",
    imagen: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    descripcion:
      "Portátil usado con 8GB RAM y disco SSD, perfecto para trabajo ligero.",
  },
];

function App() {
  const navigate = useNavigate(); // 👈 Hook para navegación

  return (
    <div className="app-container">
      {/* 🔍 Barra superior */}
      <header className="top-bar">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Buscar" />
      </header>

      {/* 📦 Lista de productos */}
      <main className="productos-lista">
        {productos.map((p) => (
          <div key={p.id} className="producto-card">
            <img src={p.imagen} alt={p.nombre} />
            <div className="producto-info">
              <h3>{p.nombre}</h3>
              <p className="precio">{p.precio}</p>
              <p className="ubicacion">📍 {p.ubicacion}</p>
              {/* Botón Ver más */}
              <button
                className="btn-ver-mas"
                onClick={() => navigate("/producto_descripcion", { state: p })} // 👈 Pasamos el producto
              >
                Ver más
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* 📱 Bottom Navigation */}
      <nav className="bottom-nav">
        <FaHome />
        <FaSearch />
        <FaUser onClick={() => navigate("/perfil")} style={{ cursor: "pointer" }} />
        <FaShoppingCart />
      </nav>
    </div>
  );
}

export default App;
