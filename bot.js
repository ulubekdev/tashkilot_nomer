require("dotenv").config();
const { Bot, session } = require("grammy");

const errorLogger = require("./logger/errorLogger");

const isAdmin = require("./middlewares/isAdmin");
const addData = require("./middlewares/addData");
const updateFlow = require("./middlewares/upData");

const TypeKeyboard = require("./middlewares/typeKeyboard");
const searchFromDb = require("./middlewares/searchFromDb");
const handleSearch = require("./middlewares/searchHandler");

const deleteOrg = require("./db/deleteData");
const deleteKeyboard = require("./keyboards/deleteKeyboard");

const bot = new Bot(process.env.BOT_TOKEN);

// const UNICON_IDS = process.env.UNICON_IDS
// 	.split(",")
// 	.map(id => Number(id));

// const searchHistory = new Map(); 

bot.use(session({
	initial: () => ({
		step: null,
		update: {},
		add: {}
	})
}));


/* ================= COMMANDS ================= */

async function setCommands() {

	// oddiy userlar
	await bot.api.setMyCommands([
		{ command: "start", description: "Botni ishga tushirish" },
		{ command: "help", description: "Yordam" }
	]);

	// admin
	await bot.api.setMyCommands(
	[
		{ command: "start", description: "Botni ishga tushirish" },
		{ command: "help", description: "Yordam" },
		{ command: "add", description: "Tashkilot qo'shish" },
		{ command: "update", description: "Ma'lumotlarni o'zgartirish" },
		{ command: "delete", description: "Tashkilotni o'chirish" },
		{ command: "cancel", description: "Bekor qilish" }
	],
	{
		scope: {
			type: "chat",
			chat_id: Number(process.env.ADMIN_ID)
		}
	});
}

setCommands();


/* ================= BASIC COMMANDS ================= */

bot.command("start", (ctx)=>{
	ctx.session.step = null;
	ctx.session.update = {};
	ctx.reply("🏢 Tashkilot nomini yuboring");
});

bot.command("help", (ctx)=>{
	ctx.session.step = null;
	ctx.session.update = {};
	ctx.reply("Yordam uchun 999117665 raqamiga murojaat qiling");
});

bot.command("cancel", (ctx)=>{
	ctx.session.step = null;
	ctx.session.update = {};
	ctx.reply("❌ Bekor qilindi");
});


/* ================= ADMIN COMMANDS ================= */

bot.command("add", (ctx)=>{

	if (!isAdmin(ctx))
		return ctx.reply("⛔ Ruxsat yo‘q");

	ctx.session.step = "add_name";
	ctx.session.add = {};

	ctx.reply("🏢 Tashkilot nomini yuboring");
});


bot.command("update", (ctx)=>{

	if (!isAdmin(ctx))
		return ctx.reply("⛔ Ruxsat yo‘q");

	ctx.session.step = "findOrg";

	ctx.reply("🔎 Ma'lumotlarni o'zgartirish\nNomini yozing:");
});


bot.command("delete", (ctx)=>{

	if (!isAdmin(ctx))
		return ctx.reply("⛔ Ruxsat yo‘q");

	ctx.session.step = "delete_find";

	ctx.reply("🗑 Qaysi tashkilotni o‘chirmoqchisiz?\n\nNomini yozing:");
});


/* ================= MESSAGE HANDLER ================= */

bot.on("message:text", async (ctx)=>{

	const text = ctx.message.text.trim();


	/* ===== DELETE DATA ===== */

	if (ctx.session.step === "delete_find") {

		const org = searchFromDb(text);

		if (!org)
			return ctx.reply("❌ Tashkilot topilmadi");

		ctx.session.step = null;

		return ctx.reply(
			`⚠️ O‘chiriladi:\n\n` +
			`🏢 ${org.name}\n` +
			`📞 ${org.phone || "-"}\n` +
			`👤 ${org.employee || "-"}\n\n` +
			`Tasdiqlaysizmi?`,
			{ reply_markup: deleteKeyboard(org.id) }
		);
	}


	/* ===== ADD DATA ===== */

	if (ctx.session.step?.startsWith("add"))
		return addData(ctx);


	/* ===== UPDATE DATA ===== */

	if (ctx.session.step)
		return updateFlow(ctx);


	/* ===== NORMAL SEARCH ===== */

	if (/^\d+$/.test(text)) {

		return ctx.reply(
			`📌 ${text} raqamli muassasa turini tanlang:`,
			{ reply_markup: TypeKeyboard(text) }
		);
	}

	// const org = searchFromDb(text);

	// if (!org)
	// 	return ctx.reply("❌ Tashkilot topilmadi");

	// // ===== 3 KUNLIK CHECK =====
	// const userId = ctx.from.id;

	// if (UNICON_IDS.includes(userId)) {

	// 	const key = `${userId}_${org.id}`;
	// 	const now = Date.now();
	// 	const threeDays = 3 * 24 * 60 * 60 * 1000;

	// 	if (searchHistory.has(key)) {
	// 		const lastTime = searchHistory.get(key);

	// 		if (now - lastTime < threeDays) {
	// 			return ctx.reply(
	// 				"⚠️ Siz aynan shu tashkilotni oxirgi 3 kun ichida qidirgansiz."
	// 			);
	// 		}
	// 	}

	// 	searchHistory.set(key, now);
	// }

	handleSearch(ctx, text);
});


/* ================= CALLBACK HANDLER ================= */

bot.on("callback_query:data", (ctx)=>{

	const data = ctx.callbackQuery.data;

	/* ===== DELETE CONFIRM ===== */

	if (data.startsWith("delete_yes")) {

		const id = data.split(":")[1];

		const result = deleteOrg(id);

		if (result.changes === 0)
			ctx.reply("❌ O‘chirishda xato");
		else
			ctx.reply("🗑 Tashkilot o‘chirildi");

		ctx.answerCallbackQuery();
		return;
	}

	if (data === "delete_no") {
		ctx.reply("❌ Bekor qilindi");
		ctx.answerCallbackQuery();
		return;
	}


	/* ===== TYPE SELECT ===== */

	const [, type, number] = data.split(":");

	handleSearch(ctx, `${number} ${type}`);

	ctx.answerCallbackQuery();
});


/* ================= ERROR HANDLER ================= */

bot.catch((err)=>{
	errorLogger(err.error, err.ctx);
});


bot.start();