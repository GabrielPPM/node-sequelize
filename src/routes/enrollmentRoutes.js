const Router = require("express");
const EnrollmentController = require("../controllers/EnrollmentController.js");

const enrollmentController = new EnrollmentController();
const router = Router();

router.get("/enrollment", (req, res) => enrollmentController.getAll(req, res));
router.get("/enrollment/:id", (req, res) =>
	enrollmentController.getById(req, res)
);
router.post("/enrollment", (req, res) =>
	enrollmentController.createNewRecord(req, res)
);
router.delete("/enrollment/:id", (req, res) =>
	enrollmentController.deleteById(req, res)
);
router.put("/enrollment/:id", (req, res) =>
	enrollmentController.updateById(req, res)
);

module.exports = router;