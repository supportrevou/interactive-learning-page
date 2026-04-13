window.CHAPTERS['06-dasar-javascript'] = {
  id: '06-dasar-javascript',
  number: 6,
  title: 'Dasar JavaScript',
  description: 'Pelajari dasar-dasar JavaScript — bahasa pemrograman yang membuat website menjadi interaktif dan dinamis.',
  lessons: [
    {
      id: 'apa-itu-javascript',
      title: 'Apa Itu JavaScript?',
      content: [
        {
          type: 'text',
          value: '<p><strong>JavaScript</strong> adalah bahasa pemrograman yang berjalan di browser. Jika HTML adalah struktur dan CSS adalah tampilan, maka JavaScript adalah <strong>otak</strong> dari website — ia membuat halaman web menjadi interaktif dan dinamis.</p><p>Dengan JavaScript, kamu bisa:</p><ul><li>Merespons klik tombol</li><li>Menampilkan atau menyembunyikan elemen</li><li>Mengambil data dari server</li><li>Memvalidasi form</li><li>Dan masih banyak lagi!</li></ul>'
        },
        {
          type: 'info',
          value: 'JavaScript BERBEDA dengan Java. Meskipun namanya mirip, keduanya adalah bahasa yang sangat berbeda. JavaScript awalnya bernama <em>Mocha</em>, lalu <em>LiveScript</em>, sebelum akhirnya menjadi JavaScript.'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- JavaScript ditulis di dalam tag <script> -->\n<!DOCTYPE html>\n<html>\n<body>\n  <h1 id="judul">Halo!</h1>\n  <button onclick="ubahTeks()">Klik Saya</button>\n\n  <script>\n    function ubahTeks() {\n      document.getElementById(\'judul\').textContent = \'JavaScript Keren!\';\n    }\n  </script>\n</body>\n</html>'
        },
        {
          type: 'tryit',
          instruction: 'Coba jalankan kode ini dan klik tombolnya. Lihat bagaimana JavaScript mengubah teks di halaman!',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h1 id="judul">Selamat Datang!</h1>\n  <button onclick="ubahTeks()">Klik untuk Ubah Teks</button>\n\n  <script>\n    function ubahTeks() {\n      document.getElementById(\'judul\').textContent = \'Halo dari JavaScript!\';\n    }\n  </script>\n</body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Apa fungsi utama JavaScript dalam pengembangan web?',
          options: [
            'Membuat struktur halaman',
            'Mengatur tampilan dan warna',
            'Membuat halaman web menjadi interaktif',
            'Menghubungkan ke database'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'variabel-dan-tipe-data',
      title: 'Variabel dan Tipe Data',
      content: [
        {
          type: 'text',
          value: '<p><strong>Variabel</strong> adalah wadah untuk menyimpan data. Bayangkan variabel seperti kotak berlabel — kamu memasukkan sesuatu ke dalam kotak dan memberinya nama agar mudah ditemukan.</p><p>Dalam JavaScript modern, ada 3 cara mendeklarasikan variabel:</p><ul><li><code>let</code> — variabel yang nilainya bisa diubah</li><li><code>const</code> — variabel yang nilainya tetap (konstan)</li><li><code>var</code> — cara lama (tidak disarankan untuk kode baru)</li></ul>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Mendeklarasikan variabel\nlet nama = "Budi";\nlet umur = 25;\nlet sudahMenikah = false;\n\nconst PI = 3.14159;\nconst NAMA_APLIKASI = "BelajarKode";\n\n// Tipe data dasar di JavaScript:\n// 1. String   - teks     → "Halo", \'Dunia\'\n// 2. Number   - angka    → 42, 3.14\n// 3. Boolean  - benar/salah → true, false\n// 4. Null     - kosong (disengaja)\n// 5. Undefined - belum diberi nilai'
        },
        {
          type: 'info',
          value: 'Gunakan <code>let</code> untuk variabel yang nilainya akan berubah, dan <code>const</code> untuk nilai yang tetap. Hindari <code>var</code> karena memiliki perilaku <em>scope</em> yang bisa membingungkan.'
        },
        {
          type: 'tryit',
          instruction: 'Coba buat variabel dengan nama dan umurmu, lalu tampilkan di halaman menggunakan document.write().',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h2>Data Diri</h2>\n  <div id="output"></div>\n\n  <script>\n    let nama = "Budi";\n    let umur = 25;\n    let kota = "Jakarta";\n\n    document.getElementById(\'output\').innerHTML = \n      \'<p>Nama: \' + nama + \'</p>\' +\n      \'<p>Umur: \' + umur + \' tahun</p>\' +\n      \'<p>Kota: \' + kota + \'</p>\';\n  </script>\n</body>\n</html>'
        },
        {
          type: 'text',
          value: '<h3>Template Literal</h3><p>Cara modern untuk menggabungkan string dan variabel menggunakan backtick (<code>`</code>) dan <code>${}</code>:</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: 'let nama = "Siti";\nlet umur = 22;\n\n// Cara lama (concatenation)\nlet pesan1 = "Halo, nama saya " + nama + " dan umur saya " + umur + " tahun.";\n\n// Cara modern (template literal)\nlet pesan2 = `Halo, nama saya ${nama} dan umur saya ${umur} tahun.`;\n\n// Keduanya menghasilkan output yang sama!'
        },
        {
          type: 'quiz',
          question: 'Apa perbedaan antara let dan const?',
          options: [
            'let untuk angka, const untuk teks',
            'let nilainya bisa diubah, const nilainya tetap',
            'let untuk global, const untuk lokal',
            'Tidak ada perbedaan'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'operator',
      title: 'Operator',
      content: [
        {
          type: 'text',
          value: '<p><strong>Operator</strong> adalah simbol yang digunakan untuk melakukan operasi pada nilai dan variabel. JavaScript memiliki beberapa jenis operator yang penting untuk dipahami.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 1. Operator Aritmatika\nlet a = 10;\nlet b = 3;\n\nlet tambah = a + b;    // 13\nlet kurang = a - b;    // 7\nlet kali = a * b;      // 30\nlet bagi = a / b;      // 3.333...\nlet sisa = a % b;      // 1 (modulus - sisa bagi)\nlet pangkat = a ** b;  // 1000 (10 pangkat 3)\n\n// 2. Operator Perbandingan\n5 == "5"    // true  (nilai sama, tipe diabaikan)\n5 === "5"   // false (nilai sama, tapi tipe berbeda)\n5 !== "5"   // true  (tidak sama persis)\n10 > 5      // true\n3 <= 3      // true\n\n// 3. Operator Logika\ntrue && true   // true  (AND - keduanya harus true)\ntrue || false  // true  (OR - salah satu true)\n!true          // false (NOT - kebalikan)'
        },
        {
          type: 'warning',
          value: 'Selalu gunakan <code>===</code> (strict equality) daripada <code>==</code> (loose equality). Mengapa? Karena <code>==</code> bisa memberikan hasil yang tidak terduga: <code>0 == ""</code> menghasilkan <code>true</code>!'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah nilai variabel a dan b, lalu lihat hasil operasinya. Coba juga operator modulus (%) untuk melihat sisa pembagian.',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h2>Kalkulator Sederhana</h2>\n  <div id="hasil"></div>\n\n  <script>\n    let a = 15;\n    let b = 4;\n\n    let output = `\n      <p><strong>${a} + ${b}</strong> = ${a + b}</p>\n      <p><strong>${a} - ${b}</strong> = ${a - b}</p>\n      <p><strong>${a} x ${b}</strong> = ${a * b}</p>\n      <p><strong>${a} / ${b}</strong> = ${a / b}</p>\n      <p><strong>${a} % ${b}</strong> = ${a % b} (sisa bagi)</p>\n    `;\n\n    document.getElementById(\'hasil\').innerHTML = output;\n  </script>\n</body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Apa hasil dari 10 % 3 dalam JavaScript?',
          options: [
            '3',
            '3.33',
            '1',
            '0'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'kondisi-if-else',
      title: 'Kondisi (if/else)',
      content: [
        {
          type: 'text',
          value: '<p>Kondisi <strong>if/else</strong> memungkinkan program mengambil keputusan berdasarkan kondisi tertentu. Ini seperti persimpangan jalan — program memilih jalur berdasarkan apakah kondisi <code>true</code> atau <code>false</code>.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Struktur if/else\nlet nilai = 75;\n\nif (nilai >= 80) {\n  console.log("Grade A - Sangat Baik!");\n} else if (nilai >= 70) {\n  console.log("Grade B - Baik");\n} else if (nilai >= 60) {\n  console.log("Grade C - Cukup");\n} else {\n  console.log("Grade D - Perlu Perbaikan");\n}'
        },
        {
          type: 'text',
          value: '<h3>Operator Ternary</h3><p>Untuk kondisi sederhana, kamu bisa menggunakan <strong>ternary operator</strong> sebagai singkatan dari if/else:</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: 'let umur = 20;\n\n// Menggunakan if/else\nlet status;\nif (umur >= 18) {\n  status = "Dewasa";\n} else {\n  status = "Anak-anak";\n}\n\n// Menggunakan ternary (lebih singkat)\nlet status2 = umur >= 18 ? "Dewasa" : "Anak-anak";'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah nilai variabel "nilai" dan lihat grade yang dihasilkan berubah. Coba juga tambahkan grade baru!',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h2>Sistem Penilaian</h2>\n  <div id="hasil"></div>\n\n  <script>\n    let nama = "Andi";\n    let nilai = 85;\n    let grade;\n    let warna;\n\n    if (nilai >= 90) {\n      grade = "A";\n      warna = "#2ecc71";\n    } else if (nilai >= 80) {\n      grade = "B";\n      warna = "#3498db";\n    } else if (nilai >= 70) {\n      grade = "C";\n      warna = "#f39c12";\n    } else {\n      grade = "D";\n      warna = "#e74c3c";\n    }\n\n    document.getElementById(\'hasil\').innerHTML = `\n      <p>Nama: <strong>${nama}</strong></p>\n      <p>Nilai: <strong>${nilai}</strong></p>\n      <p>Grade: <span style="color:${warna}; font-size:24px; font-weight:bold">${grade}</span></p>\n    `;\n  </script>\n</body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Kapan blok "else" dijalankan?',
          options: [
            'Selalu dijalankan',
            'Saat kondisi if bernilai true',
            'Saat semua kondisi if dan else if bernilai false',
            'Saat ada error di kode'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'perulangan-loop',
      title: 'Perulangan (Loop)',
      content: [
        {
          type: 'text',
          value: '<p><strong>Perulangan</strong> (loop) memungkinkan kamu menjalankan kode yang sama berkali-kali tanpa harus menulis ulang. Ada beberapa jenis loop di JavaScript:</p><ul><li><code>for</code> — perulangan dengan hitungan yang jelas</li><li><code>while</code> — perulangan selama kondisi terpenuhi</li><li><code>for...of</code> — perulangan untuk setiap item di array</li></ul>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 1. For loop\nfor (let i = 1; i <= 5; i++) {\n  console.log(`Hitungan ke-${i}`);\n}\n\n// 2. While loop\nlet count = 0;\nwhile (count < 3) {\n  console.log(`Count: ${count}`);\n  count++;\n}\n\n// 3. For...of (untuk array)\nlet buah = ["Apel", "Mangga", "Jeruk"];\nfor (let item of buah) {\n  console.log(item);\n}'
        },
        {
          type: 'warning',
          value: 'Hati-hati dengan <strong>infinite loop</strong> (perulangan tak terbatas)! Pastikan kondisi loop akan menjadi <code>false</code> di suatu titik. Contoh: <code>while(true)</code> tanpa <code>break</code> akan membuat browser hang.'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah jumlah item di array buah-buahan dan lihat tabel yang dihasilkan berubah secara otomatis.',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h2>Daftar Buah Favorit</h2>\n  <div id="output"></div>\n\n  <script>\n    let buah = ["Apel", "Mangga", "Jeruk", "Semangka", "Anggur"];\n    let html = \'<table border="1" cellpadding="8" cellspacing="0">\';\n    html += \'<tr><th>No</th><th>Buah</th></tr>\';\n\n    for (let i = 0; i < buah.length; i++) {\n      html += `<tr><td>${i + 1}</td><td>${buah[i]}</td></tr>`;\n    }\n\n    html += \'</table>\';\n    document.getElementById(\'output\').innerHTML = html;\n  </script>\n</body>\n</html>'
        },
        {
          type: 'text',
          value: '<p>Loop sangat berguna untuk memproses data dalam jumlah banyak, misalnya menampilkan daftar produk, membuat tabel, atau mengolah data dari server.</p>'
        },
        {
          type: 'quiz',
          question: 'Berapa kali loop berikut akan berjalan? for (let i = 0; i < 5; i++) { }',
          options: [
            '4 kali',
            '5 kali',
            '6 kali',
            'Tak terbatas'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'fungsi',
      title: 'Fungsi',
      content: [
        {
          type: 'text',
          value: '<p><strong>Fungsi</strong> adalah blok kode yang bisa dipanggil kapan saja dan berulang kali. Fungsi membantu kamu mengorganisir kode menjadi bagian-bagian yang lebih kecil dan mudah dikelola.</p><p>Bayangkan fungsi seperti resep masakan — kamu tulis sekali, lalu bisa dipakai berulang kali kapan saja kamu mau memasak.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 1. Function declaration\nfunction sapa(nama) {\n  return `Halo, ${nama}! Selamat belajar JavaScript.`;\n}\n\n// 2. Function dengan parameter default\nfunction hitungLuas(panjang, lebar = 10) {\n  return panjang * lebar;\n}\n\n// 3. Arrow function (cara modern)\nconst kaliDua = (angka) => angka * 2;\n\n// Memanggil fungsi\nconsole.log(sapa("Budi"));            // "Halo, Budi!..."\nconsole.log(hitungLuas(5, 3));         // 15\nconsole.log(hitungLuas(5));            // 50 (lebar default 10)\nconsole.log(kaliDua(7));               // 14'
        },
        {
          type: 'info',
          value: '<strong>Arrow function</strong> (<code>=></code>) adalah cara singkat menulis fungsi di JavaScript modern. Sering digunakan untuk fungsi-fungsi pendek.'
        },
        {
          type: 'tryit',
          instruction: 'Coba buat fungsi baru yang menghitung keliling persegi panjang (2 * (panjang + lebar)) dan tampilkan hasilnya.',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h2>Kalkulator Bangun Datar</h2>\n  <div id="output"></div>\n\n  <script>\n    function hitungLuasPersegiPanjang(panjang, lebar) {\n      return panjang * lebar;\n    }\n\n    function hitungLuasSegitiga(alas, tinggi) {\n      return 0.5 * alas * tinggi;\n    }\n\n    function hitungLuasLingkaran(jariJari) {\n      return Math.PI * jariJari ** 2;\n    }\n\n    let hasil = \'\';\n    hasil += `<p>Luas Persegi Panjang (5 x 3): <strong>${hitungLuasPersegiPanjang(5, 3)}</strong></p>`;\n    hasil += `<p>Luas Segitiga (alas 6, tinggi 4): <strong>${hitungLuasSegitiga(6, 4)}</strong></p>`;\n    hasil += `<p>Luas Lingkaran (r = 7): <strong>${hitungLuasLingkaran(7).toFixed(2)}</strong></p>`;\n\n    document.getElementById(\'output\').innerHTML = hasil;\n  </script>\n</body>\n</html>'
        },
        {
          type: 'text',
          value: '<p>Fungsi yang baik memiliki satu tugas spesifik, nama yang jelas, dan mengembalikan nilai menggunakan <code>return</code>. Ini disebut prinsip <em>Single Responsibility</em>.</p>'
        },
        {
          type: 'quiz',
          question: 'Apa gunanya keyword "return" di dalam fungsi?',
          options: [
            'Menghentikan program sepenuhnya',
            'Menampilkan teks di layar',
            'Mengembalikan nilai dari fungsi ke pemanggil',
            'Mengulang fungsi dari awal'
          ],
          correct: 2
        }
      ]
    }
  ]
};
