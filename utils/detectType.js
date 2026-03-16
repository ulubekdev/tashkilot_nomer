module.exports = function detectType(name) {

	const text = name.toLowerCase();

	if (text.includes("maktab"))
		return "maktab";

	if (text.includes("bogcha") || text.includes("bog'cha"))
		return "bogcha";

	return null;
};