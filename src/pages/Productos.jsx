import Item from '../components/Card/Item.jsx';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config'; // Asegúrate de que esta ruta coincida con la de AgregarProducto

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const productosRef = collection(db, 'productos');
        const snapshot = await getDocs(productosRef);

        const listaProductos = snapshot.docs.map((doc) => {
          const data = doc.data();
          console.log('esto es en data = ',data)
          return {
            id: doc.id,
            ...data,
            // Mapeamos también las propiedades en inglés por si tu componente <Item /> las espera así
            title: data.nombre ,
            price: data.precio ,
            description: data.descripcion ,
            image: data.imagenUrl ,
            
          };
        });
        console.log(listaProductos)
        setProductos(listaProductos);
      } catch (error) {
        console.error('Error cargando productos de Firebase:', error);
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  return (
    <div>
      <div className="flex justify-end p-4">
        <Link
          to="/agregarproducto"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          Agregar producto
        </Link>
      </div>

      {cargando ? (
        <p className="text-center text-gray-500 py-10">Cargando productos...</p>
      ) : productos.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No hay productos cargados todavía.</p>
      ) : (
        <main className="productos-container">
          {productos.map((producto) => (
            <Item key={producto.id} producto={producto} />
          ))}
        </main>
      )}
    </div>
  );
};

export default Productos;
