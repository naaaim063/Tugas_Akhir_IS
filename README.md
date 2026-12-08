____________________________________________________________________________________________________________________________________________________________________
Sistem Manajemen Stock Barang (ARCVAULT)

Aplikasi web manajemen stok barang untuk proyek akhir mata kuliah Integrasi Sistem, dibangun menggunakan FastAPI (backend) dan Next.js (frontend).

Fitur Utama :
- Autentikasi JWT: Login admin untuk mengakses dan mengelola data stok barang.
- Manajemen Stok (CRUD): Tambah, lihat, ubah, dan hapus data barang (`GET`, `POST`, `PUT`, `DELETE`) yang tersimpan di backend.
- Integrasi API & CORS: Komunikasi langsung antara frontend (`localhost:3000`) dan backend (`127.0.0.1:8000`).

Struktur Proyek :
- `API - FAST-API/` — Server backend FastAPI (`main.py`).
- `arc-gudang/` — Aplikasi frontend Next.js)

____________________________________________________________________________________________________________________________________________________________________

1). Jalankan Backend (FastAPI) di terminal pertama
- (Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned) ; (& "c:\Users\lenovo\Documents\Project\Tugas_Akhir_IS\API - FAST-API\.venv\Scripts\Activate.ps1")
- cd "API - FAST-API"
- python -m uvicorn main:app --reload

2). Jalankan Frontend (Next.js) di terminal kedua
- cd arc-gudang
- npm install
- npm run dev

3). Buka Aplikasi di Browser
- Backend API Docs (Swagger UI): http://127.0.0.1:8000/docs
- Frontend (Dashboard Aplikasi): http://localhost:3000

4). Login Admin
- username : arcvault
- password : 3000
____________________________________________________________________________________________________________________________________________________________________
