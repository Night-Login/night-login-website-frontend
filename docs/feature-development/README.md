# Panduan Tim Project

Dokumentasi ini khusus untuk dua anggota yang bekerja di branch `feature/project-page`.

## Urutan membaca

Sebelum menulis kode, kedua anggota wajib membaca:

1. [STANDAR-BERSAMA.md](STANDAR-BERSAMA.md)
2. [KOORDINASI-BRANCH.md](KOORDINASI-BRANCH.md)
3. [PROJECT-PAGE.md](PROJECT-PAGE.md)
4. Tugas individual masing-masing:
   - [Project 1 — Daftar, Card, dan Filter](tasks/PROJECT-1-DAFTAR.md)
   - [Project 2 — Data dan Halaman Detail](tasks/PROJECT-2-DETAIL.md)

> Jangan langsung mulai dari kode. Periksa kembali dokumen ini setiap akan memulai tahap baru karena batas file, urutan dependency, dan checklist sudah ditentukan di dalamnya.

## Pembagian

```text
feature/project-page
├─ Project 1 — daftar, card, search, filter, dan integrasi Home
└─ Project 2 — type, data, dynamic route, dan halaman detail
```

Project 2 membuat dan mengirim kontrak type/data terlebih dahulu. Project 1 baru mulai setelah melakukan pull terhadap commit tersebut.

## Pull Request

Kedua anggota melakukan commit dan push berkala ke `feature/project-page`. Pull Request ke `main` hanya dibuat satu kali setelah tugas Project 1, tugas Project 2, pengujian, dan review kelompok selesai seluruhnya.
