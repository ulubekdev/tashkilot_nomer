module.exports = function formatPhoneForTelegram(number) {
	if (!number) return null;

	const digits = number.toString().replace(/\D/g, "");
	return digits.length ? digits : null;
};
