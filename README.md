# Website Ucapan Ulang Tahun Kekasih

Website statis bertema romantis dengan halaman pembuka amplop surat cinta interaktif, kartu foto 3D, galeri 8 foto, lightbox, animasi, surat, confetti, serta fitur pesan rahasia yang dapat dibuka melalui tombol kejutan.

## Alur pembuka surat cinta
Saat website dibuka, pengunjung akan melihat amplop. Klik amplop untuk membuka animasi surat, baca pesan romantis, lalu tekan **BUKA KEJUTAN ULANG TAHUN** untuk masuk ke halaman utama.

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka folder proyek.
3. Jalankan `index.html` melalui browser.

## Mengganti musik dan suara melalui folder
Tidak ada fitur upload musik di halaman website. Cukup ganti file audio di folder berikut: 

- `assets/music/background.mp3` — musik latar utama. Ganti file ini dengan lagu pilihanmu dan pertahankan nama `background.mp3`.

Format yang disarankan: MP3. Jika memakai format lain, pastikan format tersebut didukung browser dan sesuaikan ekstensi serta `src` audio di `index.html`.

**Catatan autoplay:** browser memblokir pemutaran otomatis sebelum interaksi pengguna. Musik akan mulai dicoba setelah pengunjung pertama kali menyentuh, mengeklik, atau menekan tombol pada halaman.

## Memasukkan foto pribadi
Simpan foto ke folder `assets` dengan nama berikut:
- `foto-kekasih.jpg` — foto utama.
- `foto-1.jpg` sampai `foto-8.jpg` — foto galeri.

## Personalisasi
- Nama: ubah `name: "My Favorite Person"` pada bagian CONFIG di `js/script.js`.
- Kata-kata romantis dan tanggal surat: edit teks terkait di `index.html`.

## Struktur folder
- `index.html` — struktur halaman dan sumber audio.
- `css/style.css` — tampilan, responsif, dan animasi.
- `js/script.js` — interaksi dan fitur pesan rahasia.
- `assets/music/` — musik latar.
- `assets/sounds/` — efek suara ledakan.
- `assets/` — foto pribadi.

Tidak membutuhkan framework atau instalasi. Google Fonts membutuhkan koneksi internet; browser memakai font fallback jika offline.
