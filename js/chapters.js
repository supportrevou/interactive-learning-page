/* ========================================
   Chapter Registry — metadata semua chapter
   ======================================== */
window.CHAPTER_LIST = [
  {
    id: '01-pengenalan-html',
    number: 1,
    title: 'Pengenalan HTML',
    description: 'Pelajari dasar-dasar HTML, struktur halaman web, tag, elemen, dan atribut.',
    icon: 'html',
    iconEmoji: '🌐',
    lessonCount: 5
  },
  {
    id: '02-html-lanjutan',
    number: 2,
    title: 'HTML Lanjutan',
    description: 'Form, tabel, semantic HTML, media, dan aksesibilitas dasar.',
    icon: 'html',
    iconEmoji: '📝',
    lessonCount: 5
  },
  {
    id: '03-dasar-css',
    number: 3,
    title: 'Dasar-Dasar CSS',
    description: 'Selector, properti, warna, tipografi, dan box model.',
    icon: 'css',
    iconEmoji: '🎨',
    lessonCount: 5
  },
  {
    id: '04-css-layout',
    number: 4,
    title: 'CSS Layout',
    description: 'Display, position, Flexbox, dan CSS Grid untuk mengatur tata letak.',
    icon: 'css',
    iconEmoji: '📐',
    lessonCount: 5
  },
  {
    id: '05-css-lanjutan',
    number: 5,
    title: 'CSS Lanjutan',
    description: 'Animasi, transition, pseudo-class, variabel CSS, dan responsive design.',
    icon: 'css',
    iconEmoji: '✨',
    lessonCount: 4
  },
  {
    id: '06-dasar-javascript',
    number: 6,
    title: 'Dasar JavaScript',
    description: 'Variabel, tipe data, operator, kondisi, perulangan, dan fungsi.',
    icon: 'js',
    iconEmoji: '⚡',
    lessonCount: 6
  },
  {
    id: '07-javascript-dom',
    number: 7,
    title: 'JavaScript & DOM',
    description: 'Seleksi elemen, event handling, dan manipulasi DOM.',
    icon: 'js',
    iconEmoji: '🖱️',
    lessonCount: 5
  },
  {
    id: '08-javascript-lanjutan',
    number: 8,
    title: 'JavaScript Lanjutan',
    description: 'Array, objek, ES6+, async/await, fetch, dan local storage.',
    icon: 'js',
    iconEmoji: '🚀',
    lessonCount: 5
  },
  {
    id: '09-project-web',
    number: 9,
    title: 'Proyek: Website Lengkap',
    description: 'Bangun website lengkap dari perencanaan hingga implementasi.',
    icon: 'project',
    iconEmoji: '🏗️',
    lessonCount: 4
  },
  {
    id: '10-pengenalan-backend',
    number: 10,
    title: 'Pengenalan Backend',
    description: 'Client vs server, HTTP, API, Node.js, dan langkah selanjutnya.',
    icon: 'backend',
    iconEmoji: '🖥️',
    lessonCount: 4
  }
];

// Container for loaded chapter data
window.CHAPTERS = {};
