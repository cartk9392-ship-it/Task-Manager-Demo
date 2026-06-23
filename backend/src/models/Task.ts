import { Model, DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

class Task extends Model {
  declare id: number;
  declare title: string;
  declare status: boolean;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    status: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    tableName: "tasks",
    timestamps: true,
  },
);

export default Task;
