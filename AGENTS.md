<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Proyek Animasi Kue Ulang Tahun

Proyek web interaktif berbasis Next.js dengan animasi 3D (Three.js) dan efek visual konfeti untuk merayakan momen ulang tahun secara virtual.

## IMPORTANT! Peringatan Khusus (Caveats)
- **Komponen Klien untuk Animasi:** Karena menggunakan manipulasi DOM dan WebGL (Three.js), komponen animasi (seperti `BirthdayCake.tsx`) wajib menggunakan direktif `"use client"` dan melakukan inisialisasi canvas di dalam `useEffect`.
- **Dilarang Menggunakan Iframe:** Animasi 3D harus dirender secara native di dalam React Component, jangan menggunakan tag `<iframe>` untuk memuat file HTML terpisah.

## Perintah Utama (Key Commands)
- Menjalankan server development: `npm run dev`
- Membangun aplikasi (production build): `npm run build`
- Menjalankan pengecekan linter: `npm run lint`

## Referensi Desain
- Saat mengubah tata letak, menambahkan elemen UI baru, atau menyesuaikan warna, baca panduan sistem desain di `design.md`.
