# Mobile Web Service - REST API Demo

Proyek demonstrasi perancangan REST API untuk aplikasi mobile menggunakan **ElysiaJS**, **Drizzle ORM**, dan **MariaDB**. Repositori ini mencakup penerapan 6 batasan arsitektur REST, penggunaan metode HTTP dan status code yang tepat, perbandingan desain API buruk vs. baik, serta *API versioning*.

## Tech Stack

- **Runtime**: Bun
- **Framework**: ElysiaJS (`@elysiajs/openapi`)
- **ORM & Driver**: Drizzle ORM (`mysql2`)
- **Database**: MariaDB (via Podman)

## Struktur Proyek

```text
src/
├── db/
│   ├── index.ts              # Koneksi pool MariaDB & instance Drizzle
│   └── schema.ts             # Definisi skema tabel products
├── modules/
│   ├── bad-api/              # Contoh anti-pattern REST API
│   ├── products-v1/          # Desain REST API standar (CRUD lengkap)
│   └── products-v2/          # Evolusi skema respons (API versioning)
├── utils/
│   └── auth.ts               # Plugin autentikasi stateless (Bearer token)
└── index.ts                  # Entry point, global error handler, & OpenAPI
```

## Getting Started

### 1. Instalasi Dependensi

```bash
bun install
```

### 2. Konfigurasi Database (Podman)

Pastikan container MariaDB berjalan dan buat database baru:

```bash
podman exec -it <nama_container> mariadb -u root -p -e "CREATE DATABASE IF NOT EXISTS mobile_ws_demo;"
```

### 3. Konfigurasi Environment

Buat file `.env` pada root proyek dan isi variabel berikut:

```env
DATABASE_URL="mysql://root:<password_root>@127.0.0.1:3306/mobile_ws_demo"
API_SECRET="<isi_dengan_string_acak>"
```

Untuk menghasilkan string acak `API_SECRET`, jalankan:

```bash
bun -e "console.log(crypto.randomUUID().replaceAll('-', ''))"
```

### 4. Push Skema Database

```bash
bunx drizzle-kit push
```

### 5. Menjalankan Server Development

```bash
bun run --watch src/index.ts
```

Server akan berjalan di `http://localhost:3000`.

## Dokumentasi & Pengujian API

Dokumentasi interaktif OpenAPI tersedia secara otomatis setelah server berjalan:

- **OpenAPI UI**: `http://localhost:3000/openapi`
- **OpenAPI JSON**: `http://localhost:3000/openapi/json`

### Autentikasi

Seluruh endpoint pada `/v1/products` dan `/v2/products` bersifat *stateless* dan mewajibkan header berikut:

```http
Authorization: Bearer <API_SECRET>
```

### Ringkasan Endpoint

| Modul | Method | Endpoint | Keterangan |
| :--- | :--- | :--- | :--- |
| **Bad API** | `POST` | `/bad/getProducts` | Anti-pattern: mengambil data dengan `POST` dan kata kerja di URL |
| **Bad API** | `POST` | `/bad/createProduct` | Anti-pattern: tanpa validasi input dan mengembalikan status `200` |
| **Bad API** | `GET` | `/bad/deleteProduct` | Anti-pattern: menghapus data dengan `GET` dan selalu status `200` |
| **Products v1** | `GET` | `/v1/products` | Mengambil daftar produk (`Cache-Control: max-age=60`) |
| **Products v1** | `GET` | `/v1/products/:id` | Mengambil detail produk berdasarkan ID |
| **Products v1** | `POST` | `/v1/products` | Menambahkan produk baru (`201 Created`) |
| **Products v1** | `PUT` | `/v1/products/:id` | Memperbarui seluruh data produk |
| **Products v1** | `PATCH` | `/v1/products/:id` | Memperbarui sebagian field produk |
| **Products v1** | `DELETE` | `/v1/products/:id` | Menghapus produk berdasarkan ID |
| **Products v2** | `GET` | `/v2/products` | Daftar produk dengan struktur objek bersarang (`pricing`, `availability`) |
| **Products v2** | `GET` | `/v2/products/:id` | Detail produk versi 2 tanpa merusak kompatibilitas klien v1 |
