import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Taller = sequelize.define('Taller', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    profesor: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    duracionMeses: {
      type: DataTypes.INTEGER,
    },
    costo: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,

    },
    diaHorario: {
      type: DataTypes.STRING,

    },
    requisitos: {
      type: DataTypes.TEXT,

    }
}, 
{
    tableName: 'talleres',
    timestamps: false,
  });

export default Taller;