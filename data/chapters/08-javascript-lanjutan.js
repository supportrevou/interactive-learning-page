window.CHAPTERS['08-javascript-lanjutan'] = {
  id: '08-javascript-lanjutan',
  number: 8,
  title: 'JavaScript Lanjutan',
  description: 'Pelajari konsep JavaScript yang lebih mendalam — array, objek, fitur ES6+, async/await, dan local storage.',
  lessons: [
    {
      id: 'array-dan-method',
      title: 'Array dan Method-nya',
      content: [
        {
          type: 'text',
          value: '<p><strong>Array</strong> adalah struktur data yang digunakan untuk menyimpan kumpulan nilai dalam satu variabel. Bayangkan array seperti sebuah daftar belanja — kamu bisa menyimpan banyak item di dalamnya.</p><p>Array sangat penting dalam pemrograman karena hampir semua aplikasi bekerja dengan kumpulan data, misalnya daftar produk, daftar pengguna, atau daftar pesan.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Membuat array\nconst buah = [\"Apel\", \"Mangga\", \"Jeruk\", \"Pisang\"];\nconsole.log(buah);        // [\"Apel\", \"Mangga\", \"Jeruk\", \"Pisang\"]\nconsole.log(buah[0]);     // \"Apel\" (index dimulai dari 0)\nconsole.log(buah.length); // 4\n\n// Menambah & menghapus elemen\nbuah.push(\"Anggur\");     // Tambah di akhir\nbuah.pop();              // Hapus dari akhir\nbuah.unshift(\"Semangka\"); // Tambah di awal\nbuah.shift();            // Hapus dari awal'
        },
        {
          type: 'text',
          value: '<h3>Method Array yang Sering Digunakan</h3><p>JavaScript menyediakan banyak method bawaan untuk memanipulasi array. Berikut adalah method-method yang paling sering digunakan:</p><ul><li><code>forEach()</code> — Menjalankan fungsi untuk setiap elemen</li><li><code>map()</code> — Membuat array baru dari hasil transformasi</li><li><code>filter()</code> — Menyaring elemen berdasarkan kondisi</li><li><code>find()</code> — Mencari satu elemen yang cocok</li><li><code>reduce()</code> — Menggabungkan semua elemen menjadi satu nilai</li></ul>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: 'const angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n\n// filter — ambil angka genap saja\nconst genap = angka.filter(n => n % 2 === 0);\nconsole.log(genap); // [2, 4, 6, 8, 10]\n\n// map — kalikan setiap angka dengan 2\nconst kaliDua = angka.map(n => n * 2);\nconsole.log(kaliDua); // [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]\n\n// reduce — jumlahkan semua angka\nconst total = angka.reduce((acc, n) => acc + n, 0);\nconsole.log(total); // 55\n\n// find — cari angka pertama yang lebih dari 5\nconst hasil = angka.find(n => n > 5);\nconsole.log(hasil); // 6'
        },
        {
          type: 'tryit',
          instruction: 'Buatlah array berisi 5 nama temanmu, lalu gunakan filter() untuk menampilkan hanya nama yang panjangnya lebih dari 4 huruf.',
          starterCode: 'const teman = [\"Andi\", \"Budi\", \"Cahya\", \"Dewi\", \"Eka\"];\n\n// Gunakan filter untuk nama yang lebih dari 4 huruf\nconst namaPanjang = teman.filter(nama => nama.length > 4);\n\ndocument.write(\"<h3>Nama dengan lebih dari 4 huruf:</h3>\");\nnamaPanjang.forEach(nama => {\n  document.write(\"<p>\" + nama + \" (\" + nama.length + \" huruf)</p>\");\n});'
        },
        {
          type: 'info',
          value: 'Method <code>map()</code>, <code>filter()</code>, dan <code>reduce()</code> tidak mengubah array asli — mereka membuat nilai baru. Ini disebut <strong>immutable operations</strong> dan sangat penting dalam pemrograman modern.'
        },
        {
          type: 'quiz',
          question: 'Method array mana yang digunakan untuk menyaring elemen berdasarkan kondisi tertentu?',
          options: [
            'map()',
            'filter()',
            'reduce()',
            'forEach()'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'objek',
      title: 'Objek (Object)',
      content: [
        {
          type: 'text',
          value: '<p><strong>Object</strong> adalah struktur data yang menyimpan data dalam bentuk pasangan <em>key-value</em> (kunci-nilai). Jika array seperti daftar bernomor, maka object seperti kamus — setiap data punya label/nama.</p><p>Object sangat berguna untuk merepresentasikan entitas dunia nyata, seperti data pengguna, produk, atau konfigurasi aplikasi.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Membuat object\nconst mahasiswa = {\n  nama: \"Budi Santoso\",\n  umur: 21,\n  jurusan: \"Teknik Informatika\",\n  ipk: 3.75,\n  aktif: true\n};\n\n// Mengakses properti\nconsole.log(mahasiswa.nama);      // \"Budi Santoso\"\nconsole.log(mahasiswa[\"jurusan\"]); // \"Teknik Informatika\"\n\n// Menambah properti baru\nmahasiswa.email = \"budi@email.com\";\n\n// Mengubah properti\nmahasiswa.ipk = 3.80;\n\n// Menghapus properti\ndelete mahasiswa.aktif;'
        },
        {
          type: 'text',
          value: '<h3>Object Method dan Iterasi</h3><p>Kamu bisa menambahkan fungsi (method) ke dalam object, dan juga melakukan iterasi pada properti-propertinya.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: 'const produk = {\n  nama: \"Laptop\",\n  harga: 12000000,\n  stok: 5,\n  info() {\n    return `${this.nama} - Rp ${this.harga.toLocaleString()}`;\n  }\n};\n\nconsole.log(produk.info()); // \"Laptop - Rp 12.000.000\"\n\n// Iterasi properti object\nconst keys = Object.keys(produk);     // [\"nama\", \"harga\", \"stok\", \"info\"]\nconst values = Object.values(produk); // nilainya\nconst entries = Object.entries(produk); // pasangan [key, value]\n\n// Array of objects — sangat umum digunakan!\nconst users = [\n  { nama: \"Ani\", umur: 25 },\n  { nama: \"Budi\", umur: 30 },\n  { nama: \"Citra\", umur: 22 }\n];\n\nconst dewasa = users.filter(u => u.umur >= 25);\nconsole.log(dewasa);'
        },
        {
          type: 'tryit',
          instruction: 'Buat object profil dirimu dengan minimal 4 properti (nama, umur, hobi, kota), lalu tampilkan semua informasinya di halaman.',
          starterCode: 'const profil = {\n  nama: \"Nama Kamu\",\n  umur: 20,\n  hobi: \"Coding\",\n  kota: \"Jakarta\"\n};\n\ndocument.write(\"<h2>Profil Saya</h2>\");\n\n// Tampilkan semua properti menggunakan Object.entries\nObject.entries(profil).forEach(([key, value]) => {\n  document.write(\"<p><strong>\" + key + \":</strong> \" + value + \"</p>\");\n});'
        },
        {
          type: 'warning',
          value: 'Hati-hati saat membandingkan object! Dua object dengan isi yang sama tetap dianggap <strong>berbeda</strong> karena mereka menunjuk ke lokasi memori yang berbeda. <code>{} === {}</code> menghasilkan <code>false</code>.'
        },
        {
          type: 'quiz',
          question: 'Bagaimana cara mengakses properti "nama" dari object `const user = { nama: "Andi" }`?',
          options: [
            'user->nama',
            'user.nama',
            'user::nama',
            'user(nama)'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'es6-fitur-modern',
      title: 'ES6+ Fitur Modern',
      content: [
        {
          type: 'text',
          value: '<p><strong>ES6</strong> (ECMAScript 2015) membawa banyak fitur baru yang membuat JavaScript lebih modern, ringkas, dan mudah dibaca. Fitur-fitur ini sekarang sudah didukung oleh semua browser modern dan wajib dipahami oleh setiap web developer.</p>'
        },
        {
          type: 'text',
          value: '<h3>1. Arrow Function</h3><p>Arrow function adalah cara menulis fungsi yang lebih singkat menggunakan tanda panah <code>=></code>.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Function biasa\nfunction sapa(nama) {\n  return \"Halo, \" + nama + \"!\";\n}\n\n// Arrow function\nconst sapa2 = (nama) => {\n  return \"Halo, \" + nama + \"!\";\n};\n\n// Arrow function singkat (satu baris, return otomatis)\nconst sapa3 = (nama) => \"Halo, \" + nama + \"!\";\n\n// Tanpa parameter\nconst sekarang = () => new Date().toLocaleString();\n\nconsole.log(sapa3(\"Budi\")); // \"Halo, Budi!\"\nconsole.log(sekarang());'
        },
        {
          type: 'text',
          value: '<h3>2. Destructuring</h3><p>Destructuring memungkinkan kamu mengekstrak nilai dari array atau object ke dalam variabel terpisah dengan sintaks yang ringkas.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Object destructuring\nconst user = { nama: \"Ani\", umur: 25, kota: \"Bandung\" };\nconst { nama, umur, kota } = user;\nconsole.log(nama); // \"Ani\"\nconsole.log(kota); // \"Bandung\"\n\n// Array destructuring\nconst warna = [\"merah\", \"hijau\", \"biru\"];\nconst [pertama, kedua, ketiga] = warna;\nconsole.log(pertama); // \"merah\"\n\n// Default value & rename\nconst { nama: fullName, email = \"tidak ada\" } = user;\nconsole.log(fullName); // \"Ani\"\nconsole.log(email);    // \"tidak ada\"'
        },
        {
          type: 'text',
          value: '<h3>3. Template Literal & Spread Operator</h3><p><strong>Template literal</strong> menggunakan backtick (<code>`</code>) untuk membuat string yang lebih fleksibel. <strong>Spread operator</strong> (<code>...</code>) digunakan untuk menyebarkan elemen array atau properti object.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Template literal\nconst nama = \"Budi\";\nconst umur = 21;\nconst pesan = `Halo, nama saya ${nama} dan saya berumur ${umur} tahun.`;\nconsole.log(pesan);\n\n// Multi-line string\nconst html = `\n  <div class=\"card\">\n    <h2>${nama}</h2>\n    <p>Umur: ${umur}</p>\n  </div>\n`;\n\n// Spread operator — array\nconst arr1 = [1, 2, 3];\nconst arr2 = [4, 5, 6];\nconst gabungan = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]\n\n// Spread operator — object\nconst defaults = { tema: \"light\", bahasa: \"id\" };\nconst settings = { ...defaults, tema: \"dark\" };\nconsole.log(settings); // { tema: \"dark\", bahasa: \"id\" }'
        },
        {
          type: 'tryit',
          instruction: 'Gunakan destructuring, arrow function, dan template literal untuk menampilkan kartu profil sederhana.',
          starterCode: 'const mahasiswa = {\n  nama: \"Siti Nurhaliza\",\n  jurusan: \"Desain Komunikasi Visual\",\n  semester: 5,\n  ipk: 3.85\n};\n\n// Destructuring\nconst { nama, jurusan, semester, ipk } = mahasiswa;\n\n// Arrow function dengan template literal\nconst buatKartu = (n, j, s, i) => `\n  <div style=\"border:2px solid #333; padding:20px; border-radius:10px; font-family:sans-serif; max-width:300px;\">\n    <h2 style=\"color:#2563eb;\">${n}</h2>\n    <p><strong>Jurusan:</strong> ${j}</p>\n    <p><strong>Semester:</strong> ${s}</p>\n    <p><strong>IPK:</strong> ${i}</p>\n  </div>\n`;\n\ndocument.write(buatKartu(nama, jurusan, semester, ipk));'
        },
        {
          type: 'quiz',
          question: 'Manakah sintaks template literal yang benar untuk menyisipkan variabel?',
          options: [
            '"Halo, " + nama + "!"',
            '`Halo, ${nama}!`',
            '\'Halo, #{nama}!\'',
            '`Halo, {nama}!`'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'async-await-fetch',
      title: 'Async/Await dan Fetch API',
      content: [
        {
          type: 'text',
          value: '<p>Dalam dunia web, banyak operasi yang membutuhkan waktu — seperti mengambil data dari server, membaca file, atau menunggu input pengguna. JavaScript menangani ini dengan <strong>asynchronous programming</strong>.</p><p><strong>Fetch API</strong> digunakan untuk mengambil data dari internet (API), dan <strong>async/await</strong> membuat kode asynchronous terlihat seperti kode biasa yang mudah dibaca.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Promise — cara dasar\nfetch(\"https://jsonplaceholder.typicode.com/users/1\")\n  .then(response => response.json())\n  .then(data => console.log(data.name))\n  .catch(error => console.error(\"Gagal:\", error));\n\n// Async/Await — cara modern dan lebih mudah dibaca\nasync function ambilUser() {\n  try {\n    const response = await fetch(\"https://jsonplaceholder.typicode.com/users/1\");\n    const data = await response.json();\n    console.log(data.name); // \"Leanne Graham\"\n  } catch (error) {\n    console.error(\"Gagal mengambil data:\", error);\n  }\n}\n\nambilUser();'
        },
        {
          type: 'info',
          value: '<strong>await</strong> hanya bisa digunakan di dalam fungsi yang ditandai dengan <strong>async</strong>. Kata kunci <code>await</code> akan \"menunggu\" sampai Promise selesai sebelum melanjutkan ke baris berikutnya.'
        },
        {
          type: 'text',
          value: '<h3>Contoh Praktis: Menampilkan Data dari API</h3><p>Berikut contoh lengkap mengambil dan menampilkan daftar pengguna dari API publik.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: 'async function tampilkanUsers() {\n  const container = document.getElementById(\"user-list\");\n  container.innerHTML = \"<p>Memuat data...</p>\";\n\n  try {\n    const response = await fetch(\"https://jsonplaceholder.typicode.com/users\");\n\n    if (!response.ok) {\n      throw new Error(`HTTP Error: ${response.status}`);\n    }\n\n    const users = await response.json();\n\n    container.innerHTML = users\n      .map(user => `\n        <div class=\"card\">\n          <h3>${user.name}</h3>\n          <p>Email: ${user.email}</p>\n          <p>Kota: ${user.address.city}</p>\n        </div>\n      `)\n      .join(\"\");\n  } catch (error) {\n    container.innerHTML = `<p style=\"color:red;\">Error: ${error.message}</p>`;\n  }\n}\n\ntampilkanUsers();'
        },
        {
          type: 'tryit',
          instruction: 'Coba ambil data dari API dan tampilkan di halaman. Kode ini menggunakan API publik JSONPlaceholder.',
          starterCode: 'document.write(\"<h3>Daftar Post:</h3>\");\ndocument.write(\"<div id=\'posts\'>Memuat...</div>\");\n\nasync function ambilPosts() {\n  try {\n    const response = await fetch(\"https://jsonplaceholder.typicode.com/posts?_limit=5\");\n    const posts = await response.json();\n\n    let html = \"\";\n    posts.forEach(post => {\n      html += `<div style=\"border:1px solid #ccc; padding:10px; margin:5px 0; border-radius:5px;\">\n        <h4>${post.title}</h4>\n        <p>${post.body}</p>\n      </div>`;\n    });\n\n    document.getElementById(\"posts\").innerHTML = html;\n  } catch (error) {\n    document.getElementById(\"posts\").innerHTML = \"Gagal memuat data.\";\n  }\n}\n\nambilPosts();'
        },
        {
          type: 'warning',
          value: 'Selalu gunakan <code>try...catch</code> saat bekerja dengan fetch! Koneksi internet bisa gagal, server bisa down, atau data bisa tidak sesuai format yang diharapkan.'
        },
        {
          type: 'quiz',
          question: 'Apa fungsi kata kunci "await" dalam JavaScript?',
          options: [
            'Menghentikan program selamanya',
            'Menunggu Promise selesai sebelum melanjutkan eksekusi',
            'Membuat fungsi berjalan lebih cepat',
            'Mendeklarasikan variabel baru'
          ],
          correct: 1
        }
      ]
    },
    {
      id: 'local-storage',
      title: 'Local Storage',
      content: [
        {
          type: 'text',
          value: '<p><strong>Local Storage</strong> adalah fitur browser yang memungkinkan kamu menyimpan data secara lokal di komputer pengguna. Data yang disimpan akan tetap ada meskipun browser ditutup dan dibuka kembali.</p><p>Local Storage sangat berguna untuk menyimpan preferensi pengguna, data form, tema gelap/terang, dan data sederhana lainnya tanpa perlu server.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Menyimpan data\nlocalStorage.setItem(\"nama\", \"Budi\");\nlocalStorage.setItem(\"tema\", \"dark\");\n\n// Mengambil data\nconst nama = localStorage.getItem(\"nama\");\nconsole.log(nama); // \"Budi\"\n\n// Menghapus satu item\nlocalStorage.removeItem(\"tema\");\n\n// Menghapus semua data\nlocalStorage.clear();\n\n// Mengecek apakah data ada\nif (localStorage.getItem(\"nama\")) {\n  console.log(\"Data ditemukan!\");\n} else {\n  console.log(\"Data tidak ada.\");\n}'
        },
        {
          type: 'text',
          value: '<h3>Menyimpan Object dan Array</h3><p>Local Storage hanya bisa menyimpan <strong>string</strong>. Untuk menyimpan object atau array, kamu perlu mengubahnya menjadi string JSON dengan <code>JSON.stringify()</code> dan mengembalikannya dengan <code>JSON.parse()</code>.</p>'
        },
        {
          type: 'code',
          language: 'javascript',
          value: '// Menyimpan array/object ke Local Storage\nconst todos = [\n  { id: 1, tugas: \"Belajar JavaScript\", selesai: true },\n  { id: 2, tugas: \"Buat proyek portfolio\", selesai: false },\n  { id: 3, tugas: \"Belajar React\", selesai: false }\n];\n\n// Simpan — ubah ke string JSON\nlocalStorage.setItem(\"todos\", JSON.stringify(todos));\n\n// Ambil — ubah kembali ke object/array\nconst dataTodos = JSON.parse(localStorage.getItem(\"todos\"));\nconsole.log(dataTodos);\nconsole.log(dataTodos[0].tugas); // \"Belajar JavaScript\"'
        },
        {
          type: 'tryit',
          instruction: 'Buat aplikasi catatan sederhana yang menyimpan dan menampilkan data menggunakan Local Storage.',
          starterCode: '// Simulasi Local Storage dengan object biasa\nconst storage = {};\n\n// Simpan beberapa catatan\nconst catatan = [\n  { judul: \"Belanja\", isi: \"Beli susu dan roti\" },\n  { judul: \"Tugas\", isi: \"Kerjakan PR matematika\" },\n  { judul: \"Ide\", isi: \"Buat aplikasi to-do list\" }\n];\n\nstorage.catatan = JSON.stringify(catatan);\n\n// Ambil dan tampilkan\nconst data = JSON.parse(storage.catatan);\n\ndocument.write(\"<h3>Catatan Saya</h3>\");\ndata.forEach((item, index) => {\n  document.write(`\n    <div style=\"background:#f0f0f0; padding:10px; margin:5px 0; border-radius:5px; border-left:4px solid #2563eb;\">\n      <strong>${index + 1}. ${item.judul}</strong>\n      <p>${item.isi}</p>\n    </div>\n  `);\n});'
        },
        {
          type: 'info',
          value: 'Local Storage memiliki batas penyimpanan sekitar <strong>5-10 MB</strong> per domain. Untuk data yang lebih besar, pertimbangkan menggunakan <strong>IndexedDB</strong>. Jangan simpan data sensitif seperti password di Local Storage!'
        },
        {
          type: 'quiz',
          question: 'Apa yang perlu dilakukan sebelum menyimpan object ke Local Storage?',
          options: [
            'Menggunakan localStorage.saveObject()',
            'Mengubahnya menjadi string dengan JSON.stringify()',
            'Menggunakan localStorage.setObject()',
            'Object bisa langsung disimpan tanpa konversi'
          ],
          correct: 1
        }
      ]
    }
  ]
};
