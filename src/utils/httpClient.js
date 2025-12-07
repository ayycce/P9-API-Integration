const axios = require('axios');

// Kita buat instance axios dengan timeout biar gak nunggu kelamaan
const httpClient = axios.create({
    timeout: 15000 // 15 detik batas waktu tunggu
});

module.exports = httpClient;