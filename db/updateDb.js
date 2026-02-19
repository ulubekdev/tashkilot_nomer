const db = require("./database");

const updateData = db.prepare(`
UPDATE organizations
SET
 phone = COALESCE(?, phone),
 employee = COALESCE(?, employee),
 hisobchi = COALESCE(?, hisobchi),
 inn = COALESCE(?, inn)
WHERE id = ?
`);

module.exports = (data) => {
	updateData.run(
		data.phone,
		data.employee,
		data.hisobchi,
		data.inn,
		data.id
	);
};