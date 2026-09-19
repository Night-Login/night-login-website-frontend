# Spesifikasi Halaman Project

**Branch:** `feature/project-page`
**Pemilik:** Tim Project (dua orang)
**Status:** rancangan untuk dievaluasi

## 1. Tujuan

Membuat portfolio project Night Login yang membantu pengunjung memahami:

- project apa yang pernah diselesaikan;
- masalah dan solusi yang dikerjakan;
- divisi, layanan, dan teknologi yang terlibat;
- hasil project;
- cara mengajukan project serupa.

Ini adalah showcase project selesai, bukan dashboard pengelolaan project client.

## 2. Route

| URL | Fungsi |
| --- | --- |
| `/projects` | Daftar seluruh project |
| `/projects/[slug]` | Detail satu project |

Hapus redirect `/projects` ke `/coming-soon` ketika halaman daftar sudah siap.

## 3. Halaman daftar `/projects`

Urutan section:

1. Hero singkat: judul “Projects” dan penjelasan portfolio Night Login.
2. Search dan filter.
3. Grid `ProjectCard`.
4. Empty state bila hasil tidak ditemukan.
5. CTA “Punya kebutuhan serupa?” menuju `/requests/login`.

### Search dan filter MVP

- Search: judul, ringkasan, teknologi.
- Filter kategori/divisi: gunakan nilai yang benar-benar ada pada data.
- Filter tahun: opsional jika seluruh data mempunyai tahun.
- Tombol `Reset Filter` muncul ketika filter aktif.

Jangan membuat sorting, pagination, atau filter kompleks pada tahap pertama jika datanya masih tujuh item.

## 4. Isi `ProjectCard`

| Elemen | Wajib | Catatan |
| --- | --- | --- |
| Cover image | Ya | Rasio konsisten, misalnya 16:9 |
| Kategori/divisi | Ya | Badge singkat |
| Judul | Ya | Maksimal dua baris |
| Ringkasan | Ya | 1–2 kalimat, bukan placeholder |
| Tahun selesai | Ya | Format empat digit |
| Teknologi utama | Ya | Tampilkan maksimal tiga, sisanya `+N` |
| Tombol/tautan | Ya | `Lihat Detail` |

Seluruh area card boleh menjadi satu `Link` ke `/projects/[slug]`. Jangan menaruh tombol interaktif lain di dalam link card.

## 5. Halaman detail `/projects/[slug]`

Urutan konten yang disarankan:

1. Breadcrumb atau link `Kembali ke Daftar Project`.
2. Hero: cover, judul, kategori/divisi, tahun, ringkasan.
3. Ringkasan fakta: peran Night Login, layanan, teknologi, durasi (jika diketahui).
4. `Latar Belakang / Tantangan`.
5. `Solusi yang Dibangun`.
6. `Fitur Utama` berupa daftar singkat.
7. `Proses atau Kontribusi`.
8. `Hasil` yang faktual dan dapat diverifikasi.
9. Gallery, hanya jika ada lebih dari satu gambar yang layak.
10. Tim/talent terkait, hanya dengan persetujuan dan data valid.
11. CTA penutup.

### Tombol halaman detail

| Tombol | Kondisi | Tujuan |
| --- | --- | --- |
| `Kembali ke Daftar Project` | Selalu | `/projects` |
| `Kunjungi Website` | Jika URL live tersedia | URL eksternal |
| `Lihat Repository` | Jika repository boleh dipublikasikan | URL eksternal |
| `Ajukan Project Serupa` | Selalu | `/requests/login` |

Jangan menampilkan tombol kosong, `#`, atau URL palsu.

## 6. Bentuk data

Gunakan bentuk data minimal berikut sebagai acuan, lalu sesuaikan nama type bila diperlukan:

```ts
export type Project = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  description: string;
  coverImage: string;
  category: string;
  division: "nadc" | "ncsc" | "ndsc" | "ngdc" | "nhci" | "nwdc";
  year: number;
  technologies: string[];
  services: string[];
  challenge?: string;
  solution?: string;
  features: string[];
  outcomes?: string[];
  gallery?: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  talentSlugs?: string[];
};
```

Catatan:

- `summary` untuk card; `description` untuk pembuka halaman detail.
- `division` harus memakai kode enam divisi Night Login.
- `outcomes` tidak boleh berisi angka yang tidak dapat dibuktikan.
- `repositoryUrl` hanya diisi untuk repository publik.
- jika nama client bersifat rahasia, jelaskan jenis client tanpa menyebut identitasnya.

## 7. Struktur folder

```text
app/(public)/projects/
├─ page.tsx
└─ [slug]/
   └─ page.tsx

src/modules/projects/
├─ components/
│  ├─ ProjectCard.tsx
│  ├─ ProjectExplorer.tsx
│  ├─ ProjectFilters.tsx
│  ├─ ProjectGallery.tsx
│  └─ ProjectMeta.tsx
├─ data/
│  └─ projects.ts
├─ ProjectListPage.tsx
├─ ProjectDetailPage.tsx
└─ types.ts
```

Komponen dapat dikurangi jika terlalu kecil. Jangan membuat satu file per elemen teks.

## 8. Hubungan dengan Home

Saat ini Home memiliki:

```text
src/modules/home/components/ProjectCard.tsx
src/modules/home/data/projects.ts
```

Target akhirnya adalah `src/modules/projects/data/projects.ts` menjadi sumber data utama. Home cukup mengambil beberapa project unggulan dari data tersebut. Namun lakukan perubahan Home setelah halaman Projects stabil agar risiko konflik lebih kecil.

