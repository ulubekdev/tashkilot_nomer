const addOrg = require("../db/addData");
const normalize = require("./normalize");
const validatePhone = require("./validate");
const detectType = require("../utils/detectType");

module.exports = async function addFlow(ctx) {

	const step = ctx.session.step;
	const text = ctx.message.text.trim();
	const val = text === "-" ? null : text;

	switch (step) {

		case "add_name":

			const type = detectType(text);

			ctx.session.add.name = text;
			ctx.session.add.name_norm = normalize(text);
			ctx.session.add.type = type;

			ctx.session.step = "add_phone";
			return ctx.reply("📞 Telefon (9 raqam)");

		case "add_phone":

			if (val && !validatePhone(val))
				return ctx.reply("❌ Noto‘g‘ri telefon");

			ctx.session.add.phone = val;
			ctx.session.step = "add_employee";

			return ctx.reply("👤 Mas'ul xodim");

		case "add_employee":

			ctx.session.add.employee = val;
			ctx.session.step = "add_hisobchi";

			return ctx.reply("👩‍💼 Hisobchi telefon");

		case "add_hisobchi":

			if (val && !validatePhone(val))
				return ctx.reply("❌ Noto‘g‘ri telefon");

			ctx.session.add.hisobchi = val;
			ctx.session.step = "add_inn";

			return ctx.reply("🔢 INN");

		case "add_inn":

			ctx.session.add.inn = val;

			addOrg(ctx.session.add);

			ctx.session.step = null;
			ctx.session.add = {};

			return ctx.reply("✅ Tashkilot qo‘shildi");
	}
};