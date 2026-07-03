import { useEffect, useState } from "react";
import axios from "axios";

function LibrosSeccion() {
  const [libros, setLibros] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLibros = async () => {
      setCargando(true);
      setError(null);
      try {
        const respuesta = await axios.get('http://localhost:3000/api/libros');
        if (respuesta.data.estado) {
          setLibros(respuesta.data.data);
        }
      } catch (err) {
        setError('No se pudo conectar con el servidor.');
      } finally {
        setCargando(false);
      }
    };
    fetchLibros();
  }, []);

  const buscarDetalle = async (id) => {
    setError(null);
    try {
      const respuesta = await axios.get(`http://localhost:3000/api/libros/${id}`);
      if (respuesta.data.estado) {
        setSeleccionado(respuesta.data.data);
      }
    } catch (err) {
      setError('Error al cargar el detalle del libro.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Catálogo de Libros</h2>

      {/* Estados Visuales */}
      {cargando && <p className="text-blue-500">Cargando libros...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!cargando && libros.length === 0 && !error && <p>No hay libros registrados.</p>}

      <div className="grid grid-cols-2 gap-4">
        {/* Lista */}
        <div>
          {libros.map((libro) => (
            <div 
              key={libro.id} 
              onClick={() => buscarDetalle(libro.id)}
              className="p-3 border my-2 cursor-pointer hover:bg-gray-100"
            >
              <p className="font-semibold">{libro.titulo}</p>
              <p className="text-sm text-gray-600">Autor: {libro.autor}</p>
            </div>
          ))}
        </div>

        {/* Ficha Técnica */}
        <div className="border p-4 bg-gray-50">
          {seleccionado ? (
            <div>
              <h3 className="text-xl font-bold">{seleccionado.titulo}</h3>
              <p><strong>Autor:</strong> {seleccionado.autor}</p>
              <p><strong>Editorial:</strong> {seleccionado.editorial}</p>
              <p><strong>Páginas:</strong> {seleccionado.paginas}</p>
              <p className="mt-2"><em>{seleccionado.sinopsis}</em></p>
            </div>
          ) : (
            <p className="text-gray-500">Selecciona un libro para ver su ficha.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default LibrosSeccion;