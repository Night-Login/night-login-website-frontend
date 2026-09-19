# Koordinasi Tim Talent Pool dalam Satu Branch

Talent 1 dan Talent 2 bekerja pada `feature/talent-page`. Mereka tidak membuat branch tambahan, sehingga kepemilikan file dan sinkronisasi wajib dipatuhi.

## Urutan awal

1. Talent 2 menyatukan type dan data di `types.ts` serta `data/members.ts`.
2. Talent 2 melakukan commit dan push.
3. Talent 2 mengirim nomor commit kepada Talent 1.
4. Talent 1 melakukan pull, lalu mulai menyesuaikan daftar dan card.
5. Setelah itu masing-masing hanya mengubah file miliknya.

## Sebelum mulai bekerja

```powershell
git switch feature/talent-page
git status
git pull --rebase origin feature/talent-page
```

Pastikan `git status` bersih. Jika masih ada perubahan lokal, commit dahulu sebelum melakukan pull.

## Sebelum push

```powershell
git status
git add <file-milik-anda>
git commit -m "pesan commit"
git pull --rebase origin feature/talent-page
git push origin feature/talent-page
```

Jika muncul conflict, jangan memilih isi secara acak dan jangan memakai `git push --force`. Kirim pesan conflict kepada pasangan dan mentor.

## Serah-terima penghapusan modal

1. Talent 2 menyelesaikan halaman profil detail.
2. Talent 2 memberi tahu Talent 1 bahwa detail sudah siap.
3. Talent 1 menghapus import dan pemanggilan modal dari `TalentPoolPage.tsx`.
4. Talent 1 melakukan push dan memberi tahu Talent 2.
5. Talent 2 melakukan pull, kemudian menghapus `Modal.tsx` serta data dummy lama.

Urutan ini mencegah keduanya mengedit `TalentPoolPage.tsx` atau menghapus modal ketika masih digunakan.

## Aturan kepemilikan

- Hanya ubah file yang tercantum pada tugas individual.
- Jika membutuhkan perubahan file pasangan, minta pemilik file yang mengubahnya.
- Jangan mengubah `package.json`, `pnpm-lock.yaml`, global CSS, layout global, atau shared components tanpa persetujuan mentor.
- Beri tahu pasangan setelah push dengan menyebutkan commit dan file yang berubah.
- Baca kembali seluruh dokumen di `docs/feature-development/` sebelum mulai tahap baru.

Format update:

```text
[TALENT 2]
Selesai: type dan data awal
Commit: abc1234
File: types.ts, data/members.ts
Talent 1 sudah boleh pull dan mulai halaman daftar.
```
