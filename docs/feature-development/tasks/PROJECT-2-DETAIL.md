# Tugas Project 2 — Data dan Halaman Detail

**Branch:** `feature/project-page`
**Pasangan:** Project 1 — Daftar

## Wajib dibaca

1. [../STANDAR-BERSAMA.md](../STANDAR-BERSAMA.md)
2. [../KOORDINASI-BRANCH.md](../KOORDINASI-BRANCH.md)
3. [../PROJECT-PAGE.md](../PROJECT-PAGE.md), terutama bentuk data dan halaman detail

> Sebelum mulai bekerja setiap hari dan sebelum berpindah tahap, cek kembali dokumen pada `docs/feature-development/`. Jangan hanya mengandalkan pesan WhatsApp karena aturan file dan checklist terbaru tersimpan di branch ini.

## Tugas pertama sebelum pasangan mulai

Buat dan push kontrak awal:

```text
src/modules/projects/types.ts
src/modules/projects/data/projects.ts
```

Kontrak minimal sudah mempunyai type `Project`, slug unik, dan data yang cukup untuk card. Setelah push, beri tahu Project 1 agar melakukan pull.

## File milik Project 2

Hanya Project 2 yang mengubah:

```text
src/modules/projects/types.ts
src/modules/projects/data/projects.ts
src/modules/projects/ProjectDetailPage.tsx
src/modules/projects/components/ProjectGallery.tsx
src/modules/projects/components/ProjectMeta.tsx
app/(public)/projects/[slug]/page.tsx
app/(public)/projects/[slug]/not-found.tsx   # jika diperlukan
public/assets/images/projects/**
```

Project 2 juga bertanggung jawab atas helper pencarian project. Letakkan helper di `data/projects.ts` atau file khusus di dalam `src/modules/projects/data/`.

## Dilarang diubah

```text
app/(public)/projects/page.tsx
src/modules/projects/ProjectListPage.tsx
src/modules/projects/components/ProjectCard.tsx
src/modules/projects/components/ProjectExplorer.tsx
src/modules/projects/components/ProjectFilters.tsx
src/modules/home/**
```

Jika card membutuhkan field baru, tambahkan field pada kontrak lalu beri tahu Project 1 setelah push.

## Checklist

- [ ] Mengumpulkan dan memvalidasi konten tujuh project.
- [ ] Membuat type dan satu sumber data.
- [ ] Membuat slug unik dan helper `getProjectBySlug`.
- [ ] Membuat `generateStaticParams` jika memakai data statis.
- [ ] Membuat halaman detail dengan metadata per project.
- [ ] Menampilkan hero, fakta, tantangan, solusi, fitur, hasil, gallery, dan CTA hanya jika datanya tersedia.
- [ ] Menggunakan `notFound()` untuk slug yang tidak ada.
- [ ] Memastikan link live/repository hanya muncul jika valid dan boleh dipublikasikan.
- [ ] Menguji direct URL, refresh, 404, keyboard, serta ukuran 390, 768, dan 1280 px.

## Commit yang disarankan

```text
feat(projects): add project types and portfolio data
feat(projects): add project detail route
feat(projects): add project metadata and not found state
fix(projects): improve detail responsiveness
```

Selesai berarti seluruh checklist milik Project 2 terpenuhi dan perubahan sudah di-push. PR dibuat satu kali oleh wakil tim setelah pekerjaan Project 1 dan Project 2 selesai seluruhnya.
