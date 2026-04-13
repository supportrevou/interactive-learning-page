window.CHAPTERS['02-html-lanjutan'] = {
  id: '02-html-lanjutan',
  number: 2,
  title: 'HTML Lanjutan',
  description: 'Pelajari fitur-fitur HTML yang lebih lengkap — form, tabel, semantic HTML, media, dan aksesibilitas dasar.',
  lessons: [
    {
      id: 'form-html',
      title: 'Form HTML',
      content: [
        {
          type: 'text',
          value: '<p><strong>Form</strong> adalah elemen HTML yang digunakan untuk mengumpulkan input dari pengguna. Setiap kali kamu mengisi formulir pendaftaran, login, atau kolom pencarian di sebuah website, kamu sedang menggunakan form HTML.</p><p>Form dibuat menggunakan tag <code>&lt;form&gt;</code> dan berisi berbagai macam elemen input.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<form>\n  <label for="nama">Nama Lengkap:</label>\n  <input type="text" id="nama" name="nama" placeholder="Masukkan nama">\n\n  <label for="email">Email:</label>\n  <input type="email" id="email" name="email" placeholder="contoh@email.com">\n\n  <label for="pesan">Pesan:</label>\n  <textarea id="pesan" name="pesan" rows="4" placeholder="Tulis pesan kamu"></textarea>\n\n  <button type="submit">Kirim</button>\n</form>'
        },
        {
          type: 'text',
          value: '<h3>Jenis-Jenis Input</h3><ul><li><code>type="text"</code> — Input teks biasa</li><li><code>type="email"</code> — Input email (ada validasi otomatis)</li><li><code>type="password"</code> — Input password (teks tersembunyi)</li><li><code>type="number"</code> — Input angka</li><li><code>type="checkbox"</code> — Kotak centang</li><li><code>type="radio"</code> — Tombol pilihan (pilih satu dari beberapa opsi)</li><li><code>type="date"</code> — Pemilih tanggal</li></ul>'
        },
        {
          type: 'info',
          value: 'Atribut <code>for</code> pada <code>&lt;label&gt;</code> harus sama dengan atribut <code>id</code> pada input yang terkait. Ini penting untuk aksesibilitas agar pengguna bisa mengklik label untuk memfokuskan input.'
        },
        {
          type: 'tryit',
          instruction: 'Buat sebuah form pendaftaran sederhana dengan input untuk nama, email, password, dan sebuah tombol submit. Gunakan label untuk setiap input.',
          starterCode: '<form style="max-width: 400px; font-family: sans-serif;">\n  <div style="margin-bottom: 10px;">\n    <label for="nama">Nama:</label><br>\n    <input type="text" id="nama" name="nama" style="width: 100%; padding: 8px;">\n  </div>\n\n  <!-- Tambahkan input email di sini -->\n\n  <!-- Tambahkan input password di sini -->\n\n  <button type="submit" style="padding: 10px 20px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">Daftar</button>\n</form>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Contoh form dengan radio button dan checkbox -->\n<form style="font-family: sans-serif;">\n  <p><strong>Pilih jenis kelamin:</strong></p>\n  <label><input type="radio" name="gender" value="pria"> Pria</label>\n  <label><input type="radio" name="gender" value="wanita"> Wanita</label>\n\n  <p><strong>Hobi:</strong></p>\n  <label><input type="checkbox" name="hobi" value="coding"> Coding</label>\n  <label><input type="checkbox" name="hobi" value="gaming"> Gaming</label>\n  <label><input type="checkbox" name="hobi" value="membaca"> Membaca</label>\n</form>'
        },
        {
          type: 'quiz',
          question: 'Atribut apa yang digunakan pada <label> agar terhubung dengan elemen input?',
          options: [
            'for',
            'name',
            'link',
            'connect'
          ],
          correct: 0
        }
      ]
    },
    {
      id: 'tabel-html',
      title: 'Tabel HTML',
      content: [
        {
          type: 'text',
          value: '<p>Tabel digunakan untuk menampilkan data dalam format baris dan kolom. HTML menyediakan beberapa tag untuk membuat tabel yang terstruktur dengan baik.</p>'
        },
        {
          type: 'text',
          value: '<h3>Tag-Tag Tabel</h3><ul><li><code>&lt;table&gt;</code> — Membuat tabel</li><li><code>&lt;thead&gt;</code> — Bagian header tabel</li><li><code>&lt;tbody&gt;</code> — Bagian isi tabel</li><li><code>&lt;tr&gt;</code> — Table Row (baris)</li><li><code>&lt;th&gt;</code> — Table Header (sel judul, otomatis tebal)</li><li><code>&lt;td&gt;</code> — Table Data (sel data biasa)</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<table style="border-collapse: collapse; width: 100%; font-family: sans-serif;">\n  <thead>\n    <tr style="background: #3b82f6; color: white;">\n      <th style="padding: 10px; border: 1px solid #ddd;">Nama</th>\n      <th style="padding: 10px; border: 1px solid #ddd;">Kelas</th>\n      <th style="padding: 10px; border: 1px solid #ddd;">Nilai</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td style="padding: 10px; border: 1px solid #ddd;">Andi</td>\n      <td style="padding: 10px; border: 1px solid #ddd;">10A</td>\n      <td style="padding: 10px; border: 1px solid #ddd;">85</td>\n    </tr>\n    <tr style="background: #f0f9ff;">\n      <td style="padding: 10px; border: 1px solid #ddd;">Budi</td>\n      <td style="padding: 10px; border: 1px solid #ddd;">10B</td>\n      <td style="padding: 10px; border: 1px solid #ddd;">92</td>\n    </tr>\n  </tbody>\n</table>'
        },
        {
          type: 'info',
          value: 'Gunakan atribut <code>colspan</code> untuk menggabungkan kolom dan <code>rowspan</code> untuk menggabungkan baris. Contoh: <code>&lt;td colspan="2"&gt;</code> akan membuat sel yang memanjang 2 kolom.'
        },
        {
          type: 'tryit',
          instruction: 'Buat tabel jadwal pelajaran dengan 3 kolom: Hari, Mata Pelajaran, dan Jam. Isi minimal 3 baris data.',
          starterCode: '<table style="border-collapse: collapse; width: 100%; font-family: sans-serif;">\n  <thead>\n    <tr style="background: #10b981; color: white;">\n      <th style="padding: 10px; border: 1px solid #ddd;">Hari</th>\n      <th style="padding: 10px; border: 1px solid #ddd;">Mata Pelajaran</th>\n      <th style="padding: 10px; border: 1px solid #ddd;">Jam</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td style="padding: 10px; border: 1px solid #ddd;">Senin</td>\n      <td style="padding: 10px; border: 1px solid #ddd;">Matematika</td>\n      <td style="padding: 10px; border: 1px solid #ddd;">08:00</td>\n    </tr>\n    <!-- Tambahkan baris lainnya di sini -->\n  </tbody>\n</table>'
        },
        {
          type: 'quiz',
          question: 'Tag mana yang digunakan untuk membuat sel judul (header) pada tabel?',
          options: [
            '<td>',
            '<th>',
            '<tr>',
            '<thead>'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'semantic-html',
      title: 'Semantic HTML',
      content: [
        {
          type: 'text',
          value: '<p><strong>Semantic HTML</strong> adalah penggunaan tag HTML yang memiliki makna dan tujuan yang jelas. Daripada menggunakan <code>&lt;div&gt;</code> untuk semuanya, kita menggunakan tag yang menjelaskan fungsi kontennya.</p><p>Ini membantu mesin pencari (SEO), pembaca layar (screen reader), dan developer lain untuk memahami struktur halaman dengan lebih baik.</p>'
        },
        {
          type: 'text',
          value: '<h3>Tag Semantic yang Penting</h3><ul><li><code>&lt;header&gt;</code> — Bagian atas halaman atau section (logo, navigasi)</li><li><code>&lt;nav&gt;</code> — Navigasi utama website</li><li><code>&lt;main&gt;</code> — Konten utama halaman</li><li><code>&lt;article&gt;</code> — Konten mandiri (artikel blog, berita)</li><li><code>&lt;section&gt;</code> — Bagian tematik dari konten</li><li><code>&lt;aside&gt;</code> — Konten sampingan (sidebar)</li><li><code>&lt;footer&gt;</code> — Bagian bawah halaman</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Struktur halaman dengan Semantic HTML -->\n<header style="background: #1e293b; color: white; padding: 15px; font-family: sans-serif;">\n  <h1 style="margin: 0;">Blog Saya</h1>\n  <nav>\n    <a href="#" style="color: #93c5fd; margin-right: 15px;">Beranda</a>\n    <a href="#" style="color: #93c5fd; margin-right: 15px;">Artikel</a>\n    <a href="#" style="color: #93c5fd;">Tentang</a>\n  </nav>\n</header>\n\n<main style="padding: 20px; font-family: sans-serif;">\n  <article>\n    <h2>Judul Artikel</h2>\n    <p>Ini adalah konten artikel yang menarik...</p>\n  </article>\n</main>\n\n<footer style="background: #f1f5f9; padding: 15px; text-align: center; font-family: sans-serif;">\n  <p>&copy; 2026 Blog Saya</p>\n</footer>'
        },
        {
          type: 'warning',
          value: 'Hindari menggunakan <code>&lt;div&gt;</code> untuk semuanya! Ini disebut "div soup" dan membuat kode sulit dipahami. Gunakan tag semantic yang sesuai dengan fungsi kontennya.'
        },
        {
          type: 'tryit',
          instruction: 'Ubah struktur di bawah ini agar menggunakan tag semantic yang tepat. Ganti div-div yang ada dengan tag semantic seperti header, nav, main, article, dan footer.',
          starterCode: '<!-- Ganti div dengan tag semantic yang tepat -->\n<div style="background: #0f172a; color: white; padding: 15px; font-family: sans-serif;">\n  <h1 style="margin: 0;">Website Keren</h1>\n  <div>\n    <a href="#" style="color: #93c5fd; margin-right: 10px;">Home</a>\n    <a href="#" style="color: #93c5fd;">Blog</a>\n  </div>\n</div>\n\n<div style="padding: 20px; font-family: sans-serif;">\n  <div>\n    <h2>Artikel Pertama</h2>\n    <p>Konten artikel di sini...</p>\n  </div>\n</div>\n\n<div style="background: #e2e8f0; padding: 10px; text-align: center; font-family: sans-serif;">\n  <p>Footer Website</p>\n</div>'
        },
        {
          type: 'quiz',
          question: 'Tag semantic mana yang paling tepat untuk membungkus menu navigasi?',
          options: [
            '<div>',
            '<menu>',
            '<nav>',
            '<section>'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'media-html',
      title: 'Media: Gambar, Video, dan Audio',
      content: [
        {
          type: 'text',
          value: '<p>HTML memungkinkan kita menyisipkan berbagai jenis media ke dalam halaman web. Tiga jenis media yang paling umum adalah <strong>gambar</strong>, <strong>video</strong>, dan <strong>audio</strong>.</p>'
        },
        {
          type: 'text',
          value: '<h3>Tag &lt;img&gt; - Gambar</h3><p>Tag <code>&lt;img&gt;</code> digunakan untuk menampilkan gambar. Tag ini adalah <em>self-closing</em> (tidak perlu tag penutup).</p><ul><li><code>src</code> — Alamat/lokasi file gambar</li><li><code>alt</code> — Teks alternatif (wajib! untuk aksesibilitas)</li><li><code>width</code> dan <code>height</code> — Ukuran gambar</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Menampilkan gambar -->\n<img src="https://picsum.photos/400/200" alt="Gambar acak dari Picsum" style="border-radius: 8px; max-width: 100%;">\n\n<!-- Gambar dengan caption -->\n<figure style="margin: 0; font-family: sans-serif;">\n  <img src="https://picsum.photos/400/250" alt="Pemandangan indah" style="border-radius: 8px; max-width: 100%;">\n  <figcaption style="color: #666; font-style: italic; margin-top: 8px;">Gambar 1: Pemandangan yang indah</figcaption>\n</figure>'
        },
        {
          type: 'text',
          value: '<h3>Tag &lt;video&gt; dan &lt;audio&gt;</h3><p>Tag <code>&lt;video&gt;</code> dan <code>&lt;audio&gt;</code> digunakan untuk menyematkan media yang dapat diputar langsung di browser.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Video dengan controls -->\n<video width="400" controls style="border-radius: 8px;">\n  <source src="video.mp4" type="video/mp4">\n  Browser kamu tidak mendukung tag video.\n</video>\n\n<!-- Audio -->\n<audio controls>\n  <source src="musik.mp3" type="audio/mpeg">\n  Browser kamu tidak mendukung tag audio.\n</audio>'
        },
        {
          type: 'info',
          value: 'Atribut <code>alt</code> pada gambar sangat penting! Teks ini akan ditampilkan jika gambar gagal dimuat, dan dibacakan oleh screen reader untuk pengguna tunanetra.'
        },
        {
          type: 'tryit',
          instruction: 'Buat galeri foto sederhana dengan 2 gambar menggunakan tag <figure> dan <figcaption>. Gunakan gambar dari https://picsum.photos dengan ukuran berbeda.',
          starterCode: '<div style="font-family: sans-serif;">\n  <h2>Galeri Foto</h2>\n  <div style="display: flex; gap: 15px; flex-wrap: wrap;">\n    \n    <figure style="margin: 0;">\n      <img src="https://picsum.photos/200/150?random=1" alt="Foto pertama" style="border-radius: 8px;">\n      <figcaption style="color: #666; margin-top: 5px;">Foto 1</figcaption>\n    </figure>\n\n    <!-- Tambahkan foto kedua di sini -->\n\n  </div>\n</div>'
        },
        {
          type: 'quiz',
          question: 'Atribut apa yang WAJIB ada pada tag <img> untuk aksesibilitas?',
          options: [
            'title',
            'src',
            'alt',
            'name'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'aksesibilitas-dasar',
      title: 'Aksesibilitas Dasar',
      content: [
        {
          type: 'text',
          value: '<p><strong>Aksesibilitas web</strong> (Web Accessibility atau sering disingkat <strong>a11y</strong>) adalah praktik membuat website yang dapat digunakan oleh semua orang, termasuk mereka yang memiliki keterbatasan fisik seperti tunanetra, tunarungu, atau keterbatasan motorik.</p><p>Membuat website yang aksesibel bukan hanya hal yang baik dilakukan, tetapi di banyak negara juga merupakan kewajiban hukum.</p>'
        },
        {
          type: 'text',
          value: '<h3>Prinsip Dasar Aksesibilitas</h3><ul><li><strong>Gunakan tag semantic</strong> — Screen reader mengandalkan struktur HTML untuk navigasi</li><li><strong>Tambahkan atribut alt pada gambar</strong> — Agar gambar bisa "dibaca" oleh screen reader</li><li><strong>Gunakan label pada form</strong> — Hubungkan label dengan input menggunakan <code>for</code> dan <code>id</code></li><li><strong>Pastikan kontras warna cukup</strong> — Teks harus mudah dibaca</li><li><strong>Gunakan heading secara berurutan</strong> — h1, h2, h3 harus berurutan, jangan loncat</li></ul>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Contoh BURUK - tidak aksesibel -->\n<div onclick="submit()">\n  <img src="foto.jpg">\n  <div class="judul">Artikel</div>\n</div>\n\n<!-- Contoh BAIK - aksesibel -->\n<article>\n  <img src="foto.jpg" alt="Deskripsi foto yang jelas">\n  <h2>Artikel</h2>\n  <button onclick="submit()">Kirim</button>\n</article>'
        },
        {
          type: 'warning',
          value: 'Jangan pernah menggunakan <code>&lt;div&gt;</code> atau <code>&lt;span&gt;</code> sebagai tombol! Gunakan <code>&lt;button&gt;</code> karena sudah memiliki dukungan keyboard dan screen reader bawaan.'
        },
        {
          type: 'text',
          value: '<h3>Atribut ARIA</h3><p>ARIA (Accessible Rich Internet Applications) menyediakan atribut tambahan untuk meningkatkan aksesibilitas. Gunakan hanya jika tag semantic saja tidak cukup.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Contoh penggunaan atribut ARIA -->\n<nav aria-label="Navigasi utama">\n  <a href="#">Beranda</a>\n  <a href="#">Produk</a>\n</nav>\n\n<button aria-label="Tutup dialog" onclick="close()">\n  &times;\n</button>\n\n<div role="alert" style="background: #fef2f2; color: #dc2626; padding: 10px; border-radius: 4px; font-family: sans-serif;">\n  <strong>Error:</strong> Email tidak valid!\n</div>'
        },
        {
          type: 'tryit',
          instruction: 'Perbaiki kode di bawah ini agar lebih aksesibel. Tambahkan atribut alt pada gambar, gunakan tag semantic, dan hubungkan label dengan input.',
          starterCode: '<div style="font-family: sans-serif; max-width: 400px;">\n  <div style="font-size: 24px; font-weight: bold;">Form Kontak</div>\n\n  <img src="https://picsum.photos/400/100?random=5" style="width: 100%; border-radius: 8px; margin: 10px 0;">\n\n  <div style="margin-bottom: 10px;">\n    <div>Nama Anda:</div>\n    <input type="text" style="width: 100%; padding: 8px;">\n  </div>\n\n  <div style="margin-bottom: 10px;">\n    <div>Email:</div>\n    <input type="email" style="width: 100%; padding: 8px;">\n  </div>\n\n  <div onclick="alert(\'Terkirim!\')" style="padding: 10px 20px; background: #3b82f6; color: white; text-align: center; cursor: pointer; border-radius: 4px;">\n    Kirim\n  </div>\n</div>'
        },
        {
          type: 'quiz',
          question: 'Apa singkatan dari aksesibilitas web dalam komunitas developer?',
          options: [
            'acc',
            'a11y',
            'ax',
            'wcag'
          ],
          correct: 1
        }
      ]
    }
  ]
};
