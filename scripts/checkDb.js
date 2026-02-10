const db = require("../db/database");

const rows = db.prepare("SELECT * FROM organizations LIMIT 5").all();
console.log(rows);