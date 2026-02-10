require("dotenv").config();
const { Bot } = require("grammy");
const errorLogger = require("./logger/errorLogger");
const TypeKeyboard = require("./middlewares/typeKeyboard");
const handleSearch = require("./middlewares/searchHandler");

const bot = new Bot(process.env.BOT_TOKEN);

bot.command("start", (ctx) => {
	ctx.reply("🏢 Tashkilot nomini yuboring");
});

bot.command("help", (ctx) => {
	ctx.reply("Yordam uchun 999117665 raqamiga murojaat qiling");
});

bot.on("message:text", (ctx) => {
	const text = ctx.message.text.trim();

	if (/^\d+$/.test(text)) {
		return ctx.reply(`📌 ${text} raqamli muassasa turini tanlang:`, {
			reply_markup: TypeKeyboard(text),
		});
	}
	handleSearch(ctx, text);
});

bot.on("callback_query:data", (ctx) => {
	const [, type, number] = ctx.callbackQuery.data.split(":");
	const queryText = `${number} ${type}`;
	handleSearch(ctx, queryText);
	ctx.answerCallbackQuery();
});

bot.catch((err) => {
	const ctx = err.ctx;
	errorLogger(err.error, ctx);
});

bot.start();
