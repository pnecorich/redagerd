# RedaGERD 🌿

**RedaGERD** adalah halaman web statis satu halaman (*single-page*) yang padat, responsif, dan ramah SEO ponsel. Dirancang khusus untuk menyajikan informasi praktis seputar **GERD (asam lambung)** dan daftar **buah ramah lambung** beserta estimasi pH, jadwal makan, kombinasi pemulihan, hingga panduan tanya jawab.

---

## ✨ Fitur Utama

* **Konten Padat & Terstruktur:**
  * **5 Pilar Cepat Pulih:** Prinsip dasar pH rendah asam, porsi kecil, kunyahan halus, suhu ruang, dan jeda tidur 3 jam.
  * **8 Buah Ramah Lambung:** Profil lengkap pisang matang, pepaya, melon/*honeydew*, semangka, alpukat, pir kupas, apel manis (Fuji), dan kurma beserta estimasi **pH** dan manfaat utamanya.
  * **Aman vs. Pemicu:** Perbandingan cepat makanan/buah pelapis lambung dengan daftar buah asam yang perlu dihindari sementara.
  * **Jadwal & Porsi Harian:** Panduan waktu makan pagi, siang, dan malam agar ritme pencernaan stabil.
  * **3 Kombinasi Pemulihan:** Sinergi buah dan pendamping ringan (pisang + oat hangat, pepaya + air hangat, melon + air kelapa).
  * **FAQ Interaktif:** Accordion tanya jawab praktis seputar konsumsi buah dan tanda bahaya medis.
* **Motion & Interaksi Halus (Tanpa Library):**
  * *Scroll progress bar* di bagian atas layar.
  * *Ambient floating orbs* & efek *parallax* ringan.
  * *Staggered scroll reveal* dengan `IntersectionObserver`.
  * Efek *3D tilt* & *cursor shine* pada kartu nutrisi dan kombinasi.
  * *Smooth scroll* kustom berbasis `easeOutQuint` + *slide-out navigation drawer*.
* **SEO Mobile & Teknis:**
  * Meta `viewport-fit=cover`, `theme-color`, *Open Graph* (OG) untuk pratinjau tautan di WhatsApp/media sosial, *inline SVG favicon*, serta **JSON-LD Schema (`MedicalWebPage`)**.
* **Ringan & Mandiri:**
  * Murni HTML5, CSS3, dan Vanilla JavaScript tanpa dependensi eksternal, cepat dimuat dan hemat kuota.

---

## 📁 Struktur Folder

```text
redagerd/
├── index.html   # Struktur halaman, konten medis/nutrisi, SVG & SEO JSON-LD
├── style.css    # Palet warna teal/sage, layout responsif, dan animasi CSS
├── script.js    # Smooth scroll, parallax, scroll reveal, 3D tilt & drawer menu
└── README.md    # Dokumentasi repositori
