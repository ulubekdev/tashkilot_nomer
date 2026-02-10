const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "data.db"));

db.exec(`
CREATE TABLE IF NOT EXISTS organizations (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	name TEXT NOT NULL,
	name_norm TEXT NOT NULL,
	type TEXT,
	phone NUMBER,
	employee TEXT,
	hisobchi NUMBER,
	inn NUMBER
);

CREATE INDEX IF NOT EXISTS idx_org_name_norm
ON organizations(name_norm);

CREATE INDEX IF NOT EXISTS idx_org_type
ON organizations(type);
`);

module.exports = db;
