window.CHAPTERS['01-pengenalan-html'] = {
  id: '01-pengenalan-html',
  number: 1,
  title: 'Pengenalan HTML',
  description: 'Pelajari dasar-dasar HTML — bahasa markup yang menjadi fondasi setiap halaman web.',
  lessons: [
    {
      id: 'apa-itu-html',
      title: 'Apa Itu HTML?',
      content: [
        {
          type: 'text',
          value: '<p><strong>HTML</strong> adalah singkatan dari <strong>HyperText Markup Language</strong>. HTML adalah bahasa standar yang digunakan untuk membuat halaman web. Setiap website yang kamu kunjungi di browser — dari Google, YouTube, hingga Instagram — semuanya dibangun menggunakan HTML.</p><p>HTML bukanlah bahasa pemrograman, melainkan bahasa <em>markup</em>. Artinya, HTML digunakan untuk <strong>menandai</strong> dan <strong>menyusun</strong> konten di halaman web, seperti teks, gambar, link, dan lainnya.</p>'
        },
        {
          type: 'info',
          value: 'HTML pertama kali diciptakan oleh <strong>Tim Berners-Lee</strong> pada tahun 1991. Versi terbaru saat ini adalah <strong>HTML5</strong>.'
        },
        {
          type: 'text',
          value: '<h3>Analogi Sederhana</h3><p>Bayangkan sebuah rumah:</p><ul><li><strong>HTML</strong> = Struktur rumah (dinding, atap, pintu, jendela)</li><li><strong>CSS</strong> = Dekorasi rumah (cat, wallpaper, furniture)</li><li><strong>JavaScript</strong> = Fungsi rumah (lampu bisa dinyalakan, pintu bisa dibuka)</li></ul><p>HTML adalah fondasi dari semuanya. Tanpa HTML, tidak ada website!</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Website Pertamaku</title>\n  </head>\n  <body>\n    <h1>Halo Dunia!</h1>\n    <p>Ini adalah halaman web pertamaku.</p>\n  </body>\n</html>'
        },
        {
          type: 'text',
          value: '<p>Kode di atas adalah contoh halaman HTML yang sangat sederhana. Jangan khawatir jika belum paham semuanya — kita akan pelajari satu per satu di pelajaran berikutnya!</p>'
        },
        {
          type: 'quiz',
          question: 'Apa kepanjangan dari HTML?',
          options: [
            'HyperText Markup Language',
            'HighText Machine Language',
            'HyperTool Multi Language',
            'Home Tool Markup Language'
          ],
          correct: 0
        }
      ]
    },
    {
      id: 'struktur-dasar',
      title: 'Struktur Dasar HTML',
      content: [
        {
          type: 'text',
          value: '<p>Setiap halaman HTML memiliki struktur dasar yang harus diikuti. Mari kita pelajari bagian-bagian pentingnya.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!DOCTYPE html>\n<html lang="id">\n  <head>\n    <meta charset="UTF-8">\n    <title>Judul Halaman</title>\n  </head>\n  <body>\n    <!-- Konten halaman ditaruh di sini -->\n    <h1>Selamat Datang!</h1>\n  </body>\n</html>'
        },
        {
          type: 'text',
          value: '<h3>Penjelasan Setiap Bagian</h3><ul><li><code>&lt;!DOCTYPE html&gt;</code> — Memberitahu browser bahwa ini adalah dokumen HTML5</li><li><code>&lt;html&gt;</code> — Elemen root (akar) yang membungkus seluruh halaman</li><li><code>&lt;head&gt;</code> — Berisi informasi <em>metadata</em> halaman (tidak terlihat di browser)</li><li><code>&lt;meta charset="UTF-8"&gt;</code> — Mengatur encoding karakter agar bisa menampilkan huruf dari berbagai bahasa</li><li><code>&lt;title&gt;</code> — Judul yang muncul di tab browser</li><li><code>&lt;body&gt;</code> — Berisi semua konten yang <strong>terlihat</strong> di halaman web</li></ul>'
        },
        {
          type: 'warning',
          value: 'Selalu mulai dokumen HTML dengan <code>&lt;!DOCTYPE html&gt;</code>. Tanpa ini, browser mungkin tidak merender halaman dengan benar.'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah judul halaman dan tambahkan paragraf baru di dalam <body>.',
          starterCode: '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Judul Halaman</title>\n  </head>\n  <body>\n    <h1>Halo!</h1>\n    <p>Tulis paragrafmu di sini.</p>\n  </body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Di bagian mana konten yang terlihat oleh pengunjung diletakkan?',
          options: [
            '<head>',
            '<body>',
            '<title>',
            '<meta>'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'tag-dan-elemen',
      title: 'Tag dan Elemen HTML',
      content: [
        {
          type: 'text',
          value: '<p>HTML terdiri dari <strong>elemen-elemen</strong> yang dibentuk menggunakan <strong>tag</strong>. Tag adalah penanda yang memberitahu browser bagaimana menampilkan konten.</p>'
        },
        {
          type: 'text',
          value: '<h3>Anatomi Elemen HTML</h3><p>Sebuah elemen HTML umumnya terdiri dari:</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<p>Ini adalah sebuah paragraf.</p>\n\n<!-- Penjelasan: -->\n<!-- <p>       = tag pembuka (opening tag) -->\n<!-- Ini...   = konten (content) -->\n<!-- </p>      = tag penutup (closing tag) -->'
        },
        {
          type: 'text',
          value: '<h3>Tag yang Sering Digunakan</h3><ul><li><code>&lt;h1&gt;</code> sampai <code>&lt;h6&gt;</code> — Heading (judul), h1 paling besar, h6 paling kecil</li><li><code>&lt;p&gt;</code> — Paragraf</li><li><code>&lt;strong&gt;</code> — Teks tebal (penting)</li><li><code>&lt;em&gt;</code> — Teks miring (penekanan)</li><li><code>&lt;br&gt;</code> — Baris baru (self-closing, tanpa tag penutup)</li><li><code>&lt;hr&gt;</code> — Garis horizontal (self-closing)</li><li><code>&lt;a&gt;</code> — Link</li><li><code>&lt;img&gt;</code> — Gambar (self-closing)</li><li><code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code>, <code>&lt;li&gt;</code> — Daftar (list)</li><li><code>&lt;div&gt;</code> — Container / pembungkus</li><li><code>&lt;span&gt;</code> — Container inline</li></ul>'
        },
        {
          type: 'info',
          value: 'Beberapa tag tidak memerlukan tag penutup, disebut <strong>self-closing tag</strong>. Contoh: <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;input&gt;</code>.'
        },
        {
          type: 'tryit',
          instruction: 'Coba gunakan berbagai tag heading (h1-h6), paragraf, teks tebal, dan list.',
          starterCode: '<h1>Heading 1 - Paling Besar</h1>\n<h2>Heading 2</h2>\n<h3>Heading 3</h3>\n\n<p>Ini paragraf biasa. Ada kata <strong>tebal</strong> dan <em>miring</em>.</p>\n\n<ul>\n  <li>Item pertama</li>\n  <li>Item kedua</li>\n  <li>Item ketiga</li>\n</ul>'
        },
        {
          type: 'quiz',
          question: 'Tag mana yang TIDAK memerlukan tag penutup (self-closing)?',
          options: [
            '<p>',
            '<h1>',
            '<br>',
            '<div>'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'atribut-html',
      title: 'Atribut HTML',
      content: [
        {
          type: 'text',
          value: '<p><strong>Atribut</strong> memberikan informasi tambahan tentang sebuah elemen HTML. Atribut selalu ditulis di dalam <strong>tag pembuka</strong>.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Format: nama="nilai" -->\n<a href="https://google.com">Kunjungi Google</a>\n\n<img src="foto.jpg" alt="Deskripsi foto" width="300">\n\n<p id="intro" class="highlight">Paragraf dengan atribut</p>'
        },
        {
          type: 'text',
          value: '<h3>Atribut yang Sering Digunakan</h3><table style="width:100%; border-collapse:collapse;"><tr style="background:#f1f5f9;"><th style="padding:8px; text-align:left; border:1px solid #e2e8f0;">Atribut</th><th style="padding:8px; text-align:left; border:1px solid #e2e8f0;">Kegunaan</th><th style="padding:8px; text-align:left; border:1px solid #e2e8f0;">Contoh</th></tr><tr><td style="padding:8px; border:1px solid #e2e8f0;"><code>href</code></td><td style="padding:8px; border:1px solid #e2e8f0;">URL tujuan link</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>&lt;a href="..."&gt;</code></td></tr><tr><td style="padding:8px; border:1px solid #e2e8f0;"><code>src</code></td><td style="padding:8px; border:1px solid #e2e8f0;">Sumber file (gambar, video)</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>&lt;img src="..."&gt;</code></td></tr><tr><td style="padding:8px; border:1px solid #e2e8f0;"><code>alt</code></td><td style="padding:8px; border:1px solid #e2e8f0;">Teks alternatif gambar</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>&lt;img alt="..."&gt;</code></td></tr><tr><td style="padding:8px; border:1px solid #e2e8f0;"><code>id</code></td><td style="padding:8px; border:1px solid #e2e8f0;">Identitas unik elemen</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>&lt;div id="..."&gt;</code></td></tr><tr><td style="padding:8px; border:1px solid #e2e8f0;"><code>class</code></td><td style="padding:8px; border:1px solid #e2e8f0;">Kelas untuk styling CSS</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>&lt;p class="..."&gt;</code></td></tr><tr><td style="padding:8px; border:1px solid #e2e8f0;"><code>style</code></td><td style="padding:8px; border:1px solid #e2e8f0;">CSS inline</td><td style="padding:8px; border:1px solid #e2e8f0;"><code>&lt;p style="..."&gt;</code></td></tr></table>'
        },
        {
          type: 'tryit',
          instruction: 'Coba buat link dan gambar menggunakan atribut yang sudah dipelajari.',
          starterCode: '<!-- Buat sebuah link -->\n<a href="https://google.com" target="_blank">Klik di sini untuk ke Google</a>\n\n<br><br>\n\n<!-- Buat gambar dengan atribut -->\n<img src="https://via.placeholder.com/300x200" alt="Gambar contoh" width="300">\n\n<!-- Paragraf dengan style -->\n<p style="color: blue; font-size: 20px;">Teks berwarna biru!</p>'
        },
        {
          type: 'quiz',
          question: 'Atribut apa yang digunakan untuk menentukan URL tujuan sebuah link?',
          options: [
            'src',
            'link',
            'href',
            'url'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'halaman-pertama',
      title: 'Membuat Halaman Web Pertama',
      content: [
        {
          type: 'text',
          value: '<p>Sekarang saatnya menggabungkan semua yang sudah kita pelajari! Mari buat halaman web sederhana — sebuah <strong>halaman profil</strong>.</p>'
        },
        {
          type: 'text',
          value: '<h3>Langkah-langkah</h3><ol><li>Buat struktur dasar HTML</li><li>Tambahkan heading dengan namamu</li><li>Tambahkan paragraf perkenalan</li><li>Buat daftar hobi menggunakan list</li><li>Tambahkan link ke media sosial</li></ol>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <title>Profil Saya</title>\n</head>\n<body>\n  <h1>Halo, Saya Budi!</h1>\n  <p>Saya seorang pelajar yang sedang belajar <strong>web development</strong>.</p>\n\n  <h2>Hobi Saya</h2>\n  <ul>\n    <li>Coding</li>\n    <li>Membaca buku</li>\n    <li>Bermain game</li>\n  </ul>\n\n  <h2>Kontak</h2>\n  <p>Hubungi saya di:</p>\n  <ul>\n    <li><a href="mailto:budi@email.com">Email</a></li>\n    <li><a href="https://github.com" target="_blank">GitHub</a></li>\n  </ul>\n\n  <hr>\n  <p><em>Dibuat dengan HTML &hearts;</em></p>\n</body>\n</html>'
        },
        {
          type: 'tryit',
          instruction: 'Sekarang giliran kamu! Buat halaman profil pribadimu sendiri. Ubah nama, hobi, dan link sesuai dengan dirimu.',
          starterCode: '<!DOCTYPE html>\n<html lang="id">\n<head>\n  <meta charset="UTF-8">\n  <title>Profil Saya</title>\n</head>\n<body>\n  <h1>Halo, Saya [Namamu]!</h1>\n  <p>Saya seorang [deskripsi singkat tentang dirimu].</p>\n\n  <h2>Hobi Saya</h2>\n  <ul>\n    <li>[Hobi 1]</li>\n    <li>[Hobi 2]</li>\n    <li>[Hobi 3]</li>\n  </ul>\n\n  <h2>Hal yang Ingin Saya Pelajari</h2>\n  <ol>\n    <li>HTML dan CSS</li>\n    <li>JavaScript</li>\n    <li>Membuat website</li>\n  </ol>\n\n  <hr>\n  <p><em>Halaman web pertamaku!</em></p>\n</body>\n</html>'
        },
        {
          type: 'info',
          value: 'Selamat! Kamu sudah berhasil menyelesaikan bab pertama. Sekarang kamu sudah mengerti dasar-dasar HTML: struktur halaman, tag, elemen, dan atribut. Di bab selanjutnya, kita akan pelajari HTML lebih lanjut!'
        },
        {
          type: 'quiz',
          question: 'Tag mana yang digunakan untuk membuat daftar berurutan (1, 2, 3, ...)?',
          options: [
            '<ul>',
            '<ol>',
            '<li>',
            '<list>'
          ],
          correct: 1
        }
      ]
    }
  ]
};
