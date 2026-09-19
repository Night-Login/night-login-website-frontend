# Tugas Project 1 — Daftar, Card, dan Filter

**Branch:** `feature/project-page`
**Pasangan:** Project 2 — Data & Detail

## Wajib dibaca

1. [../STANDAR-BERSAMA.md](../STANDAR-BERSAMA.md)
2. [../KOORDINASI-BRANCH.md](../KOORDINASI-BRANCH.md)
3. [../PROJECT-PAGE.md](../PROJECT-PAGE.md), terutama bagian halaman daftar dan isi card

> Sebelum mulai bekerja setiap hari dan sebelum berpindah tahap, cek kembali dokumen pada `docs/feature-development/`. Jangan hanya mengandalkan pesan WhatsApp karena aturan file dan checklist terbaru tersimpan di branch ini.

## Kapan mulai

Mulai setelah Project 2 mengabarkan bahwa `types.ts` dan `data/projects.ts` sudah di-push. Lakukan pull sebelum membuat komponen.

## File milik Project 1

Hanya Project 1 yang mengubah file berikut:

```text
app/(public)/projects/page.tsx
src/modules/projects/ProjectListPage.tsx
src/modules/projects/components/ProjectCard.tsx
src/modules/projects/components/ProjectExplorer.tsx
src/modules/projects/components/ProjectFilters.tsx
src/modules/home/components/ProjectCard.tsx
src/modules/home/components/Projects.tsx
src/modules/home/data/projects.ts
```

Jika sebuah file belum diperlukan, tidak wajib dibuat. `ProjectExplorer` menjadi Client Component untuk search/filter; komponen lain tidak perlu `"use client"` jika tidak memakai state atau event handler.

## Dilarang diubah

```text
src/modules/projects/types.ts
src/modules/projects/data/projects.ts
src/modules/projects/ProjectDetailPage.tsx
src/modules/projects/components/ProjectGallery.tsx
src/modules/projects/components/ProjectMeta.tsx
app/(public)/projects/[slug]/**
```

Jika data kurang, minta Project 2 memperbaruinya.

## Checklist

- [ ] Mengganti redirect `/projects` dengan `ProjectListPage` setelah halaman siap.
- [ ] Membuat hero dan penjelasan singkat.
- [ ] Membuat grid responsive.
- [ ] Membuat card berisi cover, kategori/divisi, judul, ringkasan, tahun, teknologi, dan `Lihat Detail`.
- [ ] Menggunakan `Link` ke `/projects/[slug]`.
- [ ] Membuat pencarian judul/ringkasan/teknologi.
- [ ] Membuat filter kategori/divisi.
- [ ] Membuat tombol reset, jumlah hasil, dan empty state.
- [ ] Menguji keyboard dan ukuran 390, 768, serta 1280 px.
- [ ] Setelah daftar stabil, memigrasikan section Home agar mengambil data Project yang sama.

## Commit yang disarankan

```text
feat(projects): add project listing and cards
feat(projects): add project search and filters
refactor(home): reuse project portfolio data
fix(projects): improve listing responsiveness
```

Selesai berarti seluruh checklist milik Project 1 terpenuhi dan perubahan sudah di-push. Jangan membuat PR sendiri; tunggu Project 2 selesai dan lakukan review kelompok.
