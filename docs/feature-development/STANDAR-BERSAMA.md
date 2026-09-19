# Standar Bersama Project & Talent Pool

Panduan ini wajib diikuti oleh kedua pengembang.

## 1. Aturan folder

```text
app/
└─ (public)/
   ├─ projects/
   │  ├─ page.tsx
   │  └─ [slug]/
   │     ├─ page.tsx
   │     └─ not-found.tsx          # opsional; boleh memakai not-found global
   └─ talent-pool/
      ├─ page.tsx
      └─ [slug]/
         ├─ page.tsx
         └─ not-found.tsx          # opsional

src/
└─ modules/
   ├─ projects/
   │  ├─ components/
   │  ├─ data/
   │  ├─ ProjectListPage.tsx
   │  ├─ ProjectDetailPage.tsx
   │  └─ types.ts
   └─ talent-pool/
      ├─ components/
      ├─ data/
      ├─ TalentPoolPage.tsx
      ├─ TalentDetailPage.tsx
      └─ types.ts
```

Aturannya:

- `app/(public)/**/page.tsx`: route, metadata, `params`, `notFound()`, dan pemanggilan module page.
- `src/modules/<fitur>/components`: komponen khusus satu fitur.
- `src/modules/<fitur>/data`: data statis dan fungsi pencarian data.
- `src/components`: hanya untuk komponen yang benar-benar dipakai lintas fitur.
- `public/assets/images/projects`: gambar project.
- `public/assets/images/photos`: foto profil talent.

Jangan memindahkan komponen ke `src/components` hanya karena namanya umum seperti `Card`. Pindahkan hanya jika API dan tampilannya memang digunakan oleh lebih dari satu fitur.

## 2. Penamaan

| Jenis | Pola | Contoh |
| --- | --- | --- |
| Komponen | PascalCase | `ProjectCard.tsx` |
| File data/utilitas | camelCase | `projects.ts`, `getProjectBySlug.ts` |
| Type | PascalCase | `Project`, `TalentMember` |
| Slug URL | kebab-case | `find-it-2023` |
| Folder fitur | kebab-case/plural konsisten | `talent-pool`, `projects` |

Jangan memakai nama generik baru seperti `Card.tsx`, `Data.ts`, atau `Modal.tsx`. Nama harus menjelaskan konteksnya.

## 3. Server dan Client Component

Default-kan komponen sebagai Server Component. Tambahkan `"use client"` hanya ketika komponen membutuhkan:

- `useState`, `useEffect`, atau browser API;
- event handler interaktif;
- search/filter langsung di browser.

Contoh pembagian:

```text
ProjectListPage             Server Component
└─ ProjectExplorer         Client Component (search/filter)
   └─ ProjectCard          tidak harus client jika tidak memakai state

TalentDetailPage           Server Component
└─ TalentProjectList       Server Component
```

Jangan menjadikan seluruh halaman client hanya karena satu input filter. Isolasi bagian interaktif di komponen kecil.

## 4. Aturan data

- Setiap item wajib mempunyai `slug` unik dan stabil.
- Gunakan `id` hanya untuk identitas internal; URL memakai `slug`.
- Data wajib mengikuti type TypeScript, jangan gunakan `any`.
- Field opsional tidak boleh menghasilkan area kosong atau tombol mati.
- URL eksternal wajib lengkap, misalnya `https://github.com/...`.
- Jangan menampilkan data palsu ketika data kosong. Tampilkan empty state atau sembunyikan bagian tersebut.
- Jangan memasukkan email, nilai akademik, nomor telepon, nama client rahasia, atau informasi pribadi tanpa persetujuan pemilik.

Untuk data statis, detail route dapat memakai `generateStaticParams`. Slug yang tidak ditemukan harus menjalankan `notFound()`.

## 5. Bahasa dan konten

Gunakan satu bahasa dalam satu halaman. Untuk tahap ini gunakan Bahasa Indonesia pada label UI:

- `Lihat Detail`
- `Lihat Profil`
- `Kembali ke Daftar Project`
- `Kembali ke Talent Pool`
- `Kunjungi Website`
- `Lihat Repository`
- `Ajukan Project`
- `Hubungi Night Login`

Nama teknologi dan nama produk tetap memakai nama aslinya.

Konten harus nyata, singkat, dan dapat diverifikasi. Hindari kalimat placeholder seperti “I am someone who enjoys seeking challenges”.

## 6. Styling

Gunakan Tailwind CSS yang sudah terpasang dan token yang sudah tersedia:

| Kegunaan | Class/token utama |
| --- | --- |
| Brand | `bg-red`, `text-red` (`#D62340`) |
| Teks utama | `text-dark-1` (`#2E2E2E`) |
| Latar gelap | `bg-dark-2` (`#242424`) |
| Latar terang | `bg-neutral-1`, `bg-neutral-2` |
| Font | `font-poppins` |

Pedoman tampilan:

- container: `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`;
- jarak section: minimal `py-12`, desktop dapat memakai `lg:py-20`;
- card: radius `rounded-2xl`, border halus, shadow secukupnya;
- tombol utama: merah dengan teks putih;
- tombol sekunder: border gelap/merah, latar transparan;
- jangan menambah warna brand baru tanpa persetujuan;
- jangan memakai inline style jika Tailwind sudah dapat mewakili kebutuhan;
- animasi harus singkat dan tetap menghormati `prefers-reduced-motion` yang sudah ada di global CSS.

## 7. Responsive layout

Mulai dari mobile:

- 1 kolom pada mobile;
- 2 kolom pada tablet;
- maksimal 3 kolom card pada desktop, kecuali kontennya terlalu lebar;
- tombol penting minimal setinggi 44 px;
- jangan memakai lebar tetap yang menyebabkan horizontal scroll;
- gambar card memakai rasio konsisten;
- teks deskripsi pada card dibatasi agar tinggi card stabil.

Uji minimal pada lebar:

```text
390 px   mobile
768 px   tablet
1280 px  desktop
```

## 8. Aksesibilitas

- Card yang membuka halaman harus memakai `Link`, bukan `div onClick`.
- Setiap gambar bermakna mempunyai `alt` yang spesifik.
- Gambar dekoratif memakai `alt=""`.
- Input mempunyai `<label>` yang dapat dibaca screen reader.
- Focus keyboard harus terlihat.
- Jangan menaruh `<button>` di dalam `<Link>`.
- Tautan eksternal yang membuka tab baru memakai `rel="noopener noreferrer"`.
- Heading berurutan: satu `h1`, dilanjutkan `h2`, lalu `h3`.
- Empty state dan pesan “tidak ditemukan” harus berupa teks, bukan hanya gambar.

## 9. State yang wajib tersedia

Setiap halaman daftar harus mempunyai:

1. state normal berisi data;
2. hasil filter kosong;
3. reset filter;
4. data opsional yang tidak lengkap tanpa merusak layout.

Setiap halaman detail harus menangani slug tidak dikenal dengan halaman 404.

## 10. Pemeriksaan sebelum dianggap selesai

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Selain perintah di atas, periksa manual:

- seluruh link dan tombol;
- navigasi keyboard;
- tampilan mobile, tablet, dan desktop;
- pencarian/filter;
- URL detail langsung dari address bar;
- refresh pada halaman detail;
- slug yang tidak ada menghasilkan 404;
- tidak ada error atau warning baru di console browser.
