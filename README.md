# Frontend TP Modul 15

Frontend React + TypeScript + Vite untuk memeriksa koneksi ke backend NestJS TP Modul 15.

## Teknologi

- React 19
- TypeScript
- Vite 8
- CSS biasa tanpa framework tambahan

## Struktur

```
kode/frontend/
├── src/
│   ├── lib/api.ts        # alamat API dan pemanggilan GET /
│   ├── App.tsx           # halaman cek koneksi backend
│   ├── main.tsx
│   └── index.css
├── vercel.json           # rewrite semua alamat ke /index.html
├── .env.example
├── .gitignore
└── package.json
```

## Konfigurasi

Salin `.env.example` menjadi `.env` lalu sesuaikan:

```bash
VITE_API_URL="http://localhost:3001"
```

- `VITE_API_URL` dibaca saat build oleh Vite. Nilai cadangan di kode adalah `http://localhost:3001`.
- Jangan menaruh API key atau secret backend di variabel `VITE_*` karena semua variabel tersebut
  ikut terlihat di bundle browser.

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (default `http://localhost:5173`).

Pastikan backend sudah berjalan di `http://localhost:3001` (atau alamat lain sesuai
`VITE_API_URL`). Backend perlu mengizinkan asal frontend melalui `CORS_ORIGIN`.

## Build

```bash
npm run build
npm run preview
```

`vercel.json` sudah mengarahkan semua alamat ke `/index.html` agar refresh halaman tidak
menghasilkan 404 di Vercel.

## Endpoint yang digunakan

| Method | Path | Kegunaan |
| --- | --- | --- |
| GET | `/` | Menampilkan status koneksi dan respons `Hello World!` dari backend |

Backend saat ini belum menyediakan endpoint login, AI, atau pengelolaan menu, sehingga fitur
tersebut tidak dibuat di frontend.
