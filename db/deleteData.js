const db = require("./database");

const deleteQuery = db.prepare(`
DELETE FROM organizations
WHERE id = ?
`);

module.exports = function deleteOrg(id) {
	return deleteQuery.run(id);
};