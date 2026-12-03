import {  Routes, Route } from "react-router-dom";
import Layout from './components/layout/Layout.jsx';
import Productos from './pages/Productos.jsx'; 
import Inicio from './pages/inicio/Inicio.jsx';
import { AgregarProducto } from './pages/AgregarProducto';
import Login from './pages/Login.jsx';

function App() {

  return (
    
   
      <Routes>
          <Route path='/' element={< Login />} />
        <Route element={<Layout />}>

          <Route path='/inicio' element={< Inicio />} />
          <Route path='/agregarproducto' element={< AgregarProducto />} />
          <Route path='/productos' element={<Productos />}/>
          <Route path='/producto/:id' element={<h1>Producto con ID</h1>}/>
          <Route path='/carrito' element={<h1>El carrito</h1>}/>
          <Route path='/perfil' element={<h1>Perfil</h1>}/>
        </Route>

      </Routes>
    
  )

};

export default App;
