import { useEffect, useState } from "react";
import axios from "axios";

function SeccionTalleres() {
  const [talleres, setTalleres] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTalleres = async () => {
      setCargando(true);
      setError(null);
      try {
        const respuesta = await axios.get('http://localhost:3000/api/talleres');
        if (respuesta.data.estado) {
          setTalleres(respuesta.data.data);
        }
      } catch (err) {
        setError('No se pudo cargar la agenda de talleres.');
      } finally {
        setCargando(false);
      }
    };
    fetchTalleres();
  }, []);

  const buscarDetalle = async (id) => {
    setError(null);
    try {
      const respuesta = await axios.get(`http://localhost:3000/api/talleres/${id}`);
      if (respuesta.data.estado) {
        setSeleccionado(respuesta.data.data);
      }
    } catch (err) {
      setError('Error al cargar el detalle del taller.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
    <h2 className="text-xl font-bold mb-4">Agenda de Talleres</h2>

      {cargando && <p className="text-blue-500">Cargando talleres...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!cargando && talleres.length === 0 && !error && <p>No hay talleres vigentes.</p>}

      <div className="grid grid-cols-2 gap-4">
        {/* Lista */}
        <div>
          {talleres.map((t) => (
            <div 
              key={t.id} 
              onClick={() => buscarDetalle(t.id)}
              className="p-3 border my-2 cursor-pointer hover:bg-gray-100"
            >
              <p className="font-semibold">{t.nombre}</p>
              <p className="text-sm text-gray-600">Costo: ${t.costo}</p>
            </div>
          ))}
        </div>

        {/* Ficha Técnica */}
        <div className="border p-4 bg-gray-50">
          {seleccionado ? (
            <div>
              <h3 className="text-xl font-bold">{seleccionado.nombre}</h3>
              <p><strong>Profesor:</strong> {seleccionado.profesor}</p>
              <p><strong>Costo:</strong> ${seleccionado.costo}</p>
              <p><strong>Duración:</strong> {seleccionado.duracionMeses} meses</p>
              <p><strong>Horarios:</strong> {seleccionado.diaHorario}</p>
              <p className="mt-2"><strong>Requisitos:</strong> {seleccionado.requisitos}</p>
            </div>
          ) : (
            <p className="text-gray-500">Selecciona un taller para ver su ficha.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SeccionTalleres;