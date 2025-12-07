const { fetchWeatherByCity } = require('../services/weather.service');

async function getByCity(req, res, next) {
    try {
        // Ambil parameter 'city' dari query URL (contoh: ?city=Jakarta)
        // Default ke 'Palangkaraya' kalau user gak isi query
        const city = req.query.city || 'Palangkaraya';
        
        // Ambil API Key dari environment variable (.env)
        const apiKey = process.env.OWM_API_KEY;

        const data = await fetchWeatherByCity(city, apiKey);
        res.json(data);
    } catch (err) {
        // Jika API OpenWeatherMap mengembalikan error (misal kota gak ketemu)
        if (err.response?.status === 404) {
             return res.status(404).json({ message: 'City not found' });
        }
        next(err);
    }
}

module.exports = { getByCity };