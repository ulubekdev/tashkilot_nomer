module.exports = function buildResult(row, colIndex) {
	const result = {
		name: row[colIndex.name],
	};

	if (colIndex.phone !== -1) result.phone = row[colIndex.phone] || "Nomaʼlum";

	if (colIndex.employee !== -1)
		result.employee = row[colIndex.employee] || "Nomaʼlum";

	if (colIndex.hisobchi !== -1)
		result.hisobchi = row[colIndex.hisobchi] || "Nomaʼlum";

	if (colIndex.inn !== -1) result.inn = row[colIndex.inn] || "Nomaʼlum";

	return result;
};
