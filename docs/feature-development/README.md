# Panduan Tim Talent Pool

Dokumentasi ini khusus untuk dua anggota yang bekerja di branch `feature/talent-page`.

## Urutan membaca

Sebelum menulis kode, kedua anggota wajib membaca:

1. [STANDAR-BERSAMA.md](STANDAR-BERSAMA.md)
2. [KOORDINASI-BRANCH.md](KOORDINASI-BRANCH.md)
3. [TALENT-POOL.md](TALENT-POOL.md)
4. Tugas individual masing-masing:
   - [Talent 1 — Daftar, Card, dan Filter](tasks/TALENT-1-DAFTAR.md)
   - [Talent 2 — Data dan Halaman Profil](tasks/TALENT-2-PROFIL.md)

> Jangan langsung mulai dari kode. Periksa kembali dokumen ini setiap akan memulai tahap baru karena batas file, urutan dependency, privasi data, dan checklist sudah ditentukan di dalamnya.

## Pembagian

```text
feature/talent-page
├─ Talent 1 — daftar, card, search, filter, chips, dan empty state
└─ Talent 2 — type, data, dynamic route, profil detail, dan pembersihan modal
```

Talent 2 membuat dan mengirim kontrak type/data terlebih dahulu. Talent 1 baru mulai setelah melakukan pull terhadap commit tersebut.

## Pull Request

Kedua anggota melakukan commit dan push berkala ke `feature/talent-page`. Pull Request ke `main` hanya dibuat satu kali setelah tugas Talent 1, tugas Talent 2, pengujian, dan review kelompok selesai seluruhnya.
