require('dotenv').config(); // Load konfigurasi .env paling atas
const express = require('express');
const morgan = require('morgan');

// Import Routes
const countriesRoutes = require('./src/routes/countries.routes');
const weatherRoutes = require('./src/routes/weather.routes');

// Import Middleware
const rateLimiter = require('./src/middleware/limiter.middleware');
const notFound = require('./src/middleware/notfound.middleware');
const errorHandler = require('./src/middleware/error.middleware');

// Import Swagger Docs
const swaggerUi = require('swagger-ui-express');
const openApiSpec = require('./src/docs/openapi');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Middleware Global
app.use(express.json()); // Biar bisa baca JSON
app.use(morgan('dev'));  // Biar log request muncul di terminal

// 2. Routing Utama
app.use(rateLimiter);
app.use('/api/countries', countriesRoutes);
app.use('/api/weather', weatherRoutes);

// 3. Dokumentasi Swagger
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

// 4. Handle Error (Wajib ditaruh paling bawah)
app.use(notFound);      // Kalau URL gak ketemu
app.use(errorHandler);  // Kalau ada error di code

// 5. Jalankan Server
app.listen(PORT, () => {
    console.log(`========================================`);
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📜 Docs available at http://localhost:${PORT}/docs`);
    console.log(`========================================`);
});