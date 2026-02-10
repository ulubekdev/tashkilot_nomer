const searchFromDb = require("./searchFromDb");
const formatPhoneForTelegram = require("./checkNumber");

module.exports = function handleSearch(ctx, input, type = null) {	
	const result = searchFromDb(input, type);

	if (!result) {
		return ctx.reply("❌ Bunday tashkilot mavjud emas");
	}

	let message = `✅ *${result.name}*\n\n`;

	if (result.phone) {
		const telLink = formatPhoneForTelegram(result.phone);
		
		if (telLink) {
			message += `📞 Telefon: [${telLink}](tel:${telLink})\n`;
		} else {
			message += `📞 Telefon: ${result.phone}\n`;
		}
	}

	if (result.employee) {
		message += `👤 Masʼul: ${result.employee}\n`;
	}

	if (result.hisobchi) {		
		const hisTelLink = formatPhoneForTelegram(result.hisobchi);
		if (hisTelLink) {
			message += `👩‍💼 Hisobchi: [${hisTelLink}](tel:${hisTelLink})\n`;
		} else {
			message += `👩‍💼 Hisobchi: ${result.hisobchi}\n`;
		}
	}

	if (result.inn) {
		message += `🔢 INN: ${result.inn}\n`;
	}

	return ctx.reply(message, { parse_mode: "Markdown" });
};

// const findOrganizationSmart = require("./searchFromDb");
// const formatPhoneForTelegram = require("./checkNumber");

// module.exports = function handleSearch(ctx, input) {
// 	const result = findOrganizationSmart(input);

// 	if (!result) {
// 		return ctx.reply("❌ Bunday tashkilot mavjud emas");
// 	}

// 	let message = `✅ *${result.name}*\n\n`;

// 	if (result.phone) {
// 		const telLink = formatPhoneForTelegram(result.phone);
// 		if (telLink) {
// 			message += `📞 Telefon: [${telLink}](tel:${telLink})\n`;
// 		}
// 	}

// 	if (result.employee) {
// 		message += `👤 Masʼul: ${result.employee}\n`;
// 	}

// 	if (result.hisobchi) {
// 		const hisTelLink = formatPhoneForTelegram(result.hisobchi);
// 		if (hisTelLink) {
// 			message += `👩‍💼 Hisobchi: [${hisTelLink}](tel:${hisTelLink})\n`;
// 		} else {
// 			message += `👩‍💼 Hisobchi: ${result.hisobchi}\n`;
// 		}
// 	}

// 	if (result.inn) {
// 		message += `🔢 INN: ${result.inn}\n`;
// 	}

// 	ctx.reply(message, { parse_mode: "Markdown" });
// };
