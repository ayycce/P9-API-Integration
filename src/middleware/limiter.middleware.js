const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 menit
	max: 100, // Maksimal 100 request per IP dalam durasi windowMs
	message: {
        status: 429,
        message: "Terlalu banyak request dari IP ini, coba lagi nanti ya!"
    },
	standardHeaders: true, 
	legacyHeaders: false, 
});

module.exports = limiter;