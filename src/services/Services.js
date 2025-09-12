const dataSource = require("../models");

class Services {
	constructor(modelName) {
		this.model = modelName;
	}

	async getAllRecords() {
		return dataSource[this.model].findAll();
	}
	async getRecordById(id) {
		return dataSource[this.model].findByPk(id);
	}
	async createRecord(body) {
		return dataSource[this.model].create(body);
	}
	async removeRecordById(id) {
		dataSource[this.model].destroy({
			where: { id: id },
		});
	}
	async upadateRecord(newData, id) {
		const updatedRecordsList = await dataSource[this.model].update(newData, {
			where: { id: id },
		});
		if (updatedRecordsList[0] === 0) {
			return false;
		} else {
			return true;
		}
	}
}

module.exports = Services;
