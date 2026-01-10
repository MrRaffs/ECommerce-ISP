# Ecommerce ISP — Frontend Prototype

Aplikasi frontend berbasis React + Vite untuk simulasi pembelian paket data dan pulsa dengan API mock menggunakan json-server.

## Prasyarat

- Node.js v18 atau lebih baru (termasuk npm)
- json-server
- Browser modern (Chrome/Edge/Firefox)

## Cara Menjalankan

- **Clone repository**

  ```bash
  git clone https://github.com/MrRaffs/ECommerce-ISP.git
  ```

- **Install json-server secara global**

  ```bash
  npm i -g json-server
  ```

- **Instal dependensi:**

  ```bash
  npm install
  ```

- **Jalankan frontend (Vite dev server):**

  ```bash
  npm run dev
  ```

  Buka URL yang muncul (default: http://localhost:5173).

- **Jalankan API mock (json-server) di terminal lain):**

  ```bash
  npx json-server --watch db.json --port 3000
  ```

  Data API berada di [db.json](db.json). Endpoint utama: http://localhost:3000

## Catatan Penting
- Masukan kode 4 digit OTP apapun untuk melanjutkan (misal: 0000)
- Login mendukung dua mode: email+password atau nomor telepon. Validasi input mengikuti format Indonesia (`+62` atau `0`).
- Sesi user disimpan menggunakan LocalStorage 

## Limitasi
- Fitur forgot password belum bekerja
- Fitur filter produk belum bekerja
- Sorting Riwayat Transaksi belum bekerja
- Fitur customer support belum bekerja
- Logic verifikasi OTP belum diimplementasikan
- Promo banner belum ditambahkan
- Belum menggunakan alert yang proper
- Tags (h1-h6) belum konsisten
- Dashboard admin belum tersedia


Selamat mencoba!
