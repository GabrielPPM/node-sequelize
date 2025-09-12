class Controller {
	constructor(serviceEntity) {
		this.serviceEntity = serviceEntity;
	}

	async getAll(req, res) {
		console.log("OKAY, PELO MENOS CHAMOU O MÉTODO CORRETO!");
		try {
			const recordList = await this.serviceEntity.getAllRecords();
			return res.status(200).json(recordList);
		} catch (error) {
			return res.status(500).json(`error: ${error}`);
		}
	}
	async getById(req, res) {
		try {
			const id = req.params.id;
			const recordList = await this.serviceEntity.getRecordById(id);
			return res.status(200).json(recordList);
		} catch (error) {
			return res.status(500).json(`error: ${error}`);
		}
	}
	async createNewRecord(req, res) {
		try {
			const newRecord = await this.serviceEntity.createRecord(req.body);
			res.status(201).json(newRecord);
		} catch (error) {
			res.status(500).json({ Error: error });
		}
	}
	async deleteById(req, res) {
		try {
			const id = req.params.id;
			const deleted = await this.serviceEntity.removeRecordById(id);
			res.status(204).json(deleted);
		} catch (error) {
			res.status(500).json({ Error: error });
		}
	}
	async updateById(req, res) {
		const id = req.params.id;
		const newData = req.body;
		try {
			const isUpdated = await this.serviceEntity.upadateRecord(
				newData,
				Number(id)
			);
			if (isUpdated) {
				res
					.status(200)
					.json({ message: "O Registro foi atualizado com sucesso" });
			} else {
				res.status(400).json({ message: "O Registro não foi atualizado" });
			}
		} catch (error) {
			res.status(500).json({ Error: error });
		}
	}
}

module.exports = Controller;
