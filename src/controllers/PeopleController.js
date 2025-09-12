const Controller = require("./Controller.js");
const PeopleServices = require("../services/PeopleServices.js");
const peopleServices = new PeopleServices();

class PeopleController extends Controller {
	constructor() {
		super(peopleServices);
	}

	async getEnrollments(req, res) {
		const { studentId } = req.params;
		console.log("QUAL É O ID DO ESTUDANTE??? ", Number(studentId));
		try {
			const enrollmentsList = await peopleServices.getEnrollmentsByStudent(
				Number(studentId)
			);
			return res.status(200).json(enrollmentsList);
		} catch (error) {
			//error
		}
	}
}

module.exports = PeopleController;
