require("dotenv").config();

const { Bot, session } = require("grammy");

const isAdmin = require("./middlewares/isAdmin");
const errorLogger = require("./logger/errorLogger");
const updateFlow = require("./middlewares/updateFlow");
const TypeKeyboard = require("./middlewares/typeKeyboard");
const handleSearch = require("./middlewares/searchHandler");

const bot = new Bot(process.env.BOT_TOKEN);

bot.use(session({
	initial: () => ({
		step: null,
		update: {}
	})
}));

bot.command("start", (ctx) => {
	ctx.session.step = null;
	ctx.session.update = {};
	ctx.reply("🏢 Tashkilot nomini yuboring")
});

bot.command("help", (ctx) =>{
	ctx.session.step = null;
	ctx.session.update = {};
	ctx.reply("Yordam uchun 999117665 raqamiga murojaat qiling")
});

bot.command("cancel", (ctx)=>{
	ctx.session.step = null;
	ctx.session.update = {};
	ctx.reply("❌ Bekor qilindi");
});

bot.command("update", (ctx)=>{

	if (!isAdmin(ctx))
		return ctx.reply("⛔ Ruxsat yo‘q");

	ctx.session.step = "findOrg";
	ctx.reply("🔎 Ma'lumutlarni o'zgartirish\nNomini yozing:");
});

bot.on("message:text", async (ctx) => {
	const text = ctx.message.text.trim();

	if (ctx.session.step) {
		return updateFlow(ctx, text); 
	}

	if (/^\d+$/.test(text)) {
		return ctx.reply(
			`📌 ${text} raqamli muassasa turini tanlang:`,
			{ reply_markup: TypeKeyboard(text) }
		);
	}

	handleSearch(ctx, text);
});

bot.on("callback_query:data", (ctx)=>{
	const [, type, number] = ctx.callbackQuery.data.split(":");
	handleSearch(ctx, `${number} ${type}`);
	ctx.answerCallbackQuery();
});

bot.catch((err)=>{
	errorLogger(err.error, err.ctx);
});

bot.start();