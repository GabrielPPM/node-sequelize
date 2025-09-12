const Services = require("./Services.js");

class PeopleServices extends Services {
	constructor() {
		super("People");
	}

	async getEnrollmentsByStudent(id) {
		try {
			const student = await super.getRecordById(id);
			console.log("O QUE É O STUDENT????", student);
			const enrollmentsList = await student.getEnrolledClasses();
			return enrollmentsList;
		} catch (error) {
			//error
		}
	}
}

module.exports = PeopleServices;
