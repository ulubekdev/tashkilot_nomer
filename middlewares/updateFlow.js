const validatePhone = require("./validate");
const updateFull = require("../db/updateDb");
const searchFromDb = require("../middlewares/searchFromDb");

const stepHandlers = {
    findOrg: async (ctx, val) => {
        const org = searchFromDb(val);
        if (!org) return ctx.reply("❌ Tashkilot topilmadi.");

        ctx.session.update = { id: org.id };
        await ctx.reply(
            `✏️ Topildi:\n\n` +
            `🏢 ${org.name}\n` +
            `📞 Telefon: ${org.phone || "-"}\n` +
            `👤 Mas'ul: ${org.employee || "-"}\n` +
            `👩‍💼 Hisobchi: ${org.hisobchi || "-"}\n` +
            `🔢 INN: ${org.inn || "-"}`
        );

        ctx.session.step = "phone";
        return ctx.reply("📞 Yangi telefon (o'zgarmasa(-))");
    },

    phone: (ctx, val) => {
        if (val && !validatePhone(val))
            return ctx.reply("❌ Noto‘g‘ri telefon format. Qaytadan urinib ko‘ring:");
        ctx.session.update.phone = val;
        ctx.session.step = "employee";
        return ctx.reply("👤 Mas'ul xodim (o'zgarmasa(-))");
    },

    employee: (ctx, val) => {
        ctx.session.update.employee = val;
        ctx.session.step = "hisobchi";
        return ctx.reply("👩‍💼 Hisobchi telefon (o'zgarmasa(-))");
    },

    hisobchi: (ctx, val) => {
        if (val && !validatePhone(val))
            return ctx.reply("❌ Noto‘g‘ri telefon format. Qaytadan urinib ko‘ring:");
        ctx.session.update.hisobchi = val;
        ctx.session.step = "inn";
        return ctx.reply("🔢 INN (o'zgarmasa(-))");
    },

    inn: (ctx, val) => {
        ctx.session.update.inn = val;
        updateFull(ctx.session.update);
        ctx.session.step = null;
        ctx.session.update = {};
        return ctx.reply("✅ Ma'lumot yangilandi");
    }
};

module.exports = async function updateFlow(ctx) {
    const step = ctx.session.step;
    const text = ctx.message.text.trim();
    const val = text === "-" ? null : text;

    if (!step) return;

    const handler = stepHandlers[step];
    if (handler) return handler(ctx, val);
};