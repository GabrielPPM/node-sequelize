const Controller = require("./Controller.js");
const EnrollmentServices = require("../services/EnrollmentService.js");
const enrollmentServices = new EnrollmentServices();

class EnrollmentController extends Controller {
	constructor() {
		super(enrollmentServices);
	}
}

module.exports = EnrollmentController;
