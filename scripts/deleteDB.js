const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../db/data.db");

if (fs.existsSync(dbPath)) {
	fs.unlinkSync(dbPath);
	console.log("🗑️ Old DB o‘chirildi");
} else {
	console.log("DB fayl topilmadi");
}
