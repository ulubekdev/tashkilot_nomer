module.exports = function validatePhone(text) {
    if (!text) return null;

    const digits = text.replace(/\D/g, "");

    if (digits.length !== 9) return null;

    const allowedPrefixes = ["90","91","93","94","95","97","98","99","33","88","77","75","70","71"];
    const prefix = digits.slice(0, 2);

    if (!allowedPrefixes.includes(prefix)) return null;

    return digits;
};