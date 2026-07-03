import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Libro = sequelize.define('Libro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        },
    titulo: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    autor: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    isbn: {
      type: DataTypes.STRING,
    },
    paginas: {
      type: DataTypes.INTEGER,

    },
    editorial: {
      type: DataTypes.STRING,

    },
    sinopsis: {
      type: DataTypes.TEXT,

    }
}, 
{
    tableName: 'libros',
    timestamps: false,
  });

export default Libro;