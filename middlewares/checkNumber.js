module.exports = function formatPhoneForTelegram(number) {
	if (!number) return null;

	const digits = number.toString().replace(/\D/g, "");

	if (!digits.length) return null;

	// 9 xonali bo‘lsa: 90 123 45 67
	if (digits.length === 9) {
		return digits.replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4");
	}

	return digits;
};
