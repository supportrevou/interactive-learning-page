window.CHAPTERS['09-project-web'] = {
  id: '09-project-web',
  number: 9,
  title: 'Proyek: Website Lengkap',
  description: 'Praktikkan semua yang telah kamu pelajari dengan membangun website portfolio pribadi yang lengkap dari nol.',
  lessons: [
    {
      id: 'perencanaan-proyek',
      title: 'Perencanaan Proyek',
      content: [
        {
          type: 'text',
          value: '<p>Sebelum menulis kode, langkah pertama yang paling penting adalah <strong>merencanakan</strong> proyek. Seorang developer profesional selalu memulai dengan perencanaan — apa yang akan dibuat, untuk siapa, dan bagaimana strukturnya.</p><p>Dalam chapter ini, kita akan membangun sebuah <strong>website portfolio pribadi</strong> yang terdiri dari beberapa bagian: header, hero section, about, skills, projects, dan footer.</p>'
        },
        {
          type: 'text',
          value: '<h3>Struktur Halaman Portfolio</h3><p>Website portfolio kita akan memiliki bagian-bagian berikut:</p><ul><li><strong>Header/Navbar</strong> — Logo dan menu navigasi</li><li><strong>Hero Section</strong> — Perkenalan singkat dengan foto</li><li><strong>About</strong> — Tentang diri kamu</li><li><strong>Skills</strong> — Keahlian yang dimiliki</li><li><strong>Projects</strong> — Karya/proyek yang pernah dibuat</li><li><strong>Contact</strong> — Formulir kontak atau informasi kontak</li><li><strong>Footer</strong> — Copyright dan link media sosial</li></ul>'
        },
        {
          type: 'info',
          value: 'Perencanaan yang baik menghemat waktu pengerjaan. Banyak developer pemula langsung menulis kode tanpa rencana — akibatnya mereka sering mengulang pekerjaan. Luangkan 10-15 menit untuk merencanakan sebelum coding!'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!-- Wireframe sederhana dalam bentuk komentar HTML -->\n<!--\n  ┌──────────────────────────────┐\n  │  HEADER: Logo  |  Nav Menu   │\n  ├──────────────────────────────┤\n  │  HERO: Nama, Tagline, CTA   │\n  ├──────────────────────────────┤\n  │  ABOUT: Foto + Deskripsi     │\n  ├──────────────────────────────┤\n  │  SKILLS: Daftar Keahlian     │\n  ├──────────────────────────────┤\n  │  PROJECTS: Kartu Proyek      │\n  ├──────────────────────────────┤\n  │  CONTACT: Form / Info        │\n  ├──────────────────────────────┤\n  │  FOOTER: Copyright + Sosmed  │\n  └──────────────────────────────┘\n-->'
        },
        {
          type: 'tryit',
          instruction: 'Buat daftar perencanaan proyek sederhana untuk portfolio kamu sendiri.',
          starterCode: 'document.write(`\n<div style=\"font-family:sans-serif; max-width:500px;\">\n  <h2 style=\"color:#2563eb;\">Rencana Portfolio Saya</h2>\n  \n  <h3>1. Informasi Pribadi</h3>\n  <ul>\n    <li>Nama: [Nama Kamu]</li>\n    <li>Tagline: Junior Web Developer</li>\n  </ul>\n  \n  <h3>2. Bagian yang Akan Dibuat</h3>\n  <ol>\n    <li>✅ Header dengan navigasi</li>\n    <li>✅ Hero section</li>\n    <li>✅ Tentang saya</li>\n    <li>✅ Keahlian (HTML, CSS, JS)</li>\n    <li>✅ Proyek</li>\n    <li>✅ Footer</li>\n  </ol>\n  \n  <h3>3. Warna Tema</h3>\n  <div style=\"display:flex; gap:10px;\">\n    <div style=\"width:50px; height:50px; background:#2563eb; border-radius:5px;\"></div>\n    <div style=\"width:50px; height:50px; background:#1e293b; border-radius:5px;\"></div>\n    <div style=\"width:50px; height:50px; background:#f8fafc; border-radius:5px; border:1px solid #ccc;\"></div>\n  </div>\n</div>\n`);'
        },
        {
          type: 'quiz',
          question: 'Mengapa perencanaan penting sebelum memulai coding?',
          options: [
            'Karena diwajibkan oleh browser',
            'Agar kode berjalan lebih cepat',
            'Untuk menghemat waktu dan menghindari pengulangan kerja',
            'Karena HTML tidak bisa ditulis tanpa rencana'
          ],
          correct: 2
        }
      ]
    },
    {
      id: 'membangun-struktur-html',
      title: 'Membangun Struktur HTML',
      content: [
        {
          type: 'text',
          value: '<p>Sekarang saatnya mulai coding! Kita akan membangun struktur HTML lengkap untuk website portfolio. HTML adalah pondasi — kita fokus pada <strong>konten dan struktur</strong> terlebih dahulu, baru kemudian styling.</p>'
        },
        {
          type: 'code',
          language: 'html',
          value: '<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Portfolio - Nama Kamu</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n\n  <!-- Header -->\n  <header>\n    <nav>\n      <div class=\"logo\">Portfolio</div>\n      <ul class=\"nav-links\">\n        <li><a href=\"#home\">Home</a></li>\n        <li><a href=\"#about\">About</a></li>\n        <li><a href=\"#skills\">Skills</a></li>\n        <li><a href=\"#projects\">Projects</a></li>\n        <li><a href=\"#contact\">Contact</a></li>\n      </ul>\n    </nav>\n  </header>\n\n  <!-- Hero Section -->\n  <section id=\"home\" class=\"hero\">\n    <h1>Halo, saya <span class=\"highlight\">Nama Kamu</span></h1>\n    <p>Junior Web Developer yang antusias belajar teknologi web.</p>\n    <a href=\"#projects\" class=\"btn\">Lihat Karya Saya</a>\n  </section>\n\n  <!-- About Section -->\n  <section id=\"about\" class=\"about\">\n    <h2>Tentang Saya</h2>\n    <div class=\"about-content\">\n      <img src=\"foto.jpg\" alt=\"Foto profil\" class=\"profile-img\">\n      <p>Saya adalah seorang pelajar yang sedang mendalami dunia web development. Saya suka membangun website yang menarik dan fungsional.</p>\n    </div>\n  </section>\n\n  <!-- Skills Section -->\n  <section id=\"skills\" class=\"skills\">\n    <h2>Keahlian</h2>\n    <div class=\"skills-grid\">\n      <div class=\"skill-card\">HTML</div>\n      <div class=\"skill-card\">CSS</div>\n      <div class=\"skill-card\">JavaScript</div>\n      <div class=\"skill-card\">Git</div>\n    </div>\n  </section>\n\n  <!-- Projects Section -->\n  <section id=\"projects\" class=\"projects\">\n    <h2>Proyek Saya</h2>\n    <div class=\"projects-grid\">\n      <div class=\"project-card\">\n        <h3>Website Portfolio</h3>\n        <p>Website portfolio pribadi yang responsif.</p>\n        <a href=\"#\">Lihat Demo</a>\n      </div>\n      <div class=\"project-card\">\n        <h3>To-Do App</h3>\n        <p>Aplikasi to-do list dengan JavaScript.</p>\n        <a href=\"#\">Lihat Demo</a>\n      </div>\n    </div>\n  </section>\n\n  <!-- Contact Section -->\n  <section id=\"contact\" class=\"contact\">\n    <h2>Hubungi Saya</h2>\n    <form class=\"contact-form\">\n      <input type=\"text\" placeholder=\"Nama\" required>\n      <input type=\"email\" placeholder=\"Email\" required>\n      <textarea placeholder=\"Pesan\" rows=\"5\" required></textarea>\n      <button type=\"submit\" class=\"btn\">Kirim Pesan</button>\n    </form>\n  </section>\n\n  <!-- Footer -->\n  <footer>\n    <p>&copy; 2026 Nama Kamu. All rights reserved.</p>\n  </footer>\n\n  <script src=\"script.js\"></script>\n</body>\n</html>'
        },
        {
          type: 'text',
          value: '<h3>Penjelasan Struktur</h3><ul><li>Kita menggunakan <strong>semantic HTML</strong> — tag seperti <code>&lt;header&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;nav&gt;</code>, dan <code>&lt;footer&gt;</code> yang punya makna.</li><li>Setiap section memiliki <strong>id</strong> yang sesuai dengan link navigasi untuk smooth scrolling.</li><li>Class-class seperti <code>hero</code>, <code>skills-grid</code>, dan <code>project-card</code> akan digunakan untuk styling di langkah berikutnya.</li></ul>'
        },
        {
          type: 'tryit',
          instruction: 'Coba buat bagian hero section dan about section untuk portfolio kamu sendiri.',
          starterCode: 'document.write(`\n  <section style=\"text-align:center; padding:40px 20px; background:linear-gradient(135deg, #1e293b, #334155); color:white; border-radius:10px; margin-bottom:20px;\">\n    <h1 style=\"font-size:2em;\">Halo, saya <span style=\"color:#60a5fa;\">Web Developer</span></h1>\n    <p style=\"font-size:1.1em; margin:15px 0;\">Membangun website yang indah dan fungsional.</p>\n    <a href=\"#\" style=\"display:inline-block; padding:10px 25px; background:#2563eb; color:white; text-decoration:none; border-radius:5px; margin-top:10px;\">Lihat Karya Saya</a>\n  </section>\n\n  <section style=\"padding:30px 20px; font-family:sans-serif;\">\n    <h2 style=\"color:#1e293b;\">Tentang Saya</h2>\n    <p>Saya adalah seorang pemula yang antusias belajar web development. Saat ini saya sedang mendalami HTML, CSS, dan JavaScript.</p>\n  </section>\n`);'
        },
        {
          type: 'info',
          value: 'Gunakan <strong>semantic HTML</strong> sebanyak mungkin. Selain lebih mudah dibaca, semantic HTML juga membantu SEO (Search Engine Optimization) dan aksesibilitas bagi pengguna dengan kebutuhan khusus.'
        },
        {
          type: 'quiz',
          question: 'Tag HTML mana yang paling tepat untuk membungkus menu navigasi?',
          options: [
            '<div>',
            '<nav>',
            '<menu>',
            '<links>'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'styling-dengan-css',
      title: 'Styling dengan CSS',
      content: [
        {
          type: 'text',
          value: '<p>Setelah struktur HTML selesai, saatnya memberikan <strong>tampilan visual</strong> dengan CSS. Kita akan membuat website portfolio terlihat modern dan profesional menggunakan teknik CSS yang sudah dipelajari: Flexbox, Grid, variabel CSS, dan responsive design.</p>'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Reset & Variabel */\n* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}\n\n:root {\n  --primary: #2563eb;\n  --dark: #1e293b;\n  --light: #f8fafc;\n  --text: #334155;\n  --radius: 8px;\n}\n\nbody {\n  font-family: \"Segoe UI\", sans-serif;\n  color: var(--text);\n  line-height: 1.6;\n}\n\n/* Navbar */\nnav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 1rem 5%;\n  background: var(--dark);\n  position: sticky;\n  top: 0;\n  z-index: 100;\n}\n\n.logo {\n  color: white;\n  font-size: 1.5rem;\n  font-weight: bold;\n}\n\n.nav-links {\n  list-style: none;\n  display: flex;\n  gap: 1.5rem;\n}\n\n.nav-links a {\n  color: #94a3b8;\n  text-decoration: none;\n  transition: color 0.3s;\n}\n\n.nav-links a:hover {\n  color: white;\n}'
        },
        {
          type: 'code',
          language: 'css',
          value: '/* Hero Section */\n.hero {\n  min-height: 80vh;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  text-align: center;\n  background: linear-gradient(135deg, var(--dark), #0f172a);\n  color: white;\n  padding: 2rem;\n}\n\n.hero h1 {\n  font-size: 2.5rem;\n  margin-bottom: 1rem;\n}\n\n.highlight {\n  color: var(--primary);\n}\n\n.btn {\n  display: inline-block;\n  padding: 12px 30px;\n  background: var(--primary);\n  color: white;\n  text-decoration: none;\n  border-radius: var(--radius);\n  border: none;\n  cursor: pointer;\n  font-size: 1rem;\n  transition: background 0.3s;\n}\n\n.btn:hover {\n  background: #1d4ed8;\n}\n\n/* Skills Grid */\n.skills-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 1rem;\n  margin-top: 1.5rem;\n}\n\n.skill-card {\n  padding: 1.5rem;\n  background: var(--light);\n  border-radius: var(--radius);\n  text-align: center;\n  font-weight: bold;\n  border: 2px solid #e2e8f0;\n  transition: transform 0.3s, border-color 0.3s;\n}\n\n.skill-card:hover {\n  transform: translateY(-5px);\n  border-color: var(--primary);\n}\n\n/* Responsive */\n@media (max-width: 768px) {\n  .hero h1 { font-size: 1.8rem; }\n  .nav-links { display: none; }\n  .skills-grid { grid-template-columns: repeat(2, 1fr); }\n}'
        },
        {
          type: 'text',
          value: '<h3>Tips Styling Portfolio</h3><ul><li>Gunakan <strong>variabel CSS</strong> untuk warna agar mudah diubah nanti</li><li>Tambahkan <strong>transition</strong> pada hover effects agar terasa smooth</li><li>Gunakan <strong>Flexbox</strong> untuk layout satu dimensi (navbar, hero)</li><li>Gunakan <strong>CSS Grid</strong> untuk layout dua dimensi (skills, projects)</li><li>Selalu buat <strong>responsive</strong> dengan media queries</li></ul>'
        },
        {
          type: 'tryit',
          instruction: 'Buat skill cards yang menarik menggunakan CSS Grid dan hover effect.',
          starterCode: 'document.write(`\n<style>\n  .demo-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 12px;\n    max-width: 400px;\n    font-family: sans-serif;\n  }\n  .demo-card {\n    padding: 20px;\n    text-align: center;\n    border-radius: 8px;\n    font-weight: bold;\n    color: white;\n    cursor: pointer;\n    transition: transform 0.3s;\n  }\n  .demo-card:hover {\n    transform: scale(1.05);\n  }\n</style>\n\n<h3>Keahlian Saya</h3>\n<div class=\"demo-grid\">\n  <div class=\"demo-card\" style=\"background:#e34f26;\">HTML</div>\n  <div class=\"demo-card\" style=\"background:#1572b6;\">CSS</div>\n  <div class=\"demo-card\" style=\"background:#f7df1e; color:#333;\">JavaScript</div>\n  <div class=\"demo-card\" style=\"background:#333;\">Git</div>\n  <div class=\"demo-card\" style=\"background:#61dafb; color:#333;\">React</div>\n  <div class=\"demo-card\" style=\"background:#68a063;\">Node.js</div>\n</div>\n`);'
        },
        {
          type: 'quiz',
          question: 'Property CSS mana yang digunakan untuk membuat navbar tetap terlihat saat halaman di-scroll?',
          options: [
            'display: fixed',
            'position: sticky',
            'overflow: visible',
            'float: top'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'interaktivitas-javascript',
      title: 'Menambahkan Interaktivitas dengan JS',
      content: [
        {
          type: 'text',
          value: '<p>Langkah terakhir adalah menambahkan <strong>interaktivitas</strong> dengan JavaScript. Kita akan menambahkan beberapa fitur interaktif yang umum pada website portfolio: mobile menu toggle, smooth scrolling, animasi scroll, dan form handling.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 1. Mobile Menu Toggle\nconst menuBtn = document.querySelector(\".menu-btn\");\nconst navLinks = document.querySelector(\".nav-links\");\n\nif (menuBtn) {\n  menuBtn.addEventListener(\"click\", () => {\n    navLinks.classList.toggle(\"active\");\n  });\n}\n\n// 2. Smooth Scroll untuk link navigasi\ndocument.querySelectorAll(\'a[href^=\"#\"]\').forEach(link => {\n  link.addEventListener(\"click\", (e) => {\n    e.preventDefault();\n    const target = document.querySelector(link.getAttribute(\"href\"));\n    if (target) {\n      target.scrollIntoView({ behavior: \"smooth\" });\n    }\n  });\n});'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// 3. Animasi muncul saat scroll (Scroll Reveal)\nconst observer = new IntersectionObserver((entries) => {\n  entries.forEach(entry => {\n    if (entry.isIntersecting) {\n      entry.target.classList.add(\"visible\");\n    }\n  });\n}, { threshold: 0.1 });\n\ndocument.querySelectorAll(\"section\").forEach(section => {\n  section.classList.add(\"fade-in\");\n  observer.observe(section);\n});\n\n// 4. Form handling\nconst form = document.querySelector(\".contact-form\");\nif (form) {\n  form.addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n    const formData = new FormData(form);\n    const data = Object.fromEntries(formData);\n    console.log(\"Form data:\", data);\n    alert(\"Terima kasih! Pesan kamu sudah terkirim.\");\n    form.reset();\n  });\n}\n\n// 5. Typing effect untuk hero section\nconst roles = [\"Web Developer\", \"UI Designer\", \"Tech Enthusiast\"];\nlet roleIndex = 0;\nlet charIndex = 0;\nconst typingEl = document.querySelector(\".typing-text\");\n\nfunction typeEffect() {\n  if (!typingEl) return;\n  if (charIndex < roles[roleIndex].length) {\n    typingEl.textContent += roles[roleIndex][charIndex];\n    charIndex++;\n    setTimeout(typeEffect, 100);\n  } else {\n    setTimeout(() => {\n      typingEl.textContent = \"\";\n      charIndex = 0;\n      roleIndex = (roleIndex + 1) % roles.length;\n      typeEffect();\n    }, 2000);\n  }\n}\ntypeEffect();'
        },
        {
          type: 'tryit',
          instruction: 'Coba buat efek typing sederhana dan tombol interaktif untuk portfolio.',
          starterCode: 'document.write(`\n<div style=\"font-family:sans-serif; text-align:center; padding:30px;\">\n  <h1>Saya adalah <span id=\"typed\" style=\"color:#2563eb;\"></span><span id=\"cursor\" style=\"animation:blink 0.7s infinite;\">|</span></h1>\n  <br>\n  <button id=\"themeBtn\" style=\"padding:10px 20px; border:none; border-radius:5px; background:#1e293b; color:white; cursor:pointer; font-size:1rem;\">Ganti Tema</button>\n  <div id=\"box\" style=\"margin-top:20px; padding:20px; border-radius:10px; background:#f0f0f0; transition:all 0.3s;\">\n    <p>Klik tombol di atas untuk mengganti tema!</p>\n  </div>\n</div>\n<style>@keyframes blink { 50% { opacity: 0; } }</style>\n`);\n\n// Typing effect\nconst kata = [\"Web Developer\", \"Pelajar\", \"Kreator\"];\nlet i = 0, j = 0;\nfunction ketik() {\n  const el = document.getElementById(\"typed\");\n  if (j < kata[i].length) {\n    el.textContent += kata[i][j]; j++;\n    setTimeout(ketik, 120);\n  } else {\n    setTimeout(() => { el.textContent = \"\"; j = 0; i = (i+1) % kata.length; ketik(); }, 1500);\n  }\n}\nketik();\n\n// Toggle tema\nlet dark = false;\ndocument.getElementById(\"themeBtn\").addEventListener(\"click\", () => {\n  dark = !dark;\n  const box = document.getElementById(\"box\");\n  box.style.background = dark ? \"#1e293b\" : \"#f0f0f0\";\n  box.style.color = dark ? \"white\" : \"#333\";\n});'
        },
        {
          type: 'text',
          value: '<h3>Checklist Proyek Selesai</h3><p>Sebelum mempublikasikan portfolio kamu, pastikan hal-hal berikut:</p><ul><li>Semua link navigasi berfungsi dengan smooth scroll</li><li>Website terlihat baik di layar HP (responsive)</li><li>Gambar memiliki atribut <code>alt</code> untuk aksesibilitas</li><li>Form berfungsi dan memiliki validasi</li><li>Tidak ada error di console browser</li><li>Kecepatan loading cukup baik</li></ul>'
        },
        {
          type: 'warning',
          value: 'Sebelum deploy website ke internet, pastikan kamu menghapus semua <code>console.log()</code> yang tidak diperlukan dan mengganti placeholder text (seperti \"Nama Kamu\") dengan informasi asli.'
        },
        {
          type: 'quiz',
          question: 'API browser mana yang digunakan untuk mendeteksi apakah elemen terlihat di viewport saat scrolling?',
          options: [
            'ScrollDetector',
            'ViewportObserver',
            'IntersectionObserver',
            'ElementWatcher'
          ],
          correct: 2
        }
      ]
    }
  ]
};
