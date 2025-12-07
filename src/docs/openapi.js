const PORT = process.env.PORT || 3000;

module.exports = {
    openapi: '3.0.0',
    info: {
        title: 'Praktikum #9 API Integration (Modular)',
        version: '1.0.0',
        description: 'Web Service modular untuk mengintegrasikan API eksternal (REST Countries + OpenWeatherMap)',
    },
    servers: [
        {
            url: `http://localhost:${PORT}`,
            description: 'Local Server'
        }
    ],
    paths: {
        '/api/countries': {
            get: {
                summary: 'Ambil semua negara',
                description: 'Mengambil daftar semua negara dari REST Countries API.',
                responses: {
                    '200': { description: 'Berhasil mengambil data negara' }
                }
            }
        },
        '/api/countries/region/{region}': {
            get: {
                summary: 'Ambil negara berdasarkan region',
                parameters: [
                    {
                        name: 'region',
                        in: 'path',
                        required: true,
                        schema: { type: 'string', example: 'asia' },
                        description: 'Region negara (asia, europe, africa, dll)'
                    }
                ],
                responses: {
                    '200': { description: 'Berhasil mengambil data per region' },
                    '400': { description: 'Region tidak valid' }
                }
            }
        },
        '/api/countries/name/{name}': {
            get: {
                summary: 'Cari negara berdasarkan nama',
                parameters: [
                    {
                        name: 'name',
                        in: 'path',
                        required: true,
                        schema: { type: 'string', example: 'indonesia' },
                        description: 'Nama negara yang dicari'
                    }
                ],
                responses: {
                    '200': { description: 'Negara ditemukan' },
                    '404': { description: 'Negara tidak ditemukan' }
                }
            }
        },
        '/api/weather': {
            get: {
                summary: 'Ambil cuaca kota',
                description: 'Membutuhkan OWM_API_KEY di .env',
                parameters: [
                    {
                        name: 'city',
                        in: 'query',
                        required: false,
                        schema: { type: 'string', example: 'Jakarta' },
                        description: 'Nama kota (default: Palangkaraya)'
                    }
                ],
                responses: {
                    '200': { description: 'Berhasil mengambil data cuaca' },
                    '400': { description: 'API Key bermasalah atau request invalid' }
                }
            }
        }
    }
};