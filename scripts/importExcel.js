const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const db = require("../db/database");
const normalize = require("../middlewares/normalize");

const basePath = path.join(__dirname, "../base");

const insert = db.prepare(`
INSERT INTO organizations
(name, name_norm, type, phone, employee, hisobchi, inn)
VALUES (?, ?, ?, ?, ?, ?, ?)
`);

function detectType(filename) {
	const n = filename.toLowerCase();
	if (n.includes("bog")) return "bogcha";
	if (n.includes("maktab")) return "maktab";
	return null;
}

const files = fs.readdirSync(basePath);

const trx = db.transaction(() => {
	for (const file of files) {
		if (!file.endsWith(".xlsx")) continue;

		console.log("📥 Import:", file);

		const workbook = XLSX.readFile(path.join(basePath, file));
		const sheet = workbook.Sheets[workbook.SheetNames[0]];
		const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });

		if (!rows.length) continue;

		const headers = rows[0].map((h) =>
			h ? h.toString().toLowerCase().trim() : "",
		);

		const findCol = (keywords) =>
			headers.findIndex((h) => keywords.some((k) => h.includes(k)));

		const col = {
			name: findCol(["tashkilot", "nomi"]),
			phone: findCol(["telefon"]),
			employee: findCol(["xodim"]),
			hisobchi: findCol(["hisobchi", "buxgalter"]),
			inn: findCol(["inn"]),
		};

		const type = detectType(file);

		for (let i = 1; i < rows.length; i++) {
			const row = rows[i];
			if (!row[col.name]) continue;

			const name = row[col.name].toString();
			
			insert.run(
				name,
				normalize(name),
				type,
				row[col.phone] ? row[col.phone].toString().trim() : null,
				row[col.employee] || null,
				row[col.hisobchi] ? row[col.hisobchi].toString().trim() : null,
				row[col.inn] ? row[col.inn].toString().trim() : null,
			);
		}
	}
});

trx();

console.log("✅ Import tugadi");
