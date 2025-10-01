import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./features/auth/Login";
import CrearCuenta from "./features/auth/Crear_cuenta";
import OlvidoContrasena from "./features/auth/Olvido_contrasena";
import Productos from "./features/auth/Productos";
import ProductDescription from "./features/auth/Producto_descripcion";
import Perfil from "./features/auth/Perfil"; 
import PublicarProducto from "./features/auth/PublicarProducto";
import RecuperaContrasena from "./features/auth/RecuperaContrasena";


function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/crear-cuenta" element={<CrearCuenta />} />
          <Route path="/olvido-contrasena" element={<OlvidoContrasena />} />
          <Route path="/RecuperaContrasena" element={<RecuperaContrasena/>} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto_descripcion" element={<ProductDescription />} />
          <Route path="/perfil" element={<Perfil />} /> 
          <Route path="/publicar-producto" element={<PublicarProducto />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
