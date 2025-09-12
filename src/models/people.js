"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
	class People extends Model {
		/**
		 * Helper method for defining associations.
		 * This method is not a part of Sequelize lifecycle.
		 * The `models/index` file will call this method automatically.
		 */
		static associate(models) {
			People.hasMany(models.Courses, {
				foreignKey: "instructor_id",
			});
			People.hasMany(models.Enrollment, {
				foreignKey: "student_id",
				scope: { status: "matriculado" },
				as: "enrolledClasses",
			});
		}
	}
	People.init(
		{
			nome: { type: DataTypes.STRING, allowNull: false },
			email: { type: DataTypes.STRING, allowNull: false },
			cpf: { type: DataTypes.STRING, allowNull: false },
			ativo: { type: DataTypes.BOOLEAN, allowNull: false },
			role: { type: DataTypes.STRING, allowNull: false },
		},
		{
			sequelize,
			modelName: "People",
			tableName: "people",
		}
	);
	return People;
};
