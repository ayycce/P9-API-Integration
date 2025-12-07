# 🚀 Praktikum #9 WSE - Integrasi API Eksternal (Modular)

Repository ini berisi implementasi **Web Service Engineering** Praktikum 9. Proyek ini membangun backend Node.js dengan arsitektur **Modular Monolith** yang mengintegrasikan dua API eksternal: **REST Countries** dan **OpenWeatherMap**.

---

## ✨ Fitur Utama
* **Arsitektur Modular**: Pemisahan tegas antara Routes, Controllers, Services, dan Utils.
* **External API Integration**: Mengonsumsi data dari REST Countries & OpenWeatherMap.
* **Caching Strategy**: Menggunakan `node-cache` (TTL) untuk mengurangi latensi dan menghemat kuota API request.
* **Error Handling Centralized**: Middleware terpusat untuk menangani error 404 dan 500.
* **Logging**: Request logging menggunakan `morgan`.
* **API Documentation**: Dokumentasi interaktif menggunakan **Swagger UI**.

---

## 🛠️ Teknologi yang Digunakan
* **Runtime**: Node.js
* **Framework**: Express.js
* **HTTP Client**: Axios
* **Caching**: Node-Cache
* **Logging**: Morgan
* **Documentation**: Swagger UI Express

---

## ⚙️ Instalasi & Cara Menjalankan

Ikuti langkah-langkah berikut untuk menjalankan proyek di komputer lokal Anda:

### 1. Persiapan
Pastikan **Node.js** sudah terinstall. Clone atau download folder proyek ini.

### 2. Install Dependencies
Buka terminal di dalam folder proyek, lalu jalankan:
```bash
npm install