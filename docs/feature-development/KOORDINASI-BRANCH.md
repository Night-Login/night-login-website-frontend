# Koordinasi Tim Project dalam Satu Branch

Project 1 dan Project 2 bekerja pada `feature/project-page`. Mereka tidak membuat branch tambahan, sehingga kepemilikan file dan sinkronisasi wajib dipatuhi.

## Urutan awal

1. Project 2 membuat `types.ts` dan `data/projects.ts`.
2. Project 2 melakukan commit dan push.
3. Project 2 mengirim nomor commit kepada Project 1.
4. Project 1 melakukan pull, lalu mulai halaman daftar.
5. Setelah itu masing-masing hanya mengubah file miliknya.

## Sebelum mulai bekerja

```powershell
git switch feature/project-page
git status
git pull --rebase origin feature/project-page
```

Pastikan `git status` bersih. Jika masih ada perubahan lokal, commit dahulu sebelum melakukan pull.

## Sebelum push

```powershell
git status
git add <file-milik-anda>
git commit -m "pesan commit"
git pull --rebase origin feature/project-page
git push origin feature/project-page
```

Jika muncul conflict, jangan memilih isi secara acak dan jangan memakai `git push --force`. Kirim pesan conflict kepada pasangan dan mentor.

## Aturan kepemilikan

- Hanya ubah file yang tercantum pada tugas individual.
- Jika membutuhkan perubahan file pasangan, minta pemilik file yang mengubahnya.
- Jangan mengubah `package.json`, `pnpm-lock.yaml`, global CSS, layout global, atau shared components tanpa persetujuan mentor.
- Beri tahu pasangan setelah push dengan menyebutkan commit dan file yang berubah.
- Baca kembali seluruh dokumen di `docs/feature-development/` sebelum mulai tahap baru.

Format update:

```text
[PROJECT 2]
Selesai: type dan data awal
Commit: abc1234
File: types.ts, data/projects.ts
Project 1 sudah boleh pull dan mulai halaman daftar.
```
