const { Router } = require("express");
const CategoryController = require("../controllers/CategoryController.js");

const categoryController = new CategoryController();
const router = Router();

router.get("/category", (req, res) => categoryController.getAll(req, res));
router.get("/category/:id", (req, res) => categoryController.getById(req, res));
router.post("/category", (req, res) =>
	categoryController.createNewRecord(req, res)
);
router.delete("/category/:id", (req, res) =>
	categoryController.deleteById(req, res)
);
router.put("/category/:id", (req, res) =>
	categoryController.updateById(req, res)
);

module.exports = router;
