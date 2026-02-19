const db = require("./db");

module.exports = function getOrgByName(name) {

	const clean = name.trim().toLowerCase();

	const row = db.prepare(`
		SELECT *
		FROM organizations
		WHERE LOWER(name) LIKE ?
		LIMIT 1
	`).get(`%${clean}%`);

	return row || null;
};