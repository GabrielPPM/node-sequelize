const express = require("express");
const people = require("./peopleRoutes.js");
const category = require("./categoryRoutes.js");
const course = require("./courseRoutes.js");
const enrollment = require("./enrollmentRoutes.js");

module.exports = (app) => {
	app.use(express.json(), people, category, course, enrollment);
};