Card Home boleh tetap berbeda tampilannya karena konteksnya carousel, tetapi datanya tidak boleh diduplikasi.

## 9. Urutan pengerjaan

1. Audit tujuh project dan kumpulkan konten yang benar.
2. Buat type dan satu sumber data dengan slug unik.
3. Buat halaman daftar tanpa filter terlebih dahulu.
4. Buat `ProjectCard` dan responsive grid.
5. Buat dynamic route detail dan 404.
6. Tambahkan search/filter.
7. Hubungkan data project ke section Home.
8. Tambahkan metadata per detail.
9. Uji seluruh state dan jalankan quality checks.

## 10. Definition of Done

- `/projects` tidak lagi redirect.
- Seluruh project memakai deskripsi nyata, bukan teks placeholder.
- Seluruh card membuka URL detail yang benar.
- Setiap halaman detail bisa dibuka langsung dan di-refresh.
- Slug tidak valid menghasilkan 404.
- Search/filter dan reset bekerja.
- Tidak ada link palsu atau data sensitif.
- Layout rapi pada 390, 768, dan 1280 px.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, dan `pnpm build` lulus.
- PR ke `main` baru dibuat setelah seluruh checklist selesai.

## 11. Hal yang perlu dikonfirmasi mentor

- Deskripsi nyata untuk tujuh project yang tersedia.
- Tahun, divisi, teknologi, dan layanan setiap project.
- Apakah website/repository tiap project boleh dipublikasikan.
- Apakah nama client dan anggota tim boleh ditampilkan.
- Project mana yang menjadi featured project di Home.

## 12. Pembagian dua pengembang Project

Keduanya bekerja pada branch:

```powershell
git switch feature/project-page
git pull origin feature/project-page
```

Pembagian individual:

| Orang | Fokus | Panduan |
| --- | --- | --- |
| Project 1 | Halaman daftar, card, search, filter, dan integrasi Home | [tasks/PROJECT-1-DAFTAR.md](tasks/PROJECT-1-DAFTAR.md) |
| Project 2 | Type, data, helper, dynamic route, dan halaman detail | [tasks/PROJECT-2-DETAIL.md](tasks/PROJECT-2-DETAIL.md) |

Project 2 menyelesaikan kontrak data terlebih dahulu. Setelah commit kontrak data di-push, Project 1 melakukan pull dan mulai membuat daftar berdasarkan kontrak tersebut. Setelah itu mereka tidak mengubah file milik satu sama lain.

Jangan mengubah file berikut tanpa persetujuan mentor karena digunakan oleh seluruh website:

```text
app/layout.tsx
app/(public)/layout.tsx
src/styles/globals.css
src/components/**
tailwind.config.ts
package.json
pnpm-lock.yaml
```

## 13. Checklist gabungan tim Project

### Tahap 1 — Siapkan konten dan data

- [ ] Kumpulkan informasi nyata untuk tujuh project.
- [ ] Konfirmasi gambar, nama client, anggota tim, dan link yang boleh dipublikasikan.
- [ ] Buat type `Project`.
- [ ] Buat satu sumber data `src/modules/projects/data/projects.ts`.
- [ ] Tambahkan slug unik untuk setiap project.

### Tahap 2 — Buat halaman daftar

- [ ] Hapus redirect `/projects` setelah halaman pengganti siap.
- [ ] Buat hero dan pengantar.
- [ ] Buat responsive grid.
- [ ] Buat `ProjectCard` sesuai spesifikasi.
- [ ] Pastikan setiap card menuju URL detail.

### Tahap 3 — Buat halaman detail

- [ ] Buat `app/(public)/projects/[slug]/page.tsx`.
- [ ] Tampilkan seluruh section detail yang datanya tersedia.
- [ ] Tambahkan tombol kembali dan CTA.
- [ ] Tambahkan metadata berdasarkan project.
- [ ] Pastikan slug tidak dikenal menghasilkan 404.

### Tahap 4 — Tambahkan interaksi

- [ ] Buat search.
- [ ] Buat filter kategori/divisi.
- [ ] Buat reset filter.
- [ ] Buat empty state.
- [ ] Tampilkan jumlah hasil jika membantu.

### Tahap 5 — Integrasi dan pengujian

- [ ] Gunakan data Project yang sama pada section Home.
- [ ] Uji 390 px, 768 px, dan 1280 px.
- [ ] Uji keyboard, link, filter, detail route, refresh, dan 404.
- [ ] Jalankan seluruh quality checks.

## 14. Commit dan Pull Request tim Project

Commit dibuat bertahap selama bekerja:

```text
feat(projects): add project data model
feat(projects): add project listing page
feat(projects): add project detail route
feat(projects): add search and filters
fix(projects): improve mobile layout
```

Setelah satu commit selesai, push ke branch yang sama:

```powershell
git push origin feature/project-page
```

> **Jangan membuat Pull Request hanya karena card atau satu halaman selesai.** Pull Request `feature/project-page` → `main` dibuat hanya setelah seluruh checklist Project, Definition of Done, dan pengujian selesai.

Deskripsi PR minimal memuat:

- ringkasan halaman yang dibuat;
- cara menguji daftar, filter, detail, dan 404;
- hasil `pnpm lint`, `pnpm typecheck`, `pnpm test`, dan `pnpm build`;
- screenshot daftar dan detail pada desktop serta mobile;
- data atau keputusan yang masih perlu diperhatikan reviewer.
