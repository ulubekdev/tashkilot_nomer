module.exports = function normalize(text = "") {
	return text
		.toString()
		.toLowerCase()
		.trim()
		.replace(/[\s\-']/g, "")
		.replace(/g‘|gʻ/g, "g")
		.replace(/o‘|oʻ/g, "o");
};
