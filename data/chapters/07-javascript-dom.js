window.CHAPTERS['07-javascript-dom'] = {
  id: '07-javascript-dom',
  number: 7,
  title: 'JavaScript & DOM',
  description: 'Pelajari cara JavaScript berinteraksi dengan halaman web melalui DOM — mulai dari menyeleksi elemen, menangani event, hingga memanipulasi konten secara dinamis.',
  lessons: [
    {
      id: 'apa-itu-dom',
      title: 'Apa Itu DOM?',
      content: [
        {
          type: 'text',
          value: '<p><strong>DOM</strong> (Document Object Model) adalah representasi halaman web dalam bentuk <em>pohon objek</em> yang bisa diakses dan dimanipulasi oleh JavaScript. Setiap elemen HTML menjadi sebuah <strong>node</strong> (simpul) di dalam pohon DOM.</p><p>Bayangkan DOM seperti peta dari halaman web — JavaScript menggunakan peta ini untuk menemukan, mengubah, menambah, atau menghapus elemen di halaman.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- HTML ini... -->\n<html>\n  <body>\n    <h1>Judul</h1>\n    <p>Paragraf</p>\n  </body>\n</html>\n\n<!-- ...menjadi pohon DOM seperti ini:\n\n  document\n    └── html\n        └── body\n            ├── h1\n            │   └── "Judul"\n            └── p\n                └── "Paragraf"\n-->'
        },
        {
          type: 'info',
          value: 'Objek <code>document</code> adalah pintu masuk utama ke DOM. Semua operasi DOM dimulai dari <code>document</code>, misalnya <code>document.getElementById()</code>.'
        },
        {
          type: 'tryit',
          instruction: 'Jalankan kode ini dan lihat bagaimana JavaScript bisa membaca informasi dari DOM, seperti judul halaman dan jumlah elemen.',
          starterCode: '<!DOCTYPE html>\n<html>\n<head><title>Belajar DOM</title></head>\n<body>\n  <h1>Halo DOM!</h1>\n  <p>Paragraf pertama.</p>\n  <p>Paragraf kedua.</p>\n  <div id="info"></div>\n\n  <script>\n    let judul = document.title;\n    let semuaP = document.getElementsByTagName(\'p\');\n    let h1 = document.querySelector(\'h1\');\n\n    document.getElementById(\'info\').innerHTML = `\n      <hr>\n      <p>Judul halaman: <strong>${judul}</strong></p>\n      <p>Jumlah paragraf: <strong>${semuaP.length}</strong></p>\n      <p>Teks H1: <strong>${h1.textContent}</strong></p>\n    `;\n  </script>\n</body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Apa itu DOM?',
          options: [
            'Bahasa pemrograman untuk web',
            'Representasi halaman web sebagai pohon objek yang bisa dimanipulasi JavaScript',
            'Sebuah framework JavaScript',
            'Alat untuk mendesain tampilan website'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'seleksi-elemen',
      title: 'Seleksi Elemen',
      content: [
        {
          type: 'text',
          value: '<p>Sebelum bisa memanipulasi elemen HTML, kamu harus <strong>menyeleksi</strong> (memilih) elemen tersebut terlebih dahulu. JavaScript menyediakan beberapa metode untuk menyeleksi elemen DOM.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 1. getElementById - menyeleksi berdasarkan id (mengembalikan 1 elemen)\nlet judul = document.getElementById(\'judul-utama\');\n\n// 2. querySelector - menyeleksi dengan CSS selector (1 elemen pertama)\nlet pertama = document.querySelector(\'.kartu\');           // class pertama\nlet nav = document.querySelector(\'nav > ul > li:first-child\');\n\n// 3. querySelectorAll - menyeleksi semua yang cocok (NodeList)\nlet semuaKartu = document.querySelectorAll(\'.kartu\');\n\n// 4. getElementsByClassName - menyeleksi berdasarkan class\nlet items = document.getElementsByClassName(\'item\');\n\n// 5. getElementsByTagName - menyeleksi berdasarkan tag\nlet paragraf = document.getElementsByTagName(\'p\');'
        },
        {
          type: 'info',
          value: '<code>querySelector</code> dan <code>querySelectorAll</code> adalah metode paling fleksibel karena mendukung <strong>semua CSS selector</strong>. Ini yang paling sering digunakan di JavaScript modern.'
        },
        {
          type: 'tryit',
          instruction: 'Coba ubah selector di querySelector untuk menyeleksi elemen yang berbeda, lalu ubah warnanya.',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h1 id="judul">Seleksi Elemen</h1>\n  <ul>\n    <li class="item">Item Satu</li>\n    <li class="item">Item Dua</li>\n    <li class="item">Item Tiga</li>\n  </ul>\n  <p class="teks">Paragraf biasa.</p>\n  <p class="teks spesial">Paragraf spesial.</p>\n  <div id="output"></div>\n\n  <script>\n    // Seleksi satu elemen\n    let judul = document.getElementById(\'judul\');\n    judul.style.color = \'#3498db\';\n\n    // Seleksi semua elemen dengan class "item"\n    let items = document.querySelectorAll(\'.item\');\n    items.forEach(function(item, index) {\n      item.style.backgroundColor = index % 2 === 0 ? \'#dfe6e9\' : \'#ffeaa7\';\n    });\n\n    // Seleksi dengan CSS selector kompleks\n    let spesial = document.querySelector(\'.teks.spesial\');\n    spesial.style.fontWeight = \'bold\';\n    spesial.style.color = \'#e74c3c\';\n\n    document.getElementById(\'output\').innerHTML = \n      `<p>Jumlah item ditemukan: <strong>${items.length}</strong></p>`;\n  </script>\n</body>\n</html>'
        },
        {
          type: 'warning',
          value: '<code>getElementById</code> mengembalikan <strong>satu elemen</strong>, sedangkan <code>querySelectorAll</code> mengembalikan <strong>NodeList</strong> (mirip array). Jangan tertukar!'
        },
        {
          type: 'quiz',
          question: 'Metode apa yang paling tepat untuk menyeleksi SEMUA elemen dengan class "kartu"?',
          options: [
            'document.getElementById("kartu")',
            'document.querySelector(".kartu")',
            'document.querySelectorAll(".kartu")',
            'document.getElement(".kartu")'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'event-handling',
      title: 'Event Handling',
      content: [
        {
          type: 'text',
          value: '<p><strong>Event</strong> adalah sesuatu yang terjadi di halaman web — misalnya klik mouse, ketikan keyboard, atau scroll halaman. <strong>Event handling</strong> adalah cara JavaScript merespons event tersebut.</p><p>Event yang sering digunakan:</p><ul><li><code>click</code> — saat elemen diklik</li><li><code>input</code> — saat nilai input berubah</li><li><code>submit</code> — saat form dikirim</li><li><code>mouseover</code> / <code>mouseout</code> — saat kursor masuk/keluar elemen</li><li><code>keydown</code> / <code>keyup</code> — saat tombol keyboard ditekan/dilepas</li></ul>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Cara terbaik: addEventListener\nlet tombol = document.getElementById(\'tombol\');\n\ntombol.addEventListener(\'click\', function() {\n  alert(\'Tombol diklik!\');\n});\n\n// Dengan arrow function\ntombol.addEventListener(\'click\', () => {\n  alert(\'Diklik lagi!\');\n});\n\n// Event dengan parameter event (e)\nlet input = document.getElementById(\'nama\');\ninput.addEventListener(\'input\', function(e) {\n  console.log(\'Nilai input:\', e.target.value);\n});'
        },
        {
          type: 'info',
          value: 'Gunakan <code>addEventListener</code> daripada atribut HTML seperti <code>onclick</code>. Kenapa? Karena <code>addEventListener</code> bisa menambahkan banyak handler ke satu elemen, dan memisahkan HTML dari JavaScript.'
        },
        {
          type: 'tryit',
          instruction: 'Coba ketik nama di input dan lihat preview berubah secara real-time. Coba juga klik tombol untuk mengubah warna!',
          starterCode: '<!DOCTYPE html>\n<html>\n<body>\n  <h2>Event Handling Demo</h2>\n  <input type="text" id="namaInput" placeholder="Ketik namamu...">\n  <p>Halo, <strong id="namaOutput">___</strong>!</p>\n  <br>\n  <button id="tombolWarna">Ubah Warna Background</button>\n\n  <script>\n    let warna = [\'#ffeaa7\', \'#81ecec\', \'#fab1a0\', \'#a29bfe\', \'#dfe6e9\'];\n    let index = 0;\n\n    // Event: input - real-time update\n    document.getElementById(\'namaInput\').addEventListener(\'input\', function(e) {\n      let nilai = e.target.value || \'___\';\n      document.getElementById(\'namaOutput\').textContent = nilai;\n    });\n\n    // Event: click - ubah warna\n    document.getElementById(\'tombolWarna\').addEventListener(\'click\', function() {\n      document.body.style.backgroundColor = warna[index];\n      index = (index + 1) % warna.length;\n    });\n  </script>\n</body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Metode apa yang direkomendasikan untuk menangani event di JavaScript modern?',
          options: [
            'Atribut onclick di HTML',
            'element.onclick = function()',
            'element.addEventListener()',
            'document.handleEvent()'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'manipulasi-dom',
      title: 'Manipulasi DOM',
      content: [
        {
          type: 'text',
          value: '<p>Setelah menyeleksi elemen, kamu bisa <strong>memanipulasi</strong> DOM — mengubah konten, menambah elemen baru, menghapus elemen, atau mengubah style dan class.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 1. Mengubah konten\nelemen.textContent = \'Teks baru\';       // teks biasa\nelemen.innerHTML = \'<strong>HTML</strong> baru\';  // dengan HTML\n\n// 2. Mengubah style\nelemen.style.color = \'red\';\nelemen.style.backgroundColor = \'#f0f0f0\';\n\n// 3. Mengubah class\nelemen.classList.add(\'aktif\');\nelemen.classList.remove(\'aktif\');\nelemen.classList.toggle(\'aktif\');  // tambah jika belum ada, hapus jika sudah\n\n// 4. Membuat elemen baru\nlet elBaru = document.createElement(\'p\');\nelBaru.textContent = \'Paragraf baru!\';\ndocument.body.appendChild(elBaru);\n\n// 5. Menghapus elemen\nelemen.remove();'
        },
        {
          type: 'text',
          value: '<h3>classList vs className</h3><p>Gunakan <code>classList</code> karena metodenya lebih aman:</p><ul><li><code>classList.add()</code> — menambah class tanpa menghapus class lain</li><li><code>classList.remove()</code> — menghapus class tertentu saja</li><li><code>classList.toggle()</code> — menambah/menghapus class secara bergantian</li><li><code>classList.contains()</code> — mengecek apakah class ada</li></ul>'
        },
        {
          type: 'tryit',
          instruction: 'Coba klik tombol untuk menambahkan item baru ke daftar. Klik item untuk menghapusnya!',
          starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  .item {\n    padding: 8px 16px;\n    margin: 4px 0;\n    background-color: #dfe6e9;\n    border-radius: 6px;\n    cursor: pointer;\n  }\n  .item:hover {\n    background-color: #fab1a0;\n    text-decoration: line-through;\n  }\n</style>\n</head>\n<body>\n  <h2>Daftar To-Do</h2>\n  <input type="text" id="inputTodo" placeholder="Tulis tugas baru...">\n  <button id="tombolTambah">Tambah</button>\n  <div id="daftar">\n    <div class="item">Belajar JavaScript</div>\n    <div class="item">Membaca dokumentasi</div>\n  </div>\n\n  <script>\n    let daftar = document.getElementById(\'daftar\');\n\n    // Tambah item baru\n    document.getElementById(\'tombolTambah\').addEventListener(\'click\', function() {\n      let input = document.getElementById(\'inputTodo\');\n      let teks = input.value.trim();\n      if (teks === \'\') return;\n\n      let itemBaru = document.createElement(\'div\');\n      itemBaru.className = \'item\';\n      itemBaru.textContent = teks;\n\n      // Klik untuk hapus\n      itemBaru.addEventListener(\'click\', function() {\n        this.remove();\n      });\n\n      daftar.appendChild(itemBaru);\n      input.value = \'\';\n    });\n\n    // Event hapus untuk item yang sudah ada\n    document.querySelectorAll(\'.item\').forEach(function(item) {\n      item.addEventListener(\'click\', function() {\n        this.remove();\n      });\n    });\n  </script>\n</body>\n</html>'
        },
        {
          type: 'quiz',
          question: 'Metode apa yang digunakan untuk menambahkan elemen baru ke dalam DOM?',
          options: [
            'document.createElement() + parent.appendChild()',
            'document.addElement()',
            'element.insertHTML()',
            'document.write()'
          ],
          correct: 0
        }
      ]
    },
    {
      id: 'latihan-interaktif',
      title: 'Latihan Interaktif',
      content: [
        {
          type: 'text',
          value: '<p>Saatnya menggabungkan semua yang sudah kamu pelajari! Di latihan ini, kita akan membuat sebuah aplikasi <strong>counter</strong> sederhana yang menggunakan seleksi elemen, event handling, dan manipulasi DOM sekaligus.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Pola umum aplikasi JavaScript interaktif:\n// 1. Simpan state (data) di variabel\n// 2. Seleksi elemen yang dibutuhkan\n// 3. Buat fungsi untuk mengubah state dan update tampilan\n// 4. Pasang event listener\n\nlet count = 0;  // state\n\nlet display = document.getElementById(\'angka\');  // seleksi\n\nfunction updateTampilan() {  // update UI\n  display.textContent = count;\n}\n\ndocument.getElementById(\'tambah\').addEventListener(\'click\', () => {\n  count++;          // ubah state\n  updateTampilan(); // update tampilan\n});'
        },
        {
          type: 'tryit',
          instruction: 'Ini adalah aplikasi counter lengkap. Coba tambahkan fitur baru, misalnya tombol yang mengalikan counter dengan 2, atau menampilkan pesan jika counter mencapai angka tertentu!',
          starterCode: '<!DOCTYPE html>\n<html>\n<head>\n<style>\n  body { font-family: Arial, sans-serif; text-align: center; padding: 40px; }\n  #angka {\n    font-size: 72px;\n    font-weight: bold;\n    color: #2c3e50;\n    margin: 20px 0;\n  }\n  .tombol {\n    font-size: 18px;\n    padding: 12px 24px;\n    margin: 4px;\n    border: none;\n    border-radius: 8px;\n    cursor: pointer;\n    color: white;\n  }\n  .tambah { background-color: #2ecc71; }\n  .kurang { background-color: #e74c3c; }\n  .reset { background-color: #95a5a6; }\n  #pesan { margin-top: 16px; font-size: 18px; color: #7f8c8d; }\n</style>\n</head>\n<body>\n  <h2>Aplikasi Counter</h2>\n  <div id="angka">0</div>\n  <button class="tombol kurang" id="btnKurang">- Kurang</button>\n  <button class="tombol reset" id="btnReset">Reset</button>\n  <button class="tombol tambah" id="btnTambah">+ Tambah</button>\n  <p id="pesan"></p>\n\n  <script>\n    let count = 0;\n    let display = document.getElementById(\'angka\');\n    let pesan = document.getElementById(\'pesan\');\n\n    function updateTampilan() {\n      display.textContent = count;\n      if (count > 0) {\n        display.style.color = \'#2ecc71\';\n      } else if (count < 0) {\n        display.style.color = \'#e74c3c\';\n      } else {\n        display.style.color = \'#2c3e50\';\n      }\n\n      if (count === 10) {\n        pesan.textContent = \'Kamu sudah mencapai 10! Hebat!\';\n      } else if (count === -10) {\n        pesan.textContent = \'Minus 10? Ayo naik lagi!\';\n      } else {\n        pesan.textContent = \'\';\n      }\n    }\n\n    document.getElementById(\'btnTambah\').addEventListener(\'click\', function() {\n      count++;\n      updateTampilan();\n    });\n\n    document.getElementById(\'btnKurang\').addEventListener(\'click\', function() {\n      count--;\n      updateTampilan();\n    });\n\n    document.getElementById(\'btnReset\').addEventListener(\'click\', function() {\n      count = 0;\n      updateTampilan();\n    });\n  </script>\n</body>\n</html>'
        },
        {
          type: 'text',
          value: '<p>Pola <strong>state → update tampilan → event listener</strong> yang kamu lihat di atas adalah fondasi dari semua aplikasi web interaktif, termasuk yang dibangun dengan framework seperti React, Vue, atau Angular.</p>'
        },
        {
          type: 'info',
          value: 'Selamat! Kamu sudah menyelesaikan bab JavaScript & DOM. Dengan kemampuan ini, kamu sudah bisa membuat website yang benar-benar interaktif. Terus berlatih dan bereksperimen!'
        },
        {
          type: 'quiz',
          question: 'Dalam pola aplikasi interaktif, apa urutan langkah yang benar?',
          options: [
            'Event → HTML → CSS → JavaScript',
            'Seleksi elemen → Ubah state → Update tampilan → Pasang event',
            'Simpan state → Seleksi elemen → Buat fungsi update → Pasang event listener',
            'Pasang event → Buat elemen → Tambahkan style'
          ],
          correct: 2
        }
      ]
    }
  ]
};
