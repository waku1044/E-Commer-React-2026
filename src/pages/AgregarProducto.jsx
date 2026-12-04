import { useState, useEffect } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export const AgregarProducto = () => {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState(null);
  const [preview, setPreview] = useState(null);
  const [cargando, setCargando] = useState(false);

  const IMGBB_API_KEY = '18bb1c9649f88b8f5c263d9f15f5df1a';

  // Generar vista previa local y limpiar memoria
  useEffect(() => {
    if (!imagen) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(imagen);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imagen]);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImagen(e.target.files[0]);
    }
  };

  const subirImagenImgBB = async (archivo) => {
  const formData = new FormData();
  formData.append('image', archivo);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: 'POST',
    body: formData,
  });

  // Si el servidor responde con error (ej. 500 o 400), leemos como texto en lugar de JSON
  if (!response.ok) {
    const errorTexto = await response.text();
    throw new Error(`Error del servidor ImgBB (${response.status}): ${errorTexto || 'Fallo interno'}`);
  }

  const data = await response.json();

  if (data.success) {
    console.log('es lo que trae de bbimage = ', data)
    return data.data.url;
  } else {
    throw new Error(data.error?.message || 'Error al subir la imagen a ImgBB');
  }
};


  async function handleSend(e) {
    e.preventDefault();
    if (!imagen) {
      alert('Por favor, selecciona una imagen para el producto.');
      return;
    }

    setCargando(true);

    try {
      // 1. Subir imagen a ImgBB
      const imageUrl = await subirImagenImgBB(imagen);

      // 2. Guardar en Firestore
      await addDoc(collection(db, 'productos'), {
        nombre: nombre,
        precio: Number(precio),
        descripcion: descripcion,
        imagenUrl: imageUrl,
        fechaCreacion: new Date(),
      });

      alert('¡Producto guardado con éxito!');

      // 3. Limpiar formulario
      setNombre('');
      setPrecio('');
      setDescripcion('');
      setImagen(null);
      e.target.reset();
    } catch (error) {
      console.error('Error al agregar producto:', error);
      alert('Hubo un problema al guardar el producto.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Agregar Nuevo Producto
      </h2>

      <form onSubmit={handleSend} className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre del producto
          </label>
          <input
            type="text"
            placeholder="Ej. Camiseta de algodón"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Precio
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="0.00"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descripción
          </label>
          <textarea
            placeholder="Detalles del producto..."
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Imagen del producto
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
          />
        </div>

        {preview && (
          <div className="mt-2 flex flex-col items-center p-3 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <p className="text-xs font-medium text-gray-500 mb-2">Vista previa:</p>
            <img
              src={preview}
              alt="Vista previa"
              className="w-36 h-36 object-cover rounded-lg shadow-sm"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={cargando}
          className="mt-2 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg transition-colors shadow-sm"
        >
          {cargando ? 'Subiendo y guardando...' : 'Guardar Producto'}
        </button>
      </form>
    </div>
  );
};
