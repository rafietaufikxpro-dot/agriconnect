# AgriConnect — Live Web Prototype

Website statis interaktif **AgriConnect** (HTML, CSS, JavaScript murni tanpa proses build) yang siap di-upload langsung ke **GitHub Pages** untuk demo ke juri maupun uji coba responden.

## Fitur Utama
- **Onboarding Mobile Interaktif (`#onboarding`)**: Simulasi Splash Screen & Onboarding.
- **Autentikasi 4 Peran (`#login` & `#register`)**: Mendukung peran *Petani*, *Pembeli*, *Penyedia Alat & Gudang*, dan *Admin*.
- **Homepage (`#home`) & Marketplace (`#marketplace`)**: Pencarian real-time, filter kategori komoditas, serta pengurutan harga.
- **Detail Hasil Panen (`#detail/<id>`)**: Perbandingan Harga Acuan Pasar, kalkulator **Escrow DP 30% / Penuh 100%**, dan **Pesanan Terjadwal**.
- **Sewa Alat (`#sewa-alat`), Cari Gudang (`#gudang`), Edukasi (`#edukasi`), Pesanan Escrow (`#pesanan`), & Dashboard Petani (`#dashboard-petani`)**.

---

## Cara Upload & Hosting Gratis di GitHub Pages (3 Langkah)

### Cara A — Lewat Browser (Upload File, Tanpa Terminal)
1. Buka [github.com](https://github.com) lalu klik **New repository** (misal beri nama `agriconnect`, pilih **Public**), lalu klik **Create repository**.
2. Klik **uploading an existing file**, lalu seret (*drag & drop*) seluruh isi folder `agriconnect-web` (`index.html`, `styles.css`, `app.js`, `data.js`, `favicon.svg`, `.nojekyll`, `README.md`, dan folder `assets/`) ke halaman upload tersebut, lalu klik **Commit changes**.
3. Masuk ke menu **Settings → Pages**:
   - Pada **Source**, pilih **Deploy from a branch**.
   - Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
   - Tunggu 1–2 menit hingga muncul link live Anda:
     `https://<username-github-anda>.github.io/agriconnect/`

### Cara B — Lewat Terminal Git
```bash
cd agriconnect-web
git init
git add .
git commit -m "Deploy AgriConnect interactive web prototype"
git branch -M main
git remote add origin https://github.com/<username>/agriconnect.git
git push -u origin main
```
Setelah itu aktifkan **Settings → Pages → Branch: `main` (`/root`)**.
