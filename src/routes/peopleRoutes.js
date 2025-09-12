const { Router } = require("express");
const PeopleController = require("../controllers/PeopleController.js");
const EnrollmentController = require("../controllers/EnrollmentController.js");

const peopleController = new PeopleController();
const enrollmentController = new EnrollmentController();

const router = Router();

router.get("/people", (req, res) => peopleController.getAll(req, res));
router.get("/people/:id", (req, res) => peopleController.getById(req, res));
router.get("/people/:studentId/enrollment", (req, res) =>
	peopleController.getEnrollments(req, res)
);
router.post("/people", (req, res) =>
	peopleController.createNewRecord(req, res)
);
router.delete("/people/:id", (req, res) =>
	peopleController.deleteById(req, res)
);
router.put("/people/:id", (req, res) => peopleController.updateById(req, res));
router.post("/people/:studentId/enrollment", (req, res) =>
	enrollmentController.createNewRecord(req, res)
);

module.exports = router;
