# Choose the Surprise — Birthday Edition for Goyounjung ♡

Website kejutan ulang tahun interaktif, dibuat dengan HTML, CSS, dan JavaScript biasa. Tidak perlu install framework.

## Cara menjalankan di Visual Studio Code

1. Ekstrak ZIP ini.
2. Buka folder `goyounjung-birthday` di Visual Studio Code.
3. Jika belum ada, install ekstensi **Live Server** dari Extensions.
4. Klik kanan `index.html` → **Open with Live Server**.
5. Website akan terbuka di browser.

Bisa juga membuka `index.html` langsung di browser, tetapi Live Server lebih disarankan.

## Tempat memasukkan foto kalian

Buka folder:

`assets/photos/`

Masukkan foto dan beri nama persis seperti ini:

- `foto1.jpg`
- `foto2.jpg`
- `foto3.jpg`
- `foto4.jpg`

Foto akan muncul di halaman **Our Little Memories**. Kalau fotomu PNG, ubah juga ekstensi nama file di `index.html` (misalnya `foto1.png`).

Kamu bisa menambah foto lagi dengan menyalin satu blok `<figure class="polaroid">...</figure>` di bagian `photo-gallery` pada `index.html`, lalu mengganti nama file dan caption.

## Mengganti jawaban pembuka

Buka `script.js`, cari:

`const PASSWORD_ANSWER = "goyounjung";`

Ganti `goyounjung` dengan jawaban yang kamu inginkan. Jawaban tidak peka huruf besar/kecil.

## Mengganti lagu YouTube (cukup di satu tempat)

1. Buka file `script.js`.
2. Cari bagian paling atas bernama `DAFTAR LAGU — EDIT BAGIAN INI SAJA`.
3. Ganti `title` dengan judul lagu, `artist` dengan nama penyanyi, dan `url` dengan link YouTube lengkap.

Contoh format satu lagu:

```js
{ title: "Perfect", artist: "Ed Sheeran", url: "https://www.youtube.com/watch?v=2Vv-BfVoq4g" },
```

Link YouTube bisa berbentuk `https://www.youtube.com/watch?v=...` atau `https://youtu.be/...`. Isi keempat baris lagu yang tersedia. Daftar di halaman website akan mengikuti nama yang kamu tulis di sini secara otomatis.

Pemutaran menggunakan YouTube Embed. Beberapa video membatasi pemutaran di situs lain; jika terjadi, pilih video resmi lain.

## Mengganti kata-kata

- Surat: cari bagian `<!-- SURAT -->` di `index.html`.
- Pesan terakhir setelah meniup lilin: cari `id="secret-message"` di `index.html`.
- Pesan pembuka: cari `id="gate"` di `index.html`.

Semua teks sudah ditulis sebagai contoh personal untuk Goyounjung. Silakan sesuaikan agar terasa seperti kata-katamu sendiri.

## Musik latar opsional

Jika ingin musik latar sendiri, letakkan file MP3 di folder `assets`, lalu di `script.js` isi:

`const BACKGROUND_TRACK = "assets/lagu-latar.mp3";`

Browser biasanya hanya mengizinkan audio mulai setelah pengunjung menekan tombol.

## Struktur folder

```text
goyounjung-birthday/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── photos/
        ├── foto1.jpg
        ├── foto2.jpg
        ├── foto3.jpg
        └── foto4.jpg
```
