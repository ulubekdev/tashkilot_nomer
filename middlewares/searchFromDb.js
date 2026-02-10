const db = require("../db/database");
const normalize = require("../middlewares/normalize");

module.exports = function searchFromDb(text, type = null) {
	const norm = normalize(text);
	
	const exactSql = type
		? `SELECT * FROM organizations WHERE name_norm = ? AND type = ? LIMIT 1`
		: `SELECT * FROM organizations WHERE name_norm = ? LIMIT 1`;

	let row = type
		? db.prepare(exactSql).get(norm, type)
		: db.prepare(exactSql).get(norm);

	if (row) return row;

	const likeSql = type
		? `SELECT * FROM organizations WHERE name_norm LIKE ? AND type = ? LIMIT 1`
		: `SELECT * FROM organizations WHERE name_norm LIKE ? LIMIT 1`;

	return type
		? db.prepare(likeSql).get(`%${norm}%`, type)
		: db.prepare(likeSql).get(`%${norm}%`);
};
