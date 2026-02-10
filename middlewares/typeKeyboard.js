const { InlineKeyboard } = require("grammy");

module.exports = function typeKeyboard(number) {
	return new InlineKeyboard()
		.text("Maktab", `type:maktab:${number}`)
		.text("Bog'cha", `type:bog'cha:${number}`);
};