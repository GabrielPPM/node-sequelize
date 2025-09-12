"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
	class Courses extends Model {
		/**
		 * Helper method for defining associations.
		 * This method is not a part of Sequelize lifecycle.
		 * The `models/index` file will call this method automatically.
		 */
		static associate(models) {
			Courses.belongsTo(models.Category, {
				foreignKey: "category_id",
			});
			Courses.belongsTo(models.People, {
				foreignKey: "instructor_id",
			});
			Courses.hasMany(models.Enrollment, {
				foreignKey: "course_id",
			});
		}
	}
	Courses.init(
		{
			title: DataTypes.STRING,
			description: DataTypes.STRING,
			start_date: DataTypes.DATEONLY,
		},
		{
			sequelize,
			modelName: "Courses",
			tableName: "courses",
		}
	);
	return Courses;
};
