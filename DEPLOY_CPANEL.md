# Panduan Lengkap Deploy Travelerspapua ke cPanel Flaz Cloud (Node.js 24)

Aplikasi Travelerspapua sudah dibundel agar **super gampang** dijalankan di **cPanel Shared Hosting (Flaz Cloud)** menggunakan **Node.js versi 24** (kompatibel juga dengan Node 22).

Seluruh library server (`express`, `dotenv`, `@google/genai`) sudah dibundel di dalam **`server.cjs`**, dan tampilan React + Tailwind sudah dikompilasi ke dalam **`dist/`**, sehingga cPanel tidak perlu melakukan build berat di server hosting.

---

## Langkah 1: Siapkan File Upload (ZIP)
Ambil file & folder berikut dari proyek ini lalu kompres menjadi 1 file `travelerspapua-deploy.zip`:
- `server.cjs`
- `dist/` (seluruh isi folder)
- `data/` (seluruh isi folder)
- `uploads/` (seluruh isi folder)
- `package.json`

*(Tidak perlu upload `node_modules/`, `src/`, atau `server/`.)*

---

## Langkah 2: Bersihkan `public_html` Agar Tidak Bentrok
1. Login ke **cPanel Flaz Cloud** -> buka **File Manager**.
2. Masuk ke folder **`public_html/`**:
   - Hapus atau pindahkan file bawaan hosting seperti `index.html`, `index.php`, atau `default.php` jika ada.
   - Jika ada file `.htaccess` lama yang berisi aturan redirect paksa `http://` ke `https://`, **nonaktifkan/hapus sementara** aturan redirect itu (cukup sisakan aturan Passenger jika sudah ada). Ini penting agar pengecekan `http://travelerspapua.com/` oleh CloudLinux cPanel tidak gagal.

---

## Langkah 3: Upload File ke Folder Aplikasi
1. Masih di **File Manager**, naik ke folder utama (`/home/username_cpanel/`, **di luar** `public_html`).
2. Klik **+ Folder** -> buat folder bernama **`travelerspapua`**.
3. Masuk ke folder **`travelerspapua`**, klik **Upload**, pilih `travelerspapua-deploy.zip`, lalu klik **Extract**.
4. Pastikan permission folder **`data`** dan **`uploads`** adalah **`755`** (klik kanan -> *Change Permissions*).
5. Buat file **`.env`** di dalam folder `travelerspapua` (klik **+ File** -> `.env`) lalu isi:
   ```env
   NODE_ENV=production
   GEMINI_API_KEY=isi_api_key_gemini_anda_jika_ada
   ```
   *(Jika tidak memakai fitur auto-translate Gemini, cukup isi `NODE_ENV=production`.)*

---

## Langkah 4: Setup Node.js App (Versi 24) di cPanel
1. Kembali ke dashboard utama cPanel -> buka menu **Setup Node.js App** (di bagian *Software*).
2. Jika sebelumnya sempat gagal membuat aplikasi, hapus dulu aplikasi lama lalu klik **Create Application**.
3. Isi persis seperti ini:
   - **Node.js version**: pilih **24.x** (versi terbaru; jika di daftar cPanel hanya muncul 22.x, pilih 22.x)
   - **Application mode**: **Production**
   - **Application root**: `travelerspapua`
   - **Application URL**: `travelerspapua.com`
   - **Application startup file**: `server.cjs`
4. Klik **Create**.
5. Setelah aplikasi terbuat:
   - Klik **Run NPM Install** (sekarang hanya memasang 3 paket ringan tanpa Vite/Tailwind).
   - *(Jika shared hosting tetap membatasi `npm install`, Anda bisa langsung klik **Start App** / **Restart** karena `server.cjs` sudah mandiri tanpa wajib `node_modules`.)*
6. Klik **Restart**.

---

## Langkah 5: Verifikasi & Aktifkan HTTPS
1. Buka browser dan cek **`http://travelerspapua.com/api/health`** -> harus muncul:
   ```json
   {"ok":true,"status":"up","timestamp":"..."}
   ```
2. Buka **`http://travelerspapua.com/`** -> pastikan website utama, `/jelajah`, `/portal`, dan `/admin` terbuka normal.
3. Setelah semuanya **Running** normal, Anda bisa mengaktifkan **Force HTTPS Redirect** di menu **Domains** cPanel (atau Cloudflare Full SSL) agar domain otomatis memakai `https://travelerspapua.com/`.
