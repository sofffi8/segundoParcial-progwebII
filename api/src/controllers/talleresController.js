import Taller from '../models/taller.model.js';

const obtener = async (req, res) => {
  try {
    const data = await Taller.findAll();
    res.json({ estado: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ estado: false, error: 'Error al obtener el taller' });
  }
};

const obtenerPorId = async (req, res) => {
  try {
    const { id } = req.params; // Extrae el id directamente de req.params
    const data = await Taller.findByPk(id);

    if (!data) {
      return res.status(404).json({ estado: false, mensaje: 'Taller no encontrado' });
    }

    res.json({ estado: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ estado: false, error: 'Error al obtener el taller' });
  }
};

export { obtener, obtenerPorId };