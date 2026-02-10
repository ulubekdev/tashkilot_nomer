const fs = require("fs");
const path = require("path");

const logFilePath = path.join(__dirname, "../error.log");

function errorLogger(err, ctx) {
	try {
		const user = ctx.from || {};
		const logData = {
			time: new Date().toISOString(),
			user_id: user.id || "Nomaʼlum",
			username: user.username || "Nomaʼlum",
			first_name: user.first_name || "Nomaʼlum",
			message: ctx.message?.text || "",
			error: err?.message || err?.toString(),
		};

		fs.appendFileSync(logFilePath, JSON.stringify(logData) + "\n");
	} catch (e) {
		console.error("Error writing to log:", e);
	}
}

module.exports = errorLogger;
