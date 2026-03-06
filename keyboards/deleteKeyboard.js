const { InlineKeyboard } = require("grammy");

module.exports = function deleteKeyboard(id) {
	return new InlineKeyboard()
		.text("✅ Ha", `delete_yes:${id}`)
		.text("❌ Yo‘q", "delete_no");
};