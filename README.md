Sistem Manajemen Stock Barang

Tugas Akhir Semester mata kuliah Integrasi Sistem — menghubungkan Back-End (FastAPI dan JWT) dengan Front-End (Next.js) bertema Stock Barang.

Dosen Pengampu: Agung Tri Utomo, S.Kom., M.Kom.
Nama Repository: UAS_Integrasi_Sistem

Pembagian Tugas dan Nama Branch Tiap Anggota

Naim (Back-End)
- Nama Branch: fitur-be-login
- Tugas: Menyiapkan repository, mengatur CORS, serta membuat sistem login dan token JWT.
- Perintah buat branch: git checkout -b fitur-be-login
- Perintah push branch: git push origin fitur-be-login

Fikri (Back-End)
- Nama Branch: fitur-be-barang
- Tugas: Membuat fitur tambah, lihat, ubah, dan hapus data stock barang serta struktur data barang.
- Perintah buat branch: git checkout -b fitur-be-barang
- Perintah push branch: git push origin fitur-be-barang

Halilul (Front-End)
- Nama Branch: fitur-fe-login
- Tugas: Mengatur alamat API, membuat halaman login JWT, tata letak utama, dan pengiriman token.
- Perintah buat branch: git checkout -b fitur-fe-login
- Perintah push branch: git push origin fitur-fe-login

Agung (Front-End)
- Nama Branch: fitur-fe-barang
- Tugas: Membuat halaman dashboard stock barang, tabel data, pratinjau JSON, serta form tambah, ubah, dan hapus data.
- Perintah buat branch: git checkout -b fitur-fe-barang
- Perintah push branch: git push origin fitur-fe-barang

Wajib Membuat Branch Sendiri:
Sebelum mulai mengerjakan bagian masing-masing, setiap anggota wajib membuat dan pindah ke branch masing-masing agar tidak menumpuk di branch utama (main):

git checkout main
git pull origin main
git checkout -b nama-branch-kamu

Ganti "nama-branch-kamu" sesuai daftar di atas:
- Naim pakai fitur-be-login
- Fikri pakai fitur-be-barang
- Halilul pakai fitur-fe-login
- Agung pakai fitur-fe-barang

Pembagian di atas menjadi fokus utama masing-masing, tetapi tetap saling bantu jika ada kendala saat menghubungkan sistem.

Pembagian Folder dan File

UAS_Integrasi_Sistem/
  API - FAST-API/              (Folder Back-End: Naim dan Fikri)
    main.py                    (File utama FastAPI, pengaturan CORS, dan daftar jalur API)
    requirements.txt           (Daftar paket library Python yang dibutuhkan)
    auth.py atau login.py      (Tempat logika pembuatan dan pengecekan token JWT — Naim: fitur-be-login)
    barang.py atau crud.py     (Tempat logika ambil, tambah, ubah, dan hapus stock barang — Fikri: fitur-be-barang)

  frontend/                    (Folder Front-End: Halilul dan Agung)
    .env.example               (Contoh file pengaturan alamat server API)
    .env.local                 (File pengaturan alamat server API lokal, dibuat sendiri tiap anggota)
    package.json               (Daftar paket library Next.js yang dibutuhkan)
    src/
      app/
        layout.tsx             (Tata letak utama halaman aplikasi — Halilul: fitur-fe-login)
        login/
          page.tsx             (Halaman login menggunakan JWT — Halilul: fitur-fe-login)
        page.tsx               (Halaman dashboard dan form kelola stock barang — Agung: fitur-fe-barang)
      komponen/                (Folder komponen tampilan seperti tabel, form, dan tombol — Agung: fitur-fe-barang)
      layanan/                 (Folder bantuan pemanggilan API dan kirim token — Halilul: fitur-fe-login)

  .gitignore                   (Daftar file sementara dan folder berat agar tidak terunggah ke GitHub)
  README.md                    (Panduan proyek dan pembagian tugas kelompok)

Catatan pembagian file di atas menyesuaikan kondisi kode awal dari dosen. Jika semua kode Back-End masih berada di main.py, Naim dan Fikri boleh tetap mengerjakannya langsung di sana sambil saling berkoordinasi.

Cara Menjalankan Aplikasi

Gunakan dua terminal terpisah agar Back-End dan Front-End bisa berjalan bersamaan.

1. Menjalankan Back-End (FastAPI)

Buka terminal pertama, lalu jalankan:

cd "API - FAST-API"
python -m venv env

Aktifkan lingkungan virtual Python:
Windows: env\Scripts\activate
Linux atau Mac: source env/bin/activate

Pasang library dan jalankan server:
pip install -r requirements.txt
uvicorn main:app --reload

Alamat server API: http://127.0.0.1:8000
Halaman uji coba API (Swagger): http://127.0.0.1:8000/docs

2. Menjalankan Front-End (Next.js)

Salin file .env.example menjadi .env.local di dalam folder frontend:

cd frontend
cp .env.example .env.local

Pastikan isi file frontend/.env.local adalah:

NEXT_PUBLIC_API_URL=http://127.0.0.1:8000

Pasang library lalu jalankan aplikasi web:

npm install
npm run dev

Alamat aplikasi web: http://localhost:3000

Cara Mengunggah Pekerjaan ke GitHub

1. Simpan dan catat perubahan di branch masing-masing:
git add .
git commit -m "tuliskan perubahan yang dikerjakan"

2. Unggah branch masing-masing ke GitHub (jangan langsung ke main):
- Naim: git push origin fitur-be-login
- Fikri: git push origin fitur-be-barang
- Halilul: git push origin fitur-fe-login
- Agung: git push origin fitur-fe-barang

Setelah selesai dan sudah diuji tanpa error, buka halaman GitHub repository lalu buat Pull Request dari branch kamu ke main agar bisa digabung bersama.
