module.exports = function isAdmin(ctx) {
	return ctx.from?.id === Number(process.env.ADMIN_ID);
};