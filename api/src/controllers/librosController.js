import Libro from '../models/libro.model.js';

const obtener = async (req, res) => {
  try {
    const data = await Libro.findAll();
    res.json({ estado: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ estado: false, error: 'Error al obtener los libros' });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params; // Extrae el id directamente de req.params
    const data = await Libro.findByPk(id);

    if (!data) {
      return res.status(404).json({ estado: false, mensaje: 'Libro no encontrado' });
    }

    res.json({ estado: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ estado: false, error: 'Error al obtener el libro' });
  }
};

export { obtener, obtenerPorId };