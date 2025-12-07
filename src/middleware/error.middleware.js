module.exports = (err, req, res, next) => {
    // Ambil status error, kalau gak ada anggap 500 (Internal Server Error)
    const status = err.status || err.response?.status || 500;
    
    // Ambil pesan detail error
    const detail = err.detail || err.response?.data || err.message || 'Unknown error';
    
    // Kirim response JSON yang rapi
    console.error(`[ERROR] ${status} - ${JSON.stringify(detail)}`); // Log ke terminal biar kita tau errornya apa
    res.status(status).json({ message: 'Error', detail });
};