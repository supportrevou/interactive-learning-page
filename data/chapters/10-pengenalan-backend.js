window.CHAPTERS['10-pengenalan-backend'] = {
  id: '10-pengenalan-backend',
  number: 10,
  title: 'Pengenalan Backend',
  description: 'Pahami konsep dasar backend development — bagaimana server bekerja, apa itu API, dan langkah selanjutnya dalam perjalanan belajarmu.',
  lessons: [
    {
      id: 'client-vs-server',
      title: 'Client vs Server',
      content: [
        {
          type: 'text',
          value: '<p>Selama ini kita belajar membuat website yang berjalan di <strong>browser</strong> (sisi client). Tapi pernahkah kamu bertanya-tanya — dari mana datangnya data yang ditampilkan di Instagram, Twitter, atau tokopedia? Jawabannya adalah dari <strong>server</strong>.</p><p>Dalam arsitektur web, ada dua sisi utama:</p><ul><li><strong>Client (Frontend)</strong> — Bagian yang dilihat dan digunakan oleh pengguna. Dibangun dengan HTML, CSS, dan JavaScript yang berjalan di browser.</li><li><strong>Server (Backend)</strong> — Bagian yang bekerja di belakang layar. Menyimpan data, memproses logika bisnis, dan mengirimkan informasi ke client.</li></ul>'
        },
        {
          type: 'text',
          value: '<h3>Bagaimana Client dan Server Berkomunikasi?</h3><p>Bayangkan kamu memesan makanan di restoran:</p><ul><li><strong>Kamu (Client)</strong> — Memesan makanan dari menu</li><li><strong>Pelayan (HTTP)</strong> — Membawa pesanan ke dapur dan membawa makanan kembali</li><li><strong>Dapur (Server)</strong> — Memasak makanan sesuai pesanan</li><li><strong>Gudang bahan (Database)</strong> — Tempat penyimpanan bahan-bahan makanan</li></ul><p>Client mengirim <strong>request</strong> (permintaan) ke server, dan server mengirim kembali <strong>response</strong> (jawaban). Proses ini terjadi setiap kali kamu membuka halaman web, login, atau mengirim pesan.</p>'
        },
        {
          type: 'info',
          value: 'Setiap kali kamu mengetik URL di browser dan menekan Enter, browser mengirim <strong>HTTP Request</strong> ke server. Server kemudian memproses permintaan tersebut dan mengirim kembali file HTML, CSS, dan JavaScript yang membentuk halaman web.'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Contoh: Client mengirim request ke server\n// Ini adalah kode yang berjalan di BROWSER (client-side)\n\n// 1. User klik tombol \"Login\"\n// 2. Browser mengirim data ke server\nconst loginData = {\n  email: \"user@email.com\",\n  password: \"rahasia123\"\n};\n\nfetch(\"https://api.contoh.com/login\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify(loginData)\n})\n  .then(response => response.json())\n  .then(data => {\n    // 3. Server memproses dan mengirim response\n    console.log(data); // { success: true, token: \"abc123\" }\n  });'
        },
        {
          type: 'text',
          value: '<h3>Frontend vs Backend — Apa Bedanya?</h3><table style="width:100%; border-collapse:collapse; margin-top:10px;"><tr style="background:#f1f5f9;"><th style="padding:10px; border:1px solid #e2e8f0; text-align:left;">Aspek</th><th style="padding:10px; border:1px solid #e2e8f0; text-align:left;">Frontend (Client)</th><th style="padding:10px; border:1px solid #e2e8f0; text-align:left;">Backend (Server)</th></tr><tr><td style="padding:10px; border:1px solid #e2e8f0;">Bahasa</td><td style="padding:10px; border:1px solid #e2e8f0;">HTML, CSS, JavaScript</td><td style="padding:10px; border:1px solid #e2e8f0;">Node.js, Python, PHP, Go</td></tr><tr><td style="padding:10px; border:1px solid #e2e8f0;">Lokasi</td><td style="padding:10px; border:1px solid #e2e8f0;">Browser pengguna</td><td style="padding:10px; border:1px solid #e2e8f0;">Komputer server</td></tr><tr><td style="padding:10px; border:1px solid #e2e8f0;">Fokus</td><td style="padding:10px; border:1px solid #e2e8f0;">Tampilan & interaksi</td><td style="padding:10px; border:1px solid #e2e8f0;">Data & logika bisnis</td></tr><tr><td style="padding:10px; border:1px solid #e2e8f0;">Contoh</td><td style="padding:10px; border:1px solid #e2e8f0;">Tombol, form, animasi</td><td style="padding:10px; border:1px solid #e2e8f0;">Autentikasi, database, API</td></tr></table>'
        },
        {
          type: 'quiz',
          question: 'Apa peran utama server (backend) dalam arsitektur web?',
          options: [
            'Menampilkan halaman web di browser',
            'Menyimpan data, memproses logika, dan mengirim response ke client',
            'Membuat animasi dan efek visual',
            'Mengatur tampilan CSS halaman web'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'http-dan-api',
      title: 'HTTP dan API',
      content: [
        {
          type: 'text',
          value: '<p><strong>HTTP</strong> (HyperText Transfer Protocol) adalah protokol yang digunakan untuk komunikasi antara client dan server di internet. Setiap kali kamu membuka website, browser menggunakan HTTP untuk berkomunikasi dengan server.</p><p><strong>API</strong> (Application Programming Interface) adalah jembatan yang memungkinkan dua aplikasi berkomunikasi satu sama lain. REST API adalah jenis API yang paling umum digunakan di web.</p>'
        },
        {
          type: 'text',
          value: '<h3>HTTP Methods</h3><p>HTTP memiliki beberapa method (metode) yang masing-masing punya fungsi berbeda:</p><ul><li><strong>GET</strong> — Mengambil data (membaca). Contoh: melihat daftar produk</li><li><strong>POST</strong> — Mengirim data baru (membuat). Contoh: registrasi akun baru</li><li><strong>PUT/PATCH</strong> — Mengubah data yang sudah ada. Contoh: update profil</li><li><strong>DELETE</strong> — Menghapus data. Contoh: hapus postingan</li></ul><p>Keempat operasi ini sering disebut <strong>CRUD</strong> — Create, Read, Update, Delete.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Contoh penggunaan berbagai HTTP method\n\n// GET — Ambil data\nfetch(\"https://api.example.com/users\")\n  .then(res => res.json())\n  .then(data => console.log(data));\n\n// POST — Kirim data baru\nfetch(\"https://api.example.com/users\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ nama: \"Budi\", email: \"budi@mail.com\" })\n});\n\n// PUT — Update data\nfetch(\"https://api.example.com/users/1\", {\n  method: \"PUT\",\n  headers: { \"Content-Type\": \"application/json\" },\n  body: JSON.stringify({ nama: \"Budi Santoso\" })\n});\n\n// DELETE — Hapus data\nfetch(\"https://api.example.com/users/1\", {\n  method: \"DELETE\"\n});'
        },
        {
          type: 'text',
          value: '<h3>HTTP Status Code</h3><p>Setiap response dari server memiliki <strong>status code</strong> yang menunjukkan hasil dari request:</p><ul><li><strong>200</strong> — OK, request berhasil</li><li><strong>201</strong> — Created, data baru berhasil dibuat</li><li><strong>400</strong> — Bad Request, ada kesalahan dari client</li><li><strong>401</strong> — Unauthorized, perlu login/autentikasi</li><li><strong>404</strong> — Not Found, data/halaman tidak ditemukan</li><li><strong>500</strong> — Internal Server Error, ada masalah di server</li></ul>'
        },
        {
          type: 'info',
          value: 'Kamu bisa mencoba API secara langsung menggunakan tools seperti <strong>Postman</strong> atau langsung dari browser DevTools (tab Network). Banyak API publik gratis yang bisa digunakan untuk latihan, seperti <strong>JSONPlaceholder</strong>, <strong>PokeAPI</strong>, dan <strong>OpenWeatherMap</strong>.'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Contoh menggunakan API publik (PokeAPI)\nasync function ambilPokemon(nama) {\n  try {\n    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nama}`);\n\n    if (!res.ok) {\n      throw new Error(`Pokemon tidak ditemukan (${res.status})`);\n    }\n\n    const data = await res.json();\n    console.log(`Nama: ${data.name}`);\n    console.log(`Tipe: ${data.types.map(t => t.type.name).join(\", \")}`);\n    console.log(`Tinggi: ${data.height / 10} m`);\n    console.log(`Berat: ${data.weight / 10} kg`);\n  } catch (error) {\n    console.error(error.message);\n  }\n}\n\nambilPokemon(\"pikachu\");'
        },
        {
          type: 'quiz',
          question: 'HTTP method apa yang digunakan untuk mengirim data baru ke server?',
          options: [
            'GET',
            'POST',
            'DELETE',
            'FETCH'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'pengenalan-nodejs',
      title: 'Pengenalan Node.js',
      content: [
        {
          type: 'text',
          value: '<p><strong>Node.js</strong> adalah runtime environment yang memungkinkan JavaScript berjalan di luar browser — yaitu di sisi server. Sebelum Node.js, JavaScript hanya bisa berjalan di browser. Dengan Node.js, kamu bisa menggunakan JavaScript untuk membangun server, API, aplikasi command-line, dan banyak lagi.</p><p>Node.js dibuat oleh <strong>Ryan Dahl</strong> pada tahun 2009 dan menggunakan <strong>V8 engine</strong> yang sama dengan Google Chrome.</p>'
        },
        {
          type: 'text',
          value: '<h3>Mengapa Node.js Populer?</h3><ul><li><strong>Satu bahasa</strong> — Gunakan JavaScript untuk frontend DAN backend</li><li><strong>Cepat</strong> — Dibangun di atas V8 engine yang sangat cepat</li><li><strong>Non-blocking I/O</strong> — Bisa menangani banyak request secara bersamaan</li><li><strong>NPM</strong> — Ekosistem package terbesar di dunia (lebih dari 2 juta package)</li><li><strong>Komunitas besar</strong> — Banyak tutorial, dokumentasi, dan bantuan tersedia</li></ul>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Contoh server sederhana dengan Node.js\n// File: server.js (dijalankan dengan: node server.js)\n\nconst http = require(\"http\");\n\nconst server = http.createServer((req, res) => {\n  // Set header response\n  res.writeHead(200, { \"Content-Type\": \"application/json\" });\n\n  // Kirim response berdasarkan URL\n  if (req.url === \"/\") {\n    res.end(JSON.stringify({ pesan: \"Selamat datang di API saya!\" }));\n  } else if (req.url === \"/users\") {\n    const users = [\n      { id: 1, nama: \"Ani\" },\n      { id: 2, nama: \"Budi\" }\n    ];\n    res.end(JSON.stringify(users));\n  } else {\n    res.writeHead(404);\n    res.end(JSON.stringify({ error: \"Halaman tidak ditemukan\" }));\n  }\n});\n\nserver.listen(3000, () => {\n  console.log(\"Server berjalan di http://localhost:3000\");\n});'
        },
        {
          type: 'text',
          value: '<h3>Express.js — Framework Populer untuk Node.js</h3><p>Menulis server dengan modul <code>http</code> bawaan bisa sangat panjang. <strong>Express.js</strong> adalah framework yang membuat pembuatan server dan API jauh lebih mudah dan ringkas.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Server yang sama menggunakan Express.js\n// Install dulu: npm install express\n\nconst express = require(\"express\");\nconst app = express();\n\napp.use(express.json()); // Parsing JSON body\n\n// Routes\napp.get(\"/\", (req, res) => {\n  res.json({ pesan: \"Selamat datang di API saya!\" });\n});\n\napp.get(\"/users\", (req, res) => {\n  const users = [\n    { id: 1, nama: \"Ani\" },\n    { id: 2, nama: \"Budi\" }\n  ];\n  res.json(users);\n});\n\napp.post(\"/users\", (req, res) => {\n  const { nama, email } = req.body;\n  res.status(201).json({ pesan: `User ${nama} berhasil dibuat!` });\n});\n\napp.listen(3000, () => {\n  console.log(\"Server berjalan di http://localhost:3000\");\n});'
        },
        {
          type: 'warning',
          value: 'Kode Node.js dan Express.js di atas <strong>tidak bisa dijalankan di browser</strong>. Kamu perlu menginstall Node.js di komputermu terlebih dahulu. Download di <strong>nodejs.org</strong> dan jalankan file dengan perintah <code>node namafile.js</code> di terminal.'
        },
        {
          type: 'quiz',
          question: 'Apa keunggulan utama Node.js bagi web developer?',
          options: [
            'Membuat CSS lebih mudah',
            'Menggunakan JavaScript untuk frontend dan backend sekaligus',
            'Menggantikan HTML di browser',
            'Membuat browser berjalan lebih cepat'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'langkah-selanjutnya',
      title: 'Langkah Selanjutnya',
      content: [
        {
          type: 'text',
          value: '<p>Selamat! Kamu telah menyelesaikan seluruh materi dasar web development! Dari HTML, CSS, JavaScript, hingga pengenalan backend — kamu sekarang memiliki fondasi yang kuat untuk melanjutkan perjalanan belajar.</p><p>Dunia web development sangat luas dan terus berkembang. Berikut adalah peta jalan (<em>roadmap</em>) untuk langkah-langkah selanjutnya.</p>'
        },
        {
          type: 'text',
          value: '<h3>Frontend Development Path</h3><p>Jika kamu tertarik mendalami sisi frontend:</p><ul><li><strong>Framework JavaScript</strong> — Pelajari React, Vue.js, atau Svelte. React adalah yang paling populer saat ini.</li><li><strong>CSS Framework</strong> — Tailwind CSS atau Bootstrap untuk mempercepat styling</li><li><strong>TypeScript</strong> — JavaScript dengan type system, sangat dibutuhkan di industri</li><li><strong>State Management</strong> — Redux, Zustand, atau Pinia</li><li><strong>Testing</strong> — Jest, Vitest, Cypress untuk memastikan kode bekerja dengan benar</li></ul>'
        },
        {
          type: 'text',
          value: '<h3>Backend Development Path</h3><p>Jika kamu tertarik mendalami sisi backend:</p><ul><li><strong>Node.js + Express</strong> — Bangun REST API yang lengkap</li><li><strong>Database</strong> — PostgreSQL (SQL) dan MongoDB (NoSQL)</li><li><strong>Authentication</strong> — JWT, OAuth, session management</li><li><strong>ORM</strong> — Prisma atau Sequelize untuk bekerja dengan database</li><li><strong>Deployment</strong> — Vercel, Railway, atau DigitalOcean</li></ul>'
        },
        {
          type: 'text',
          value: '<h3>Fullstack Development Path</h3><p>Untuk menjadi developer yang menguasai kedua sisi:</p><ul><li><strong>Next.js</strong> — Framework React untuk fullstack development</li><li><strong>Nuxt.js</strong> — Framework Vue.js untuk fullstack development</li><li><strong>Version Control</strong> — Kuasai Git dan GitHub lebih dalam</li><li><strong>DevOps Dasar</strong> — Docker, CI/CD, cloud services</li></ul>'
        },
        {
          type: 'info',
          value: 'Tidak perlu mempelajari semuanya sekaligus! Pilih satu jalur (frontend atau backend), dalami, lalu perluas ke area lain. Konsistensi lebih penting daripada kecepatan.'
        },
        {
          type: 'text',
          value: '<h3>Sumber Belajar yang Direkomendasikan</h3><ul><li><strong>Dokumentasi Resmi</strong> — MDN Web Docs (developer.mozilla.org) adalah referensi terbaik untuk HTML, CSS, dan JavaScript</li><li><strong>FreeCodeCamp</strong> — Kursus gratis dan lengkap dengan sertifikat</li><li><strong>The Odin Project</strong> — Kurikulum fullstack yang terstruktur dan gratis</li><li><strong>JavaScript.info</strong> — Tutorial JavaScript yang sangat mendalam</li><li><strong>YouTube</strong> — Channel seperti Fireship, Web Dev Simplified, dan Traversy Media</li><li><strong>Praktik</strong> — Bangun proyek nyata! Tidak ada cara belajar yang lebih baik daripada membuat sesuatu</li></ul>'
        },
        {
          type: 'text',
          value: '<h3>Tips Terakhir</h3><ul><li><strong>Bangun proyek</strong> — Portfolio dengan proyek nyata jauh lebih berharga dari sertifikat. Mulai dari proyek kecil dan tingkatkan kompleksitasnya.</li><li><strong>Bergabung dengan komunitas</strong> — Ikuti komunitas developer di Discord, Telegram, atau forum lokal. Belajar bersama lebih menyenangkan!</li><li><strong>Jangan takut error</strong> — Error adalah bagian normal dari coding. Setiap developer profesional pun masih menghadapi error setiap hari.</li><li><strong>Konsisten</strong> — Lebih baik belajar 30 menit setiap hari daripada 5 jam sekali seminggu.</li><li><strong>Baca kode orang lain</strong> — Lihat proyek open source di GitHub untuk belajar dari developer berpengalaman.</li></ul>'
        },
        {
          type: 'quiz',
          question: 'Manakah framework JavaScript untuk frontend yang paling populer saat ini?',
          options: [
            'Express.js',
            'Django',
            'React',
            'Laravel'
          ],
          correct: 2
        }
      ]
    }
  ]
};
