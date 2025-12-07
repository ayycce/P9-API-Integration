const httpClient = require('../utils/httpClient');
const cache = require('../utils/cache');

const WEATHER_TTL = 300; // Kita set cache cuaca lebih lama (300 detik / 5 menit)

async function fetchWeatherByCity(city, apiKey) {
    // Validasi API Key dulu
    if (!apiKey) {
        const err = new Error('OWM_API_KEY is not set in environment variables');
        err.status = 500; // Internal Server Error karena salah konfigurasi server
        throw err;
    }

    const key = `weather_${city.toLowerCase()}`;

    // Cek Cache
    if (cache.has(key)) return cache.get(key);

    // Panggil API OpenWeatherMap
    // Menggunakan encodeURIComponent agar spasi di nama kota (misal: New York) aman
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    
    const { data } = await httpClient.get(url);

    // Simpan cache 5 menit
    cache.set(key, data, WEATHER_TTL);
    return data;
}

module.exports = { fetchWeatherByCity };