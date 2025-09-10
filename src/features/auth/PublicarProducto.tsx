import React, { useState } from "react";
import "./PublicarProducto.css";

export default function PublicarProducto() {
  const [imagen, setImagen] = useState<string | null>(null);

  const handleImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImagen(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Producto publicado 🚀");
  };

  return (
    <div className="publicar-container">
      <header className="publicar-header">
        <div className="publicar-logo">
          <img src="/eco-logo.png" alt="Eco Cambio Logo" />
        </div>
        <h2 className="publicar-title">Publicar producto</h2>
      </header>

      <main className="publicar-main">
        <form className="publicar-form" onSubmit={handleSubmit}>
          <label>Nombre del producto</label>
          <input type="text" placeholder="Ej: Camiseta reciclada" required />

          <label>Agregar fotos</label>
          <div className="foto-box" onClick={() => document.getElementById('file-upload')?.click()}>
            <label className="foto-label">📷 Agregar fotos</label>
            <input id="file-upload" type="file" accept="image/*" onChange={handleImagen} hidden />
          </div>

          {imagen && <img src={imagen} alt="Vista previa" className="preview" />}

          <label>Descripción</label>
          <textarea placeholder="Ej: Describe el estado del producto, su historia, cómo se puede reutilizar, etc." />

          <label>Categoría</label>
          <select>
            <option value="ropa">Ropa</option>
            <option value="electro">Electrodomésticos</option>
            <option value="libros">Libros</option>
            <option value="otros">Otros</option>
          </select>

          <div className="row">
            <div className="col">
              <label>Ubicación</label>
              <input type="text" placeholder="Ciudad" />
            </div>

            <div className="col">
              <label>Condición del producto</label>
              <div className="radio-group">
                <label><input type="radio" name="condicion" defaultChecked /> Nuevo</label>
                <label><input type="radio" name="condicion" /> Usado en buen estado</label>
                <label><input type="radio" name="condicion" /> Para piezas o reparación</label>
              </div>
            </div>
          </div>

          <label>Tipo de intercambio</label>
          <div className="radio-group">
            <label><input type="radio" name="intercambio" /> Donación</label>
            <label><input type="radio" name="intercambio" /> Intercambio</label>
            <label><input type="radio" name="intercambio" /> Venta ecológica</label>
          </div>

          <button type="submit" className="btn-publicar">Publicar</button>
        </form>
      </main>
    </div>
  );
}
