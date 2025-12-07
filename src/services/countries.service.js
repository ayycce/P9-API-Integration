const httpClient = require('../utils/httpClient');
const cache = require('../utils/cache');

// 1. Ambil Semua Negara
async function fetchAllCountries() {
    const key = 'countries_all';
    
    // Cek Cache dulu
    if (cache.has(key)) return cache.get(key);

    // Kalau tidak ada di cache, panggil API
    const url = 'https://restcountries.com/v3.1/all?fields=name,region,capital,population,flags';
    const { data } = await httpClient.get(url);

    // Simpan ke cache (default 60 detik)
    cache.set(key, data);
    return data;
}

// 2. Ambil Berdasarkan Region (Asia, Europe, dll)
async function fetchByRegion(region) {
    const key = `countries_region_${region.toLowerCase()}`;
    
    if (cache.has(key)) return cache.get(key);

    const url = `https://restcountries.com/v3.1/region/${region}?fields=name,region,capital,population,flags`;
    const { data } = await httpClient.get(url);

    cache.set(key, data);
    return data;
}

// 3. Cari Berdasarkan Nama
async function fetchByName(name) {
    const key = `countries_name_${name.toLowerCase()}`;
    
    if (cache.has(key)) return cache.get(key);

    const url = `https://restcountries.com/v3.1/name/${name}?fields=name,region,capital,population,flags`;
    const { data } = await httpClient.get(url);

    cache.set(key, data);
    return data;
}

module.exports = { fetchAllCountries, fetchByRegion, fetchByName };