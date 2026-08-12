# Rantang - Landing Page Prototype

Landing page prototipe untuk **Rantang** (Food Commerce OS for Home Chefs), dibuat menggunakan React, Vite, Tailwind CSS, dan Framer Motion.

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/) (Optimized <300ms transitions)
- **Typography:** 
  - Headings: `Fraunces` (Google Serif Font)
  - Body & UI: `Outfit` (Google Sans-Serif Font)

## 🚀 Memulai Pengembangan Lokal

1. **Install Dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan Server Pengembang (Development Server):**
   ```bash
   npm run dev
   ```
   Buka URL lokal yang ditampilkan di terminal (biasanya `http://localhost:5173`).

3. **Build untuk Produksi:**
   ```bash
   npm run build
   ```
   Hasil kompilasi static file akan tersimpan di folder `dist/`.

4. **Preview Build Produksi:**
   ```bash
   npm run preview
   ```

## 📦 Panduan Deployment

Project ini merupakan *Single Page Application (SPA)* berbasis Vite dan sangat mudah di-deploy ke berbagai penyedia static hosting:

### Vercel / Netlify / Cloudflare Pages
1. Push repositori ini ke GitHub/GitLab.
2. Hubungkan repositori ke platform hosting pilihan Anda (misal: Vercel/Netlify).
3. Konfigurasi build setting (otomatis terdeteksi oleh Vercel/Netlify):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

---
© 2026 Rantang. Food Commerce OS for Home Chefs.
