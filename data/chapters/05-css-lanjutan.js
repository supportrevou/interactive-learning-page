window.CHAPTERS['05-css-lanjutan'] = {
  id: '05-css-lanjutan',
  number: 5,
  title: 'CSS Lanjutan',
  description: 'Pelajari teknik CSS tingkat lanjut: animasi, pseudo-class, variabel CSS, dan responsive design untuk membuat website yang lebih dinamis dan fleksibel.',
  lessons: [
    {
      id: 'animasi-dan-transition',
      title: 'Animasi dan Transition',
      content: [
        {
          type: 'text',
          value: '<p>CSS <strong>transition</strong> dan <strong>animation</strong> memungkinkan kamu membuat elemen bergerak, berubah warna, atau berubah ukuran secara halus — tanpa JavaScript!</p><p><strong>Transition</strong> digunakan untuk membuat perubahan properti CSS terjadi secara bertahap (smooth), sedangkan <strong>animation</strong> memungkinkan kamu membuat gerakan yang lebih kompleks dengan <em>keyframes</em>.</p>'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Transition: perubahan halus saat hover */\n.tombol {\n  background-color: #3498db;\n  color: white;\n  padding: 12px 24px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background-color 0.3s ease, transform 0.2s ease;\n}\n\n.tombol:hover {\n  background-color: #2980b9;\n  transform: scale(1.05);\n}'
        },
        {
          type: 'info',
          value: 'Properti <code>transition</code> membutuhkan 3 nilai: <strong>properti</strong> yang berubah, <strong>durasi</strong> (dalam detik), dan <strong>timing function</strong> (ease, linear, ease-in-out, dll).'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Animation: gerakan kompleks dengan keyframes */\n@keyframes geser-masuk {\n  0% {\n    opacity: 0;\n    transform: translateY(-20px);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.judul {\n  animation: geser-masuk 0.5s ease forwards;\n}'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah warna background saat hover dan durasi transition menjadi 0.5s. Lihat bagaimana perubahan terjadi lebih lambat!',
          starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .kotak {\n    width: 150px;\n    height: 150px;\n    background-color: #e74c3c;\n    transition: background-color 0.3s ease, border-radius 0.3s ease;\n  }\n  .kotak:hover {\n    background-color: #2ecc71;\n    border-radius: 50%;\n  }\n</style>\n</head>\n<body>\n  <p>Arahkan kursor ke kotak di bawah:</p>\n  <div class="kotak"></div>\n</body>\n</html>'
        },
        {
          type: 'warning',
          value: 'Tidak semua properti CSS bisa di-animasikan. Properti seperti <code>display</code> tidak bisa menggunakan transition. Gunakan <code>opacity</code> dan <code>visibility</code> sebagai alternatif.'
        },
        {
          type: 'quiz',
          question: 'Apa fungsi dari @keyframes dalam CSS?',
          options: [
            'Membuat variabel CSS',
            'Mendefinisikan tahapan gerakan animasi',
            'Menyeleksi elemen tertentu',
            'Mengatur layout halaman'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'pseudo-class-dan-pseudo-element',
      title: 'Pseudo-class dan Pseudo-element',
      content: [
        {
          type: 'text',
          value: '<p><strong>Pseudo-class</strong> digunakan untuk menyeleksi elemen berdasarkan <em>kondisi</em> tertentu, misalnya saat elemen di-hover atau merupakan anak pertama. <strong>Pseudo-element</strong> digunakan untuk menambahkan konten atau menata <em>bagian tertentu</em> dari elemen.</p>'
        },
        {
          type: 'text',
          value: '<h3>Pseudo-class yang Sering Digunakan</h3><ul><li><code>:hover</code> — saat kursor di atas elemen</li><li><code>:focus</code> — saat elemen mendapat fokus (misal input yang diklik)</li><li><code>:first-child</code> — anak pertama dari parent</li><li><code>:nth-child(n)</code> — anak ke-n dari parent</li><li><code>:not(selector)</code> — elemen yang TIDAK cocok dengan selector</li></ul>'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Pseudo-class */\nli:first-child {\n  font-weight: bold;\n  color: #e74c3c;\n}\n\nli:nth-child(even) {\n  background-color: #f0f0f0;\n}\n\ninput:focus {\n  border: 2px solid #3498db;\n  outline: none;\n}'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Pseudo-element */\n/* ::before dan ::after menambahkan konten sebelum/sesudah elemen */\n.label-baru::after {\n  content: "BARU!";\n  background-color: #e74c3c;\n  color: white;\n  padding: 2px 8px;\n  margin-left: 8px;\n  font-size: 12px;\n  border-radius: 4px;\n}\n\n/* ::first-letter untuk huruf pertama */\np.artikel::first-letter {\n  font-size: 2em;\n  font-weight: bold;\n  color: #2c3e50;\n}'
        },
        {
          type: 'tryit',
          instruction: 'Coba tambahkan pseudo-element ::before pada elemen .catatan untuk menampilkan emoji atau teks di depannya.',
          starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .catatan {\n    padding: 12px;\n    background-color: #ffeaa7;\n    border-left: 4px solid #fdcb6e;\n    margin: 8px 0;\n  }\n  .catatan::before {\n    content: "📌 ";\n  }\n  li:nth-child(odd) {\n    background-color: #dfe6e9;\n  }\n</style>\n</head>\n<body>\n  <p class="catatan">Ini adalah catatan penting.</p>\n  <p class="catatan">Jangan lupa belajar CSS!</p>\n  <h3>Daftar Belanja:</h3>\n  <ul>\n    <li>Apel</li>\n    <li>Jeruk</li>\n    <li>Mangga</li>\n    <li>Pisang</li>\n  </ul>\n</body>\n</html>'
        },
        {
          type: 'info',
          value: 'Pseudo-class menggunakan satu titik dua (<code>:</code>), sedangkan pseudo-element menggunakan dua titik dua (<code>::</code>). Contoh: <code>:hover</code> vs <code>::before</code>.'
        },
        {
          type: 'quiz',
          question: 'Apa perbedaan utama antara pseudo-class dan pseudo-element?',
          options: [
            'Pseudo-class untuk warna, pseudo-element untuk ukuran',
            'Pseudo-class untuk kondisi elemen, pseudo-element untuk bagian tertentu elemen',
            'Tidak ada perbedaan, keduanya sama',
            'Pseudo-class hanya untuk link, pseudo-element untuk gambar'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'variabel-css',
      title: 'Variabel CSS (Custom Properties)',
      content: [
        {
          type: 'text',
          value: '<p><strong>Variabel CSS</strong> (disebut juga <em>Custom Properties</em>) memungkinkan kamu menyimpan nilai yang bisa digunakan berulang kali di seluruh stylesheet. Ini sangat berguna untuk menjaga konsistensi warna, ukuran, dan nilai lainnya.</p><p>Variabel CSS ditulis dengan awalan <code>--</code> dan diakses menggunakan fungsi <code>var()</code>.</p>'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Mendefinisikan variabel di :root (berlaku global) */\n:root {\n  --warna-utama: #3498db;\n  --warna-sekunder: #2ecc71;\n  --warna-teks: #2c3e50;\n  --ukuran-font: 16px;\n  --radius: 8px;\n  --bayangan: 0 2px 8px rgba(0, 0, 0, 0.1);\n}\n\n/* Menggunakan variabel */\n.kartu {\n  background-color: white;\n  color: var(--warna-teks);\n  border-radius: var(--radius);\n  box-shadow: var(--bayangan);\n  padding: 20px;\n}\n\n.tombol {\n  background-color: var(--warna-utama);\n  color: white;\n  border-radius: var(--radius);\n}'
        },
        {
          type: 'info',
          value: 'Keuntungan variabel CSS: jika kamu ingin mengubah warna utama website, cukup ubah di satu tempat (<code>:root</code>) dan semua elemen yang menggunakannya akan ikut berubah!'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah nilai --warna-utama di :root menjadi warna lain (misal #e74c3c) dan lihat bagaimana semua elemen berubah sekaligus.',
          starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  :root {\n    --warna-utama: #3498db;\n    --warna-bg: #ecf0f1;\n    --radius: 10px;\n  }\n  body {\n    font-family: Arial, sans-serif;\n    background-color: var(--warna-bg);\n    padding: 20px;\n  }\n  .header {\n    background-color: var(--warna-utama);\n    color: white;\n    padding: 16px;\n    border-radius: var(--radius);\n    text-align: center;\n  }\n  .tombol {\n    background-color: var(--warna-utama);\n    color: white;\n    border: none;\n    padding: 10px 20px;\n    border-radius: var(--radius);\n    margin-top: 12px;\n    cursor: pointer;\n  }\n</style>\n</head>\n<body>\n  <div class="header">\n    <h2>Website Saya</h2>\n  </div>\n  <p>Semua elemen menggunakan variabel yang sama.</p>\n  <button class="tombol">Klik Saya</button>\n</body>\n</html>'
        },
        {
          type: 'text',
          value: '<p>Variabel CSS juga bisa di-<em>override</em> di selector tertentu. Misalnya kamu bisa mengubah <code>--warna-utama</code> hanya untuk elemen tertentu tanpa memengaruhi elemen lain.</p>'
        },
        {
          type: 'quiz',
          question: 'Bagaimana cara menggunakan variabel CSS yang sudah didefinisikan?',
          options: [
            'Langsung tulis nama variabelnya',
            'Gunakan fungsi var(--nama-variabel)',
            'Gunakan tanda $ seperti $nama-variabel',
            'Gunakan fungsi get(--nama-variabel)'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'responsive-design',
      title: 'Responsive Design',
      content: [
        {
          type: 'text',
          value: '<p><strong>Responsive design</strong> adalah pendekatan desain web yang membuat tampilan website menyesuaikan diri dengan berbagai ukuran layar — mulai dari smartphone, tablet, hingga desktop.</p><p>Alat utama untuk responsive design adalah <strong>media query</strong>, yang memungkinkan kamu menerapkan CSS berbeda berdasarkan lebar layar.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Viewport meta tag - WAJIB untuk responsive design -->\n<meta name="viewport" content="width=device-width, initial-scale=1.0">'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Layout default (mobile first) */\n.container {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  padding: 16px;\n}\n\n.kartu {\n  background: white;\n  padding: 20px;\n  border-radius: 8px;\n  box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n}\n\n/* Tablet: 768px ke atas */\n@media (min-width: 768px) {\n  .container {\n    flex-direction: row;\n    flex-wrap: wrap;\n  }\n  .kartu {\n    width: calc(50% - 8px);\n  }\n}\n\n/* Desktop: 1024px ke atas */\n@media (min-width: 1024px) {\n  .kartu {\n    width: calc(33.33% - 12px);\n  }\n}'
        },
        {
          type: 'info',
          value: 'Pendekatan <strong>Mobile First</strong> artinya kamu menulis CSS untuk layar kecil terlebih dahulu, lalu menambahkan media query untuk layar yang lebih besar. Ini dianggap praktik terbaik dalam responsive design.'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah lebar media query atau tambahkan warna background berbeda di setiap breakpoint untuk melihat perbedaannya. Perkecil jendela preview untuk melihat perubahan!',
          starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<style>\n  * { box-sizing: border-box; margin: 0; padding: 0; }\n  body { font-family: Arial, sans-serif; padding: 16px; }\n  .grid {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n  }\n  .item {\n    background-color: #3498db;\n    color: white;\n    padding: 24px;\n    text-align: center;\n    border-radius: 8px;\n  }\n  @media (min-width: 500px) {\n    .grid {\n      flex-direction: row;\n      flex-wrap: wrap;\n    }\n    .item {\n      width: calc(50% - 6px);\n    }\n  }\n</style>\n</head>\n<body>\n  <h2>Layout Responsive</h2>\n  <p>Perkecil jendela untuk melihat perubahan layout.</p>\n  <br>\n  <div class="grid">\n    <div class="item">Item 1</div>\n    <div class="item">Item 2</div>\n    <div class="item">Item 3</div>\n    <div class="item">Item 4</div>\n  </div>\n</body>\n</html>'
        },
        {
          type: 'warning',
          value: 'Jangan lupa menambahkan <code>&lt;meta name="viewport"&gt;</code> di <code>&lt;head&gt;</code>. Tanpa tag ini, media query tidak akan bekerja dengan benar di perangkat mobile.'
        },
        {
          type: 'quiz',
          question: 'Apa fungsi dari media query dalam CSS?',
          options: [
            'Menambahkan animasi pada elemen',
            'Mengimpor file CSS eksternal',
            'Menerapkan style berbeda berdasarkan kondisi layar',
            'Membuat variabel CSS'
          ],
          correct: 2
        }
      ]
    }
  ]
};
