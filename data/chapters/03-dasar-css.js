window.CHAPTERS['03-dasar-css'] = {
  id: '03-dasar-css',
  number: 3,
  title: 'Dasar-Dasar CSS',
  description: 'Pelajari CSS untuk mempercantik halaman web — mulai dari selector, properti umum, warna, tipografi, hingga box model.',
  lessons: [
    {
      id: 'apa-itu-css',
      title: 'Apa Itu CSS?',
      content: [
        {
          type: 'text',
          value: '<p><strong>CSS</strong> adalah singkatan dari <strong>Cascading Style Sheets</strong>. CSS digunakan untuk mengatur tampilan dan tata letak elemen HTML di halaman web. Jika HTML adalah struktur rumah, maka CSS adalah cat, wallpaper, dan dekorasinya.</p><p>Tanpa CSS, halaman web akan terlihat sangat polos — hanya teks hitam di atas latar belakang putih.</p>'
        },
        {
          type: 'text',
          value: '<h3>3 Cara Menambahkan CSS</h3><ul><li><strong>Inline CSS</strong> — Langsung di atribut <code>style</code> elemen HTML</li><li><strong>Internal CSS</strong> — Di dalam tag <code>&lt;style&gt;</code> pada bagian <code>&lt;head&gt;</code></li><li><strong>External CSS</strong> — File <code>.css</code> terpisah yang dihubungkan dengan tag <code>&lt;link&gt;</code></li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- 1. Inline CSS -->\n<p style="color: blue; font-size: 18px;">Teks biru dengan inline CSS</p>\n\n<!-- 2. Internal CSS -->\n<style>\n  .teks-merah {\n    color: red;\n    font-weight: bold;\n  }\n</style>\n<p class="teks-merah">Teks merah dengan internal CSS</p>\n\n<!-- 3. External CSS (di file .html) -->\n<!-- <link rel="stylesheet" href="style.css"> -->'
        },
        {
          type: 'info',
          value: 'Untuk latihan di platform ini, kita akan banyak menggunakan <strong>Internal CSS</strong> (tag <code>&lt;style&gt;</code>) karena lebih praktis. Di proyek nyata, <strong>External CSS</strong> adalah cara yang paling direkomendasikan.'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah tampilan halaman di bawah ini menggunakan internal CSS. Ubah warna latar belakang body, warna teks heading, dan ukuran font paragraf.',
          starterCode: '<style>\n  body {\n    background-color: #f0f9ff;\n    font-family: sans-serif;\n    padding: 20px;\n  }\n  h1 {\n    color: #1e40af;\n    /* Tambahkan style lain di sini */\n  }\n  p {\n    font-size: 16px;\n    /* Coba ubah ukuran font */\n  }\n</style>\n\n<h1>Selamat Datang!</h1>\n<p>Ini adalah halaman pertama yang menggunakan CSS.</p>\n<p>CSS membuat halaman web jadi lebih menarik!</p>'
        },
        {
          type: 'text',
          value: '<h3>Sintaks Dasar CSS</h3><p>Setiap aturan CSS terdiri dari <strong>selector</strong> dan <strong>declaration block</strong>:</p>'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Sintaks CSS */\nselector {\n  property: value;\n  property: value;\n}\n\n/* Contoh */\nh1 {\n  color: blue;          /* properti: nilai; */\n  font-size: 32px;      /* properti: nilai; */\n  text-align: center;   /* properti: nilai; */\n}'
        },
        {
          type: 'quiz',
          question: 'Apa kepanjangan dari CSS?',
          options: [
            'Creative Style Sheets',
            'Cascading Style Sheets',
            'Computer Style System',
            'Colorful Style Sheets'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'selector-css',
      title: 'Selector CSS',
      content: [
        {
          type: 'text',
          value: '<p><strong>Selector</strong> adalah cara kita "memilih" elemen HTML mana yang ingin kita beri style. Selector adalah bagian terpenting dari CSS karena menentukan elemen mana yang akan terpengaruh oleh aturan CSS kita.</p>'
        },
        {
          type: 'text',
          value: '<h3>Jenis-Jenis Selector</h3><ul><li><strong>Element Selector</strong> — Memilih berdasarkan nama tag: <code>p</code>, <code>h1</code>, <code>div</code></li><li><strong>Class Selector</strong> — Memilih berdasarkan class (diawali titik): <code>.nama-class</code></li><li><strong>ID Selector</strong> — Memilih berdasarkan ID (diawali pagar): <code>#nama-id</code></li><li><strong>Universal Selector</strong> — Memilih semua elemen: <code>*</code></li><li><strong>Descendant Selector</strong> — Memilih elemen di dalam elemen lain: <code>div p</code></li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  /* Element Selector */\n  p { color: #333; }\n\n  /* Class Selector - bisa dipakai berkali-kali */\n  .highlight { background: #fef08a; padding: 4px 8px; }\n\n  /* ID Selector - hanya untuk satu elemen */\n  #judul-utama { color: #1e40af; border-bottom: 3px solid #3b82f6; }\n\n  /* Descendant Selector */\n  .kartu p { font-style: italic; }\n</style>\n\n<h1 id="judul-utama">Belajar Selector</h1>\n<p>Ini paragraf biasa.</p>\n<p class="highlight">Ini paragraf yang di-highlight.</p>\n<div class="kartu" style="border: 1px solid #ddd; padding: 15px; border-radius: 8px;">\n  <p>Teks di dalam kartu (italic karena descendant selector).</p>\n</div>'
        },
        {
          type: 'warning',
          value: 'ID harus unik! Setiap halaman hanya boleh memiliki satu elemen dengan ID yang sama. Jika ingin memberi style yang sama ke banyak elemen, gunakan <strong>class</strong>.'
        },
        {
          type: 'tryit',
          instruction: 'Buat beberapa elemen HTML, lalu gunakan berbagai selector CSS untuk memberi style yang berbeda. Gunakan element selector, class selector, dan ID selector.',
          starterCode: '<style>\n  /* Tambahkan CSS di sini */\n  body {\n    font-family: sans-serif;\n    padding: 20px;\n  }\n\n  /* Beri style pada semua h2 */\n\n  /* Beri style pada class "penting" */\n\n  /* Beri style pada ID "penutup" */\n\n</style>\n\n<h2>Judul Satu</h2>\n<p>Paragraf biasa.</p>\n<p class="penting">Paragraf penting!</p>\n<h2>Judul Dua</h2>\n<p class="penting">Paragraf penting lainnya!</p>\n<p id="penutup">Paragraf penutup.</p>'
        },
        {
          type: 'text',
          value: '<h3>Spesifisitas (Specificity)</h3><p>Ketika beberapa aturan CSS berlaku pada elemen yang sama, browser menggunakan aturan <strong>spesifisitas</strong> untuk menentukan mana yang menang:</p><ol><li>Inline style (paling kuat)</li><li>ID Selector</li><li>Class Selector</li><li>Element Selector (paling lemah)</li></ol>'
        },
        {
          type: 'quiz',
          question: 'Selector CSS mana yang memiliki spesifisitas paling tinggi?',
          options: [
            'Element selector (p)',
            'Class selector (.nama)',
            'ID selector (#nama)',
            'Universal selector (*)'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'properti-umum-css',
      title: 'Properti Umum CSS',
      content: [
        {
          type: 'text',
          value: '<p>Ada ratusan properti CSS, tapi kamu tidak perlu menghafal semuanya sekarang. Mari pelajari properti-properti yang paling sering digunakan.</p>'
        },
        {
          type: 'text',
          value: '<h3>Properti Teks</h3><ul><li><code>color</code> — Warna teks</li><li><code>font-size</code> — Ukuran font</li><li><code>font-weight</code> — Ketebalan font (normal, bold, 100-900)</li><li><code>text-align</code> — Perataan teks (left, center, right, justify)</li><li><code>text-decoration</code> — Dekorasi teks (underline, line-through, none)</li><li><code>line-height</code> — Jarak antar baris</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .demo-teks {\n    font-family: sans-serif;\n    padding: 20px;\n  }\n  .demo-teks h2 {\n    color: #1e40af;\n    font-size: 28px;\n    text-align: center;\n    text-decoration: underline;\n  }\n  .demo-teks p {\n    color: #374151;\n    font-size: 16px;\n    line-height: 1.6;\n    text-align: justify;\n  }\n  .tebal { font-weight: bold; }\n  .miring { font-style: italic; }\n  .coret { text-decoration: line-through; color: #ef4444; }\n</style>\n\n<div class="demo-teks">\n  <h2>Properti Teks CSS</h2>\n  <p>Ini adalah contoh paragraf dengan <span class="tebal">teks tebal</span>, <span class="miring">teks miring</span>, dan <span class="coret">teks dicoret</span>.</p>\n</div>'
        },
        {
          type: 'text',
          value: '<h3>Properti Background dan Border</h3><ul><li><code>background-color</code> — Warna latar belakang</li><li><code>background-image</code> — Gambar latar belakang</li><li><code>border</code> — Garis tepi (shorthand: lebar style warna)</li><li><code>border-radius</code> — Sudut melengkung</li></ul>'
        },
        {
          type: 'tryit',
          instruction: 'Buat sebuah kartu profil sederhana menggunakan properti CSS yang sudah dipelajari. Atur warna, font, background, border, dan border-radius.',
          starterCode: '<style>\n  .kartu-profil {\n    font-family: sans-serif;\n    max-width: 300px;\n    padding: 20px;\n    /* Tambahkan border, border-radius, dan background */\n    border: 1px solid #e5e7eb;\n    border-radius: 12px;\n    background-color: white;\n    text-align: center;\n  }\n  .kartu-profil h3 {\n    /* Beri style pada nama */\n    color: #1f2937;\n  }\n  .kartu-profil p {\n    /* Beri style pada deskripsi */\n    color: #6b7280;\n  }\n</style>\n\n<div class="kartu-profil">\n  <h3>Nama Kamu</h3>\n  <p>Web Developer Pemula</p>\n  <p>Sedang belajar HTML dan CSS!</p>\n</div>'
        },
        {
          type: 'info',
          value: 'Properti <code>border</code> adalah shorthand (singkatan). <code>border: 2px solid #333</code> sama dengan menulis <code>border-width: 2px; border-style: solid; border-color: #333;</code> secara terpisah.'
        },
        {
          type: 'quiz',
          question: 'Properti CSS mana yang digunakan untuk membuat sudut elemen menjadi melengkung?',
          options: [
            'border-style',
            'border-curve',
            'border-radius',
            'corner-radius'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'warna-dan-tipografi',
      title: 'Warna dan Tipografi',
      content: [
        {
          type: 'text',
          value: '<p>Warna dan tipografi adalah dua elemen visual yang sangat mempengaruhi tampilan website. Mari pelajari cara mengatur keduanya di CSS.</p>'
        },
        {
          type: 'text',
          value: '<h3>Format Warna di CSS</h3><ul><li><strong>Nama warna:</strong> <code>red</code>, <code>blue</code>, <code>coral</code> (ada 140+ nama warna)</li><li><strong>Hex:</strong> <code>#ff5733</code> (format 6 digit heksadesimal)</li><li><strong>RGB:</strong> <code>rgb(255, 87, 51)</code> (Red, Green, Blue: 0-255)</li><li><strong>RGBA:</strong> <code>rgba(255, 87, 51, 0.5)</code> (dengan transparansi)</li><li><strong>HSL:</strong> <code>hsl(14, 100%, 60%)</code> (Hue, Saturation, Lightness)</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .palet {\n    font-family: sans-serif;\n    display: flex;\n    gap: 10px;\n    flex-wrap: wrap;\n  }\n  .warna-box {\n    width: 100px;\n    height: 80px;\n    border-radius: 8px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    color: white;\n    font-size: 12px;\n    font-weight: bold;\n    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);\n  }\n</style>\n\n<div class="palet">\n  <div class="warna-box" style="background: #3b82f6;">#3b82f6</div>\n  <div class="warna-box" style="background: rgb(239, 68, 68);">rgb()</div>\n  <div class="warna-box" style="background: hsl(160, 84%, 39%);">hsl()</div>\n  <div class="warna-box" style="background: rgba(0,0,0,0.5);">rgba()</div>\n</div>'
        },
        {
          type: 'text',
          value: '<h3>Tipografi (Font)</h3><p>Tipografi menentukan bagaimana teks ditampilkan. Beberapa properti penting:</p><ul><li><code>font-family</code> — Jenis font: <code>sans-serif</code>, <code>serif</code>, <code>monospace</code>, atau font spesifik</li><li><code>font-size</code> — Ukuran: <code>px</code>, <code>em</code>, <code>rem</code>, <code>%</code></li><li><code>font-weight</code> — Ketebalan: <code>100</code> (tipis) sampai <code>900</code> (tebal)</li><li><code>letter-spacing</code> — Jarak antar huruf</li><li><code>word-spacing</code> — Jarak antar kata</li></ul>'
        },
        {
          type: 'tryit',
          instruction: 'Buat palet warna sendiri dengan 4-5 kotak warna menggunakan format warna yang berbeda (nama, hex, rgb, hsl). Atur juga tipografi dengan berbagai font-family dan font-size.',
          starterCode: '<style>\n  body {\n    font-family: sans-serif;\n    padding: 20px;\n  }\n  .judul-serif {\n    font-family: Georgia, serif;\n    font-size: 28px;\n    color: #1e293b;\n    letter-spacing: 2px;\n  }\n  .teks-mono {\n    font-family: \'Courier New\', monospace;\n    font-size: 14px;\n    background: #f1f5f9;\n    padding: 10px;\n    border-radius: 4px;\n  }\n  .palet {\n    display: flex;\n    gap: 10px;\n    margin-top: 20px;\n  }\n  .kotak {\n    width: 80px;\n    height: 80px;\n    border-radius: 8px;\n  }\n</style>\n\n<p class="judul-serif">Font Serif</p>\n<p class="teks-mono">Font Monospace: console.log("Halo!");</p>\n\n<div class="palet">\n  <div class="kotak" style="background: coral;"></div>\n  <!-- Tambahkan kotak warna lainnya -->\n</div>'
        },
        {
          type: 'info',
          value: 'Gunakan satuan <code>rem</code> untuk ukuran font agar responsif. <code>1rem</code> = ukuran font default browser (biasanya 16px). Jadi <code>1.5rem</code> = 24px.'
        },
        {
          type: 'quiz',
          question: 'Format warna CSS mana yang mendukung transparansi (alpha)?',
          options: [
            'Hex (#ff5733)',
            'Nama warna (red)',
            'RGBA (rgba(255,87,51,0.5))',
            'RGB (rgb(255,87,51))'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'box-model',
      title: 'Box Model',
      content: [
        {
          type: 'text',
          value: '<p>Setiap elemen HTML di browser diperlakukan sebagai sebuah "kotak" (<em>box</em>). <strong>Box Model</strong> menjelaskan bagaimana ruang di sekitar elemen dihitung. Memahami box model adalah kunci untuk menguasai layout CSS.</p>'
        },
        {
          type: 'text',
          value: '<h3>4 Lapisan Box Model</h3><p>Dari dalam ke luar:</p><ol><li><strong>Content</strong> — Isi elemen (teks, gambar, dll.)</li><li><strong>Padding</strong> — Ruang antara content dan border (di dalam border)</li><li><strong>Border</strong> — Garis tepi elemen</li><li><strong>Margin</strong> — Ruang di luar border (jarak antar elemen)</li></ol>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .box-demo {\n    font-family: sans-serif;\n    width: 250px;\n    padding: 20px;\n    border: 3px solid #3b82f6;\n    margin: 20px;\n    background-color: #eff6ff;\n    border-radius: 8px;\n  }\n  .label {\n    font-size: 12px;\n    color: #6b7280;\n  }\n</style>\n\n<div class="box-demo">\n  <p><strong>Content Area</strong></p>\n  <p class="label">width: 250px</p>\n  <p class="label">padding: 20px</p>\n  <p class="label">border: 3px solid</p>\n  <p class="label">margin: 20px</p>\n  <p class="label">Total lebar = 250 + 40 + 6 + 40 = 336px</p>\n</div>'
        },
        {
          type: 'warning',
          value: 'Secara default, <code>width</code> hanya mengatur lebar <strong>content</strong>. Padding dan border ditambahkan di luar! Ini sering membuat elemen lebih lebar dari yang diharapkan.'
        },
        {
          type: 'text',
          value: '<h3>Box Sizing</h3><p>Properti <code>box-sizing: border-box</code> mengubah perhitungan agar <code>width</code> mencakup padding dan border. Ini jauh lebih intuitif!</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<style>\n  .kotak {\n    font-family: sans-serif;\n    width: 200px;\n    padding: 20px;\n    border: 3px solid;\n    margin-bottom: 15px;\n    border-radius: 8px;\n  }\n  .content-box {\n    box-sizing: content-box; /* default */\n    border-color: #ef4444;\n    background: #fef2f2;\n  }\n  .border-box {\n    box-sizing: border-box; /* lebih baik! */\n    border-color: #22c55e;\n    background: #f0fdf4;\n  }\n</style>\n\n<div class="kotak content-box">\n  <strong>content-box</strong><br>\n  width: 200px<br>\n  Total: 200 + 40 + 6 = 246px\n</div>\n\n<div class="kotak border-box">\n  <strong>border-box</strong><br>\n  width: 200px<br>\n  Total: 200px (semua sudah termasuk!)\n</div>'
        },
        {
          type: 'tryit',
          instruction: 'Buat 3 kotak dengan ukuran, padding, border, dan margin yang berbeda-beda. Coba gunakan box-sizing: border-box pada salah satunya dan bandingkan hasilnya.',
          starterCode: '<style>\n  * {\n    box-sizing: border-box; /* Terapkan ke semua elemen */\n  }\n  body {\n    font-family: sans-serif;\n    padding: 10px;\n  }\n  .kotak {\n    width: 200px;\n    margin-bottom: 15px;\n    border-radius: 8px;\n  }\n  .kotak-1 {\n    padding: 10px;\n    border: 2px solid #3b82f6;\n    background: #eff6ff;\n  }\n  .kotak-2 {\n    padding: 20px;\n    border: 4px solid #10b981;\n    background: #f0fdf4;\n  }\n  .kotak-3 {\n    padding: 30px;\n    border: 6px dashed #f59e0b;\n    background: #fffbeb;\n  }\n</style>\n\n<div class="kotak kotak-1">Padding kecil</div>\n<div class="kotak kotak-2">Padding sedang</div>\n<div class="kotak kotak-3">Padding besar</div>'
        },
        {
          type: 'quiz',
          question: 'Urutan lapisan Box Model dari dalam ke luar adalah...',
          options: [
            'Margin, Border, Padding, Content',
            'Content, Border, Padding, Margin',
            'Content, Padding, Border, Margin',
            'Padding, Content, Border, Margin'
          ],
          correct: 2
        }
      ]
    }
  ]
};
