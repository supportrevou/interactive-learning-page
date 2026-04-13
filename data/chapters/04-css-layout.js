window.CHAPTERS['04-css-layout'] = {
  id: '04-css-layout',
  number: 4,
  title: 'CSS Layout',
  description: 'Kuasai teknik layout CSS modern — display, position, Flexbox, dan CSS Grid untuk membangun halaman web yang rapi.',
  lessons: [
    {
      id: 'display-property',
      title: 'Display Property',
      content: [
        {
          type: 'text',
          value: '<p>Properti <code>display</code> adalah salah satu properti CSS paling penting yang menentukan bagaimana sebuah elemen ditampilkan di halaman. Setiap elemen HTML memiliki nilai display default.</p>'
        },
        {
          type: 'text',
          value: '<h3>Nilai Display Utama</h3><ul><li><strong>block</strong> — Elemen mengambil lebar penuh, dimulai dari baris baru. Contoh: <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code></li><li><strong>inline</strong> — Elemen hanya selebar kontennya, tidak memulai baris baru. Contoh: <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code></li><li><strong>inline-block</strong> — Gabungan keduanya: bisa diatur width/height tapi tidak memulai baris baru</li><li><strong>none</strong> — Elemen disembunyikan sepenuhnya</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .demo { font-family: sans-serif; padding: 10px; }\n  .block-el {\n    display: block;\n    background: #dbeafe;\n    padding: 10px;\n    margin-bottom: 5px;\n    border-radius: 4px;\n  }\n  .inline-el {\n    display: inline;\n    background: #dcfce7;\n    padding: 5px 10px;\n    border-radius: 4px;\n  }\n  .inline-block-el {\n    display: inline-block;\n    background: #fef3c7;\n    padding: 10px 20px;\n    margin: 5px;\n    border-radius: 4px;\n    width: 120px;\n    text-align: center;\n  }\n</style>\n\n<div class="demo">\n  <p><strong>Block:</strong></p>\n  <div class="block-el">Block 1</div>\n  <div class="block-el">Block 2</div>\n\n  <p><strong>Inline:</strong></p>\n  <span class="inline-el">Inline 1</span>\n  <span class="inline-el">Inline 2</span>\n  <span class="inline-el">Inline 3</span>\n\n  <p><strong>Inline-block:</strong></p>\n  <div class="inline-block-el">Item A</div>\n  <div class="inline-block-el">Item B</div>\n  <div class="inline-block-el">Item C</div>\n</div>'
        },
        {
          type: 'info',
          value: 'Elemen <code>inline</code> tidak bisa diberi <code>width</code>, <code>height</code>, <code>margin-top</code>, atau <code>margin-bottom</code>. Jika butuh properti tersebut, gunakan <code>inline-block</code>.'
        },
        {
          type: 'tryit',
          instruction: 'Buat menu navigasi horizontal menggunakan display: inline-block. Buat 4-5 link menu yang berjejer secara horizontal.',
          starterCode: '<style>\n  .navbar {\n    background: #1e293b;\n    padding: 10px 20px;\n    border-radius: 8px;\n    font-family: sans-serif;\n  }\n  .navbar a {\n    display: inline-block;\n    color: white;\n    text-decoration: none;\n    padding: 8px 16px;\n    border-radius: 4px;\n  }\n  .navbar a:hover {\n    background: #334155;\n  }\n</style>\n\n<nav class="navbar">\n  <a href="#">Beranda</a>\n  <a href="#">Tentang</a>\n  <!-- Tambahkan link menu lainnya -->\n</nav>'
        },
        {
          type: 'quiz',
          question: 'Elemen dengan display: inline TIDAK bisa diberi properti...',
          options: [
            'color',
            'font-size',
            'width dan height',
            'padding-left'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'position-property',
      title: 'Position Property',
      content: [
        {
          type: 'text',
          value: '<p>Properti <code>position</code> mengatur bagaimana elemen diposisikan di halaman. Dengan position, kamu bisa memindahkan elemen ke lokasi yang spesifik menggunakan properti <code>top</code>, <code>right</code>, <code>bottom</code>, dan <code>left</code>.</p>'
        },
        {
          type: 'text',
          value: '<h3>Nilai Position</h3><ul><li><strong>static</strong> — Default. Elemen mengikuti aliran normal dokumen</li><li><strong>relative</strong> — Diposisikan relatif terhadap posisi normalnya</li><li><strong>absolute</strong> — Diposisikan relatif terhadap elemen parent yang memiliki position (bukan static)</li><li><strong>fixed</strong> — Diposisikan relatif terhadap viewport (tetap di tempat saat di-scroll)</li><li><strong>sticky</strong> — Gabungan relative dan fixed, menempel saat di-scroll melewati titik tertentu</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .container {\n    font-family: sans-serif;\n    position: relative;\n    width: 300px;\n    height: 200px;\n    background: #f1f5f9;\n    border: 2px solid #94a3b8;\n    border-radius: 8px;\n    padding: 10px;\n  }\n  .kotak-relative {\n    position: relative;\n    top: 10px;\n    left: 20px;\n    background: #dbeafe;\n    padding: 10px;\n    border-radius: 4px;\n    width: fit-content;\n  }\n  .kotak-absolute {\n    position: absolute;\n    bottom: 10px;\n    right: 10px;\n    background: #fecaca;\n    padding: 10px;\n    border-radius: 4px;\n  }\n</style>\n\n<div class="container">\n  <div class="kotak-relative">Relative (geser 10px ke bawah, 20px ke kanan)</div>\n  <div class="kotak-absolute">Absolute (pojok kanan bawah)</div>\n</div>'
        },
        {
          type: 'warning',
          value: 'Elemen dengan <code>position: absolute</code> akan diposisikan relatif terhadap ancestor terdekat yang memiliki position selain <code>static</code>. Jika tidak ada, maka relatif terhadap <code>&lt;body&gt;</code>. Pastikan parent-nya punya <code>position: relative</code>!'
        },
        {
          type: 'tryit',
          instruction: 'Buat sebuah kartu gambar dengan badge/label "BARU" di pojok kanan atas menggunakan position: absolute. Gunakan position: relative pada container-nya.',
          starterCode: '<style>\n  .kartu {\n    position: relative;\n    width: 250px;\n    border: 1px solid #e5e7eb;\n    border-radius: 12px;\n    overflow: hidden;\n    font-family: sans-serif;\n  }\n  .kartu img {\n    width: 100%;\n    display: block;\n  }\n  .badge {\n    position: absolute;\n    /* Atur posisi badge di pojok kanan atas */\n    top: 10px;\n    right: 10px;\n    background: #ef4444;\n    color: white;\n    padding: 4px 12px;\n    border-radius: 20px;\n    font-size: 12px;\n    font-weight: bold;\n  }\n  .kartu-body {\n    padding: 15px;\n  }\n</style>\n\n<div class="kartu">\n  <img src="https://picsum.photos/250/150?random=10" alt="Gambar produk">\n  <span class="badge">BARU</span>\n  <div class="kartu-body">\n    <h3 style="margin: 0 0 5px;">Produk Keren</h3>\n    <p style="margin: 0; color: #6b7280;">Rp 150.000</p>\n  </div>\n</div>'
        },
        {
          type: 'quiz',
          question: 'Position mana yang membuat elemen tetap di tempat meskipun halaman di-scroll?',
          options: [
            'static',
            'relative',
            'absolute',
            'fixed'
          ],
          correct: 3
        }
      ]
    },
    {
      id: 'flexbox',
      title: 'Flexbox',
      content: [
        {
          type: 'text',
          value: '<p><strong>Flexbox</strong> (Flexible Box Layout) adalah metode layout CSS modern yang sangat powerful untuk menyusun elemen dalam satu dimensi — baik secara horizontal (baris) maupun vertikal (kolom). Flexbox membuat penataan layout jadi jauh lebih mudah!</p>'
        },
        {
          type: 'text',
          value: '<h3>Konsep Dasar Flexbox</h3><p>Untuk menggunakan Flexbox, atur <code>display: flex</code> pada elemen parent (disebut <strong>flex container</strong>). Elemen-elemen di dalamnya otomatis menjadi <strong>flex items</strong>.</p><h4>Properti Flex Container:</h4><ul><li><code>flex-direction</code> — Arah: <code>row</code> (horizontal) atau <code>column</code> (vertikal)</li><li><code>justify-content</code> — Perataan di sumbu utama (horizontal jika row)</li><li><code>align-items</code> — Perataan di sumbu silang (vertikal jika row)</li><li><code>flex-wrap</code> — Apakah item pindah ke baris baru jika tidak muat</li><li><code>gap</code> — Jarak antar flex items</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .flex-demo {\n    font-family: sans-serif;\n  }\n  .flex-container {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 10px;\n    background: #f1f5f9;\n    padding: 15px;\n    border-radius: 8px;\n    margin-bottom: 15px;\n  }\n  .flex-item {\n    background: #3b82f6;\n    color: white;\n    padding: 15px 25px;\n    border-radius: 6px;\n    font-weight: bold;\n  }\n  .flex-center {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 150px;\n    background: #0f172a;\n    border-radius: 8px;\n  }\n  .centered-text {\n    color: white;\n    font-size: 20px;\n  }\n</style>\n\n<div class="flex-demo">\n  <p><strong>space-between:</strong></p>\n  <div class="flex-container">\n    <div class="flex-item">1</div>\n    <div class="flex-item">2</div>\n    <div class="flex-item">3</div>\n  </div>\n\n  <p><strong>Perfect centering:</strong></p>\n  <div class="flex-center">\n    <div class="centered-text">Teks di Tengah Sempurna!</div>\n  </div>\n</div>'
        },
        {
          type: 'info',
          value: 'Trik paling terkenal Flexbox: untuk membuat elemen berada tepat di tengah (horizontal dan vertikal), cukup gunakan <code>display: flex; justify-content: center; align-items: center;</code> pada parent-nya!'
        },
        {
          type: 'tryit',
          instruction: 'Buat layout kartu produk menggunakan Flexbox. Buat 3 kartu yang berjejer horizontal dengan gap di antaranya. Gunakan flex-wrap agar responsive.',
          starterCode: '<style>\n  body { font-family: sans-serif; padding: 10px; }\n  .produk-container {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 15px;\n    /* Coba ganti justify-content */\n    justify-content: flex-start;\n  }\n  .produk-kartu {\n    flex: 1;\n    min-width: 150px;\n    border: 1px solid #e5e7eb;\n    border-radius: 10px;\n    padding: 15px;\n    text-align: center;\n    background: white;\n  }\n  .harga {\n    color: #10b981;\n    font-size: 20px;\n    font-weight: bold;\n  }\n</style>\n\n<h2>Produk Kami</h2>\n<div class="produk-container">\n  <div class="produk-kartu">\n    <h3>Produk A</h3>\n    <p>Deskripsi singkat produk</p>\n    <p class="harga">Rp 50.000</p>\n  </div>\n  <div class="produk-kartu">\n    <h3>Produk B</h3>\n    <p>Deskripsi singkat produk</p>\n    <p class="harga">Rp 75.000</p>\n  </div>\n  <!-- Tambahkan kartu produk ketiga -->\n</div>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Flex direction: column -->\n<style>\n  .sidebar {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    width: 200px;\n    background: #1e293b;\n    padding: 15px;\n    border-radius: 8px;\n    font-family: sans-serif;\n  }\n  .sidebar a {\n    color: #e2e8f0;\n    text-decoration: none;\n    padding: 10px 15px;\n    border-radius: 6px;\n  }\n  .sidebar a:hover {\n    background: #334155;\n  }\n  .sidebar a.active {\n    background: #3b82f6;\n    color: white;\n  }\n</style>\n\n<div class="sidebar">\n  <a href="#" class="active">Dashboard</a>\n  <a href="#">Profil</a>\n  <a href="#">Pengaturan</a>\n  <a href="#">Keluar</a>\n</div>'
        },
        {
          type: 'quiz',
          question: 'Properti Flexbox mana yang mengatur perataan item di sumbu utama (main axis)?',
          options: [
            'align-items',
            'justify-content',
            'flex-direction',
            'align-self'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'css-grid',
      title: 'CSS Grid',
      content: [
        {
          type: 'text',
          value: '<p><strong>CSS Grid</strong> adalah sistem layout dua dimensi yang memungkinkan kita mengatur elemen dalam baris <em>dan</em> kolom sekaligus. Jika Flexbox bagus untuk layout satu dimensi, Grid sempurna untuk layout dua dimensi yang lebih kompleks.</p>'
        },
        {
          type: 'text',
          value: '<h3>Properti Grid Container</h3><ul><li><code>display: grid</code> — Mengaktifkan grid layout</li><li><code>grid-template-columns</code> — Mendefinisikan jumlah dan lebar kolom</li><li><code>grid-template-rows</code> — Mendefinisikan jumlah dan tinggi baris</li><li><code>gap</code> — Jarak antar sel grid</li><li><code>grid-template-areas</code> — Memberi nama area grid</li></ul><p>Satuan <code>fr</code> (fraction) membagi ruang tersedia secara proporsional. Contoh: <code>1fr 2fr</code> berarti kolom kedua 2x lebih lebar.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .grid-demo {\n    font-family: sans-serif;\n  }\n  .grid-container {\n    display: grid;\n    grid-template-columns: 1fr 1fr 1fr;\n    gap: 10px;\n    margin-bottom: 20px;\n  }\n  .grid-item {\n    background: #3b82f6;\n    color: white;\n    padding: 20px;\n    border-radius: 8px;\n    text-align: center;\n    font-weight: bold;\n  }\n  .grid-item:nth-child(even) {\n    background: #8b5cf6;\n  }\n</style>\n\n<div class="grid-demo">\n  <p><strong>Grid 3 kolom:</strong></p>\n  <div class="grid-container">\n    <div class="grid-item">1</div>\n    <div class="grid-item">2</div>\n    <div class="grid-item">3</div>\n    <div class="grid-item">4</div>\n    <div class="grid-item">5</div>\n    <div class="grid-item">6</div>\n  </div>\n</div>'
        },
        {
          type: 'text',
          value: '<h3>Grid Template Areas</h3><p>Fitur paling keren dari CSS Grid! Kamu bisa memberi nama area dan menyusun layout secara visual:</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .page-layout {\n    display: grid;\n    grid-template-areas:\n      "header header"\n      "sidebar main"\n      "footer footer";\n    grid-template-columns: 200px 1fr;\n    grid-template-rows: auto 1fr auto;\n    gap: 10px;\n    height: 300px;\n    font-family: sans-serif;\n  }\n  .page-layout > * {\n    padding: 15px;\n    border-radius: 8px;\n  }\n  .page-header { grid-area: header; background: #1e293b; color: white; }\n  .page-sidebar { grid-area: sidebar; background: #e2e8f0; }\n  .page-main { grid-area: main; background: #f0fdf4; }\n  .page-footer { grid-area: footer; background: #1e293b; color: white; text-align: center; }\n</style>\n\n<div class="page-layout">\n  <div class="page-header"><strong>Header</strong></div>\n  <div class="page-sidebar"><strong>Sidebar</strong><br>Menu navigasi</div>\n  <div class="page-main"><strong>Konten Utama</strong><br>Artikel, produk, dll.</div>\n  <div class="page-footer">Footer &copy; 2026</div>\n</div>'
        },
        {
          type: 'tryit',
          instruction: 'Buat galeri foto menggunakan CSS Grid dengan 3 kolom. Gunakan grid-template-columns dan gap. Bonus: buat salah satu foto span 2 kolom menggunakan grid-column: span 2.',
          starterCode: '<style>\n  body { font-family: sans-serif; padding: 10px; }\n  .galeri {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 10px;\n  }\n  .galeri img {\n    width: 100%;\n    height: 120px;\n    object-fit: cover;\n    border-radius: 8px;\n  }\n  .lebar {\n    grid-column: span 2;\n  }\n</style>\n\n<h2>Galeri CSS Grid</h2>\n<div class="galeri">\n  <img src="https://picsum.photos/300/200?random=1" alt="Foto 1" class="lebar">\n  <img src="https://picsum.photos/300/200?random=2" alt="Foto 2">\n  <img src="https://picsum.photos/300/200?random=3" alt="Foto 3">\n  <img src="https://picsum.photos/300/200?random=4" alt="Foto 4">\n  <!-- Tambahkan foto lainnya -->\n</div>'
        },
        {
          type: 'quiz',
          question: 'Satuan CSS Grid yang membagi ruang tersedia secara proporsional adalah...',
          options: [
            'px',
            '%',
            'fr',
            'em'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'latihan-layout-halaman',
      title: 'Latihan: Layout Halaman',
      content: [
        {
          type: 'text',
          value: '<p>Sekarang saatnya menggabungkan semua yang sudah dipelajari! Di pelajaran ini, kita akan membuat layout halaman web lengkap menggunakan kombinasi <strong>Flexbox</strong> dan <strong>CSS Grid</strong>.</p>'
        },
        {
          type: 'text',
          value: '<h3>Kapan Menggunakan Flexbox vs Grid?</h3><ul><li><strong>Flexbox</strong> — Terbaik untuk layout satu dimensi: navbar, menu, daftar item berjejer, centering</li><li><strong>CSS Grid</strong> — Terbaik untuk layout dua dimensi: layout halaman keseluruhan, galeri foto, dashboard</li><li><strong>Kombinasi keduanya</strong> — Gunakan Grid untuk struktur halaman besar, Flexbox untuk komponen di dalamnya</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  * { box-sizing: border-box; margin: 0; }\n  body { font-family: sans-serif; }\n\n  /* Layout utama dengan Grid */\n  .halaman {\n    display: grid;\n    grid-template-areas:\n      "nav nav"\n      "main aside"\n      "footer footer";\n    grid-template-columns: 1fr 250px;\n    grid-template-rows: auto 1fr auto;\n    min-height: 400px;\n    gap: 0;\n  }\n\n  /* Navbar dengan Flexbox */\n  .nav {\n    grid-area: nav;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    background: #0f172a;\n    color: white;\n    padding: 12px 20px;\n  }\n  .nav-links {\n    display: flex;\n    gap: 15px;\n  }\n  .nav-links a {\n    color: #93c5fd;\n    text-decoration: none;\n  }\n\n  .main {\n    grid-area: main;\n    padding: 20px;\n    background: #f8fafc;\n  }\n\n  /* Kartu dengan Flexbox */\n  .kartu-grid {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 12px;\n  }\n  .kartu {\n    background: white;\n    border: 1px solid #e2e8f0;\n    border-radius: 8px;\n    padding: 15px;\n  }\n\n  .aside {\n    grid-area: aside;\n    background: #e2e8f0;\n    padding: 20px;\n  }\n\n  .footer {\n    grid-area: footer;\n    background: #0f172a;\n    color: white;\n    padding: 15px;\n    text-align: center;\n  }\n</style>\n\n<div class="halaman">\n  <nav class="nav">\n    <strong>MyWebsite</strong>\n    <div class="nav-links">\n      <a href="#">Beranda</a>\n      <a href="#">Blog</a>\n      <a href="#">Kontak</a>\n    </div>\n  </nav>\n\n  <main class="main">\n    <h2>Selamat Datang!</h2>\n    <p style="margin: 10px 0 15px;">Dashboard dengan Grid + Flexbox</p>\n    <div class="kartu-grid">\n      <div class="kartu"><strong>Pengunjung</strong><br>1.234</div>\n      <div class="kartu"><strong>Artikel</strong><br>56</div>\n      <div class="kartu"><strong>Komentar</strong><br>789</div>\n      <div class="kartu"><strong>Rating</strong><br>4.8/5</div>\n    </div>\n  </main>\n\n  <aside class="aside">\n    <h3>Sidebar</h3>\n    <ul style="padding-left: 20px; margin-top: 10px;">\n      <li>Menu 1</li>\n      <li>Menu 2</li>\n      <li>Menu 3</li>\n    </ul>\n  </aside>\n\n  <footer class="footer">\n    <p>&copy; 2026 MyWebsite</p>\n  </footer>\n</div>'
        },
        {
          type: 'info',
          value: 'Tips profesional: Gunakan <code>* { box-sizing: border-box; }</code> di awal CSS agar perhitungan ukuran elemen lebih mudah. Hampir semua developer modern menggunakan ini!'
        },
        {
          type: 'tryit',
          instruction: 'Buat layout landing page sederhana yang memiliki: (1) navbar dengan logo dan menu, (2) hero section dengan teks besar di tengah, (3) section fitur dengan 3 kartu, dan (4) footer. Gunakan Grid untuk struktur utama dan Flexbox untuk komponen.',
          starterCode: '<style>\n  * { box-sizing: border-box; margin: 0; }\n  body { font-family: sans-serif; }\n\n  /* Navbar */\n  .navbar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    background: #0f172a;\n    color: white;\n    padding: 15px 30px;\n  }\n  .navbar a {\n    color: #93c5fd;\n    text-decoration: none;\n    margin-left: 20px;\n  }\n\n  /* Hero Section */\n  .hero {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 200px;\n    background: linear-gradient(135deg, #3b82f6, #8b5cf6);\n    color: white;\n    text-align: center;\n  }\n\n  /* Fitur Section */\n  .fitur {\n    padding: 30px;\n    background: #f8fafc;\n  }\n  .fitur-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 20px;\n    margin-top: 20px;\n  }\n  .fitur-kartu {\n    background: white;\n    padding: 20px;\n    border-radius: 10px;\n    border: 1px solid #e2e8f0;\n    text-align: center;\n  }\n\n  /* Footer */\n  .footer {\n    background: #0f172a;\n    color: white;\n    text-align: center;\n    padding: 20px;\n  }\n</style>\n\n<nav class="navbar">\n  <strong>LandingPage</strong>\n  <div>\n    <a href="#">Fitur</a>\n    <a href="#">Harga</a>\n    <a href="#">Kontak</a>\n  </div>\n</nav>\n\n<section class="hero">\n  <div>\n    <h1>Bangun Website Impianmu</h1>\n    <p style="margin-top: 10px; font-size: 18px;">Belajar HTML dan CSS dari nol</p>\n  </div>\n</section>\n\n<section class="fitur">\n  <h2 style="text-align: center;">Fitur Unggulan</h2>\n  <div class="fitur-grid">\n    <div class="fitur-kartu">\n      <h3>Mudah</h3>\n      <p>Materi yang mudah dipahami</p>\n    </div>\n    <!-- Tambahkan 2 kartu fitur lainnya -->\n  </div>\n</section>\n\n<footer class="footer">\n  <p>&copy; 2026 LandingPage</p>\n</footer>'
        },
        {
          type: 'quiz',
          question: 'Untuk layout halaman web keseluruhan (header, sidebar, main, footer), teknik mana yang paling tepat?',
          options: [
            'Hanya Flexbox',
            'Hanya float',
            'CSS Grid',
            'Hanya inline-block'
          ],
          correct: 2
        }
      ]
    }
  ]
};
