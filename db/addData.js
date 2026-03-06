const db = require("./database");

const insert = db.prepare(`
INSERT INTO organizations
(name, name_norm, type, phone, employee, hisobchi, inn)
VALUES (?, ?, ?, ?, ?, ?, ?)
`);

module.exports = (data) => {
	insert.run(
		data.name,
		data.name_norm,
		data.type,
		data.phone,
		data.employee,
		data.hisobchi,
		data.inn
	);
};