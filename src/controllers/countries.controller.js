const service = require('../services/countries.service');

// 1. Controller Ambil Semua Negara
async function getAll(req, res, next) {
    try {
        const data = await service.fetchAllCountries();
        res.json(data);
    } catch (err) {
        next(err); // Lempar error ke middleware
    }
}

// 2. Controller Ambil per Region
async function getByRegion(req, res, next) {
    try {
        const { region } = req.params;
        if (!region) return res.status(400).json({ message: 'Region is required' });

        const data = await service.fetchByRegion(region);
        res.json(data);
    } catch (err) {
        next(err);
    }
}

// 3. Controller Ambil per Nama Negara
async function getByName(req, res, next) {
    try {
        const { name } = req.params;
        if (!name) return res.status(400).json({ message: 'Name is required' });

        const data = await service.fetchByName(name);
        res.json(data);
    } catch (err) {
        // Khusus untuk pencarian nama, kalau API eksternal bilang 404 (Not Found),
        // kita rapikan pesan errornya biar user gak bingung.
        if (err.response?.status === 404) {
            return res.status(404).json({ message: `Country '${req.params.name}' not found` });
        }
        next(err);
    }
}

module.exports = { getAll, getByRegion, getByName };