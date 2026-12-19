# Mobile Web Service - REST API Demo

Proyek demonstrasi perancangan REST API untuk aplikasi mobile menggunakan **ElysiaJS**, **Drizzle ORM**, dan **MariaDB**. Repositori ini menyelesaikan masalah inkonsistensi desain API dengan membandingkan anti-pattern vs. REST API standar lengkap dengan *API versioning*, validasi input, dan dokumentasi OpenAPI.

<p align="center">
  <a href="https://bun.sh"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Bun-Runtime.svg?logo=bun&variant=secondary&size=sm&mode=dark" /><img src="https://shieldcn.dev/badge/Bun-Runtime.svg?logo=bun&variant=secondary&size=sm&mode=light" alt="Bun" /></picture></a>
  <a href="https://elysiajs.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Framework-ElysiaJS.svg?variant=secondary&size=sm&mode=dark" /><img src="https://shieldcn.dev/badge/Framework-ElysiaJS.svg?variant=secondary&size=sm&mode=light" alt="ElysiaJS" /></picture></a>
  <a href="https://orm.drizzle.team"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/ORM-Drizzle.svg?logo=drizzle&variant=secondary&size=sm&mode=dark" /><img src="https://shieldcn.dev/badge/ORM-Drizzle.svg?logo=drizzle&variant=secondary&size=sm&mode=light" alt="Drizzle ORM" /></picture></a>
  <a href="https://mariadb.org"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/DB-MariaDB.svg?logo=mariadb&variant=secondary&size=sm&mode=dark" /><img src="https://shieldcn.dev/badge/DB-MariaDB.svg?logo=mariadb&variant=secondary&size=sm&mode=light" alt="MariaDB" /></picture></a>
  <a href="http://localhost:3000/openapi"><picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/Docs-OpenAPI.svg?logo=openapiinitiative&variant=secondary&size=sm&mode=dark" /><img src="https://shieldcn.dev/badge/Docs-OpenAPI.svg?logo=openapiinitiative&variant=secondary&size=sm&mode=light" alt="OpenAPI" /></picture></a>
</p>

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Konfigurasi Environment](#konfigurasi-environment)
- [Menjalankan Proyek](#menjalankan-proyek)
- [Dokumentasi & Pengujian API](#dokumentasi--pengujian-api)
- [Struktur Folder](#struktur-folder)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

## Fitur Utama

- **Perbandingan Bad API vs. RESTful API** — Modul `bad-api` sebagai contoh anti-pattern vs. `products-v1` yang mengikuti 6 batasan arsitektur REST dan status code HTTP yang tepat.
- **API Versioning (`v1` & `v2`)** — Evolusi struktur respons produk (`pricing`, `availability`) pada `/v2/products` tanpa merusak kompatibilitas klien `v1`.
- **Autentikasi Stateless (Bearer Token)** — Seluruh endpoint `/v1` dan `/v2` dilindungi header `Authorization: Bearer <API_SECRET>`.
- **Dokumentasi OpenAPI Otomatis** — UI interaktif dan skema JSON tersedia melalui `@elysiajs/openapi`.
- **HTTP Caching** — Header `Cache-Control: max-age=60` pada endpoint daftar produk `v1`.

## Tech Stack

- **Runtime / Bahasa:** Bun (TypeScript)
- **Framework:** ElysiaJS (`@elysiajs/openapi`)
- **ORM & Driver:** Drizzle ORM (`mysql2`)
- **Database:** MariaDB (via Podman)

## Prasyarat

- [Bun](https://bun.sh/) terinstal secara lokal
- MariaDB / MySQL (mis. melalui Podman atau instalasi lokal)

## Instalasi

```bash
git clone https://github.com/muzaaqi/mws_rest.git
cd mws_rest
bun install
```

Pastikan container MariaDB berjalan dan buat database baru:

```bash
podman exec -it <nama_container> mariadb -u root -p -e "CREATE DATABASE IF NOT EXISTS mobile_ws_demo;"
```

## Konfigurasi Environment

Salin berkas contoh lalu isi nilai yang diperlukan:

```bash
cp .env.example .env
```

```env
DATABASE_URL="mysql://root:<password_root>@127.0.0.1:3306/mobile_ws_demo"
API_SECRET="<isi_dengan_string_acak>"
```

Untuk menghasilkan string acak `API_SECRET`, jalankan:

```bash
bun -e "console.log(crypto.randomUUID().replaceAll('-', ''))"
```

## Menjalankan Proyek

```bash
# Push skema database
bunx drizzle-kit push

# Mode development (watch mode)
bun run dev
```

Server akan berjalan di `http://localhost:3000`.

## Dokumentasi & Pengujian API

Dokumentasi interaktif OpenAPI tersedia otomatis setelah server berjalan:

- **OpenAPI UI:** `http://localhost:3000/openapi`
- **OpenAPI JSON:** `http://localhost:3000/openapi/json`

### Autentikasi

Seluruh endpoint pada `/v1/products` dan `/v2/products` mewajibkan header:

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

## Struktur Folder

```text
mws_rest/
├── src/
│   ├── db/
│   │   ├── index.ts              # Koneksi pool MariaDB & instance Drizzle
│   │   └── schema.ts             # Definisi skema tabel products
│   ├── modules/
│   │   ├── bad-api/              # Contoh anti-pattern REST API
│   │   ├── products-v1/          # Desain REST API standar (CRUD lengkap)
│   │   └── products-v2/          # Evolusi skema respons (API versioning)
│   ├── utils/
│   │   └── auth.ts               # Plugin autentikasi stateless (Bearer token)
│   └── index.ts                  # Entry point, global error handler, & OpenAPI
├── .env.example                  # Template variabel environment
├── drizzle.config.ts             # Konfigurasi Drizzle Kit
└── package.json
```

## Kontribusi

1. Fork repositori ini.
2. Buat branch fitur (`git checkout -b feat/nama-fitur`).
3. Commit perubahan lalu buka Pull Request.

## Lisensi

Proyek ini dibuat untuk keperluan pembelajaran. Saat ini repositori belum menyertakan berkas `LICENSE` terpisah.
