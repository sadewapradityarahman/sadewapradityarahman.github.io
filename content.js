/* ============================================================
   ISI WEBSITE. Hanya file ini yang perlu diubah untuk update.
   Desain dan animasi ada di index.html, tidak perlu disentuh.

   ATURAN
   1. Teks selalu dua bahasa: ["Inggris", "Indonesia"].
      Kalau sama di dua bahasa, cukup satu: "AutoCAD".
   2. Yang terbaru ditulis paling atas.
   3. Setiap baris diakhiri koma. Tanda petik jangan terhapus.
   4. Foto baru dimasukkan ke folder img, lalu tulis nama filenya.

   MENAMBAH PENGALAMAN: salin blok ini ke paling atas daftar "pengalaman"

    { tahun: "2027",
      waktu:  ["Mar 2027 – Present", "Mar 2027 – Sekarang"],
      posisi: "Nama Posisi",
      tempat: ["Company, City", "Perusahaan, Kota"] },

      Tambahkan  proyek: "fryer"  bila ingin ada tombol yang membuka
      pop-up proyek dengan id tersebut.

   MENAMBAH PROYEK: salin blok ini ke daftar "proyek"

    { id: "namaunik", tampilan: "latar",
      judul:   ["English title", "Judul Indonesia"],
      info:    ["Place, 2027", "Tempat, 2027"],
      ringkas: ["One sentence.", "Satu kalimat."],
      poin: [ ["Did this.", "Mengerjakan ini."],
              ["Did that.", "Mengerjakan itu."] ],
      foto: [ ["foto1.jpg", ["Caption", "Keterangan"]],
              ["foto2.jpg", ["Caption", "Keterangan"]] ] },

   PILIHAN "tampilan"
     "latar"  foto pertama jadi latar penuh, foto lain bergeser saat scroll
     "ubah"   foto berganti satu per satu saat scroll (cocok: desain ke hasil)
     "buka"   foto pertama membesar dan berubah menjadi foto kedua
     "tangki" khusus proyek tangki
   ============================================================ */
window.ISI = {

  email: "sadewapradityarahman@gmail.com",
  linkedin: "https://www.linkedin.com/in/sadewapradityarahman",
  diperbarui: ["Updated December 2026", "Diperbarui Desember 2026"],

  pembuka: {
    nama: "Sadewa Praditya Rahman",
    kalimat: ["Industrial engineering student. I design machines and help build them.",
              "Mahasiswa Teknik Industri. Merancang mesin, lalu ikut mewujudkannya."],
    sekarang: ["Now: Plan & DT Intern at PT RMK Energy Tbk, Jakarta",
               "Saat ini: Plan & DT Intern di PT RMK Energy Tbk, Jakarta"],
    foto: "hero.jpg",
    besar: [["From drawing", "Dari gambar"], ["to working machine", "menjadi mesin"]]
  },

  angka: [
    ["4", ["industry internships", "magang industri"]],
    ["2×", ["practicum assistant", "pengalaman menjadi asisten praktikum"]],
    ["1", ["international internship, in Thailand", "magang internasional, di Thailand"]]
  ],

  proyek: [
    { id: "fryer", tampilan: "ubah", gambarGaris: true,
      judul: ["Automatic frying machine", "Mesin penggoreng otomatis"],
      info: ["PKM BIMA, Mulawarman University. Aug – Dec 2026", "PKM BIMA, Universitas Mulawarman. Agu – Des 2026"],
      ringkas: ["Built for Amplang Deluga, a fish cracker producer in Samarinda.", "Dibuat untuk Amplang Deluga, produsen amplang di Samarinda."],
      poin: [
        ["Identified production needs and hygiene risks on site with the partner.", "Mengidentifikasi kebutuhan produksi dan risiko higiene bersama mitra di lokasi."],
        ["Modelled the machine in SolidWorks and Autodesk Inventor.", "Membuat model mesin di SolidWorks dan Autodesk Inventor."],
        ["Contributed to prototyping, fabrication and testing.", "Terlibat dalam pembuatan prototipe, fabrikasi, dan pengujian."],
        ["Delivered hygiene training to the partner.", "Memberikan sosialisasi higiene kepada mitra."]],
      foto: [
        ["sheet-fryer.webp", ["Drawing", "Gambar teknik"]],
        ["fryer-cad.jpg", ["3D model", "Model 3D"]],
        ["fryer-build.jpg", ["Fabrication", "Fabrikasi"]],
        ["fryer-test.jpg", ["Testing", "Pengujian"]]] },

    { id: "cylinder", tampilan: "latar",
      judul: ["Hydraulic cylinders, Thailand", "Silinder hidraulik, Thailand"],
      info: ["Akaliko Global, Pathum Thani. Jun – Jul 2026", "Akaliko Global, Pathum Thani. Jun – Jul 2026"],
      ringkas: ["One month of inspection, assembly and engineering drawing.", "Satu bulan inspeksi, perakitan, dan gambar teknik."],
      poin: [
        ["Supported inspection through defect identification and precision measurement.", "Mendukung inspeksi melalui identifikasi cacat dan pengukuran presisi."],
        ["Gained exposure to penetrant, magnetic particle and ultrasonic testing.", "Mengenal metode uji penetran, partikel magnetik, dan ultrasonik."],
        ["Assembled and disassembled cylinders, including seal installation.", "Merakit dan membongkar silinder, termasuk pemasangan seal."],
        ["Produced 3D models and drawings in Autodesk Inventor.", "Membuat model 3D dan gambar teknik di Autodesk Inventor."]],
      foto: [
        ["warehouse.jpg", ["Cylinders ready for delivery", "Silinder siap kirim"]],
        ["measure.jpg", ["Precision measurement", "Pengukuran presisi"]],
        ["cylinder.jpg", ["Cylinder before assembly", "Silinder sebelum dirakit"]],
        ["inventor.jpg", ["Modelling in Inventor", "Pemodelan di Inventor"]],
        ["rod.jpg", ["Piston and chrome rod", "Piston dan batang krom"]],
        ["team.jpg", ["With the Akaliko team", "Bersama tim Akaliko"]]] },

    { id: "tank", tampilan: "tangki",
      judul: ["2,000 KL storage tank", "Tangki penyimpanan 2.000 KL"],
      info: ["Sanga-Sanga, East Kalimantan. Dec 2025 – Jan 2026", "Sanga-Sanga, Kalimantan Timur. Des 2025 – Jan 2026"],
      ringkas: ["Sole drafter, from foundation piles to roof.", "Drafter tunggal, dari tiang pancang hingga atap."],
      bagian: [["Foundation and 30 piles", "Fondasi dan 30 tiang pancang"], ["Five shell courses", "Lima cincin dinding"], ["Roof and handrail", "Atap dan pagar pengaman"]],
      data: [[["17.2 m", "17,2 m"], ["diameter", "diameter"]], ["9 m", ["shell height", "tinggi dinding"]], ["11", ["drawing sheets", "lembar gambar"]]],
      poin: [
        ["Produced 2D and 3D drawings of the roof, shell, base and drainage system.", "Membuat gambar 2D dan 3D untuk atap, dinding, dasar, dan sistem drainase."],
        ["Prepared the bill of materials.", "Menyusun daftar kebutuhan material (BOM)."],
        ["Checked dimensions, material thickness and drawing consistency.", "Memeriksa dimensi, ketebalan material, dan konsistensi gambar."]],
      foto: [
        ["sheet-overall.webp", ["Overall view and BOM", "Tampak keseluruhan dan BOM"]],
        ["sheet-roof.webp", ["Roof detail", "Detail atap"]],
        ["sheet-shell.webp", ["Shell detail", "Detail dinding"]],
        ["tank.webp", ["3D model", "Model 3D"]]] },

    { id: "gokart", tampilan: "buka",
      judul: ["Electric gokart", "Gokart listrik"],
      info: ["Mahakam Team, Mulawarman University. Jan 2026 – Present", "Mahakam Team, Universitas Mulawarman. Jan 2026 – Sekarang"],
      ringkas: ["From mechanical intern to managing the gokart team.", "Dari anggota magang mekanik hingga mengelola tim gokart."],
      poin: [
        ["Designed and modelled gokart components in CAD.", "Merancang dan memodelkan komponen gokart di CAD."],
        ["Contributed to mechanism development and troubleshooting.", "Terlibat dalam pengembangan mekanisme dan pemecahan masalah komponen."],
        ["Coordinates competition preparation and technical readiness.", "Mengoordinasikan persiapan kompetisi dan kesiapan teknis."]],
      foto: [
        ["gokart.jpg", ["3D model", "Model 3D"]],
        ["gokart-real.jpg", ["The gokart on campus", "Gokart di kampus"]],
        ["gokart-rear.jpg", ["Drivetrain and electronics", "Penggerak dan kelistrikan"]]] }
  ],

  pengalaman: [
    { tahun: "2026",
      waktu: ["Dec 2026 – Present", "Des 2026 – Sekarang"],
      posisi: "Plan & DT Intern",
      tempat: ["PT RMK Energy Tbk, West Jakarta", "PT RMK Energy Tbk, Jakarta Barat"] },
    { tahun: "2026",
      waktu: ["Nov 2026 – Present", "Nov 2026 – Sekarang"],
      posisi: "Sales Engineer – Indonesia",
      tempat: ["8 Ball Equip, contract, remote", "8 Ball Equip, kontrak, jarak jauh"] },
    { tahun: "2026",
      waktu: ["Nov 2026 – Present", "Nov 2026 – Sekarang"],
      posisi: "Product Manager & Designer",
      tempat: ["Borneo Quantum Teknik, part-time, remote", "Borneo Quantum Teknik, paruh waktu, jarak jauh"] },
    { tahun: "2026",
      waktu: ["Sep – Dec 2026", "Sep – Des 2026"],
      posisi: ["Workshop Assistant, Manufacturing Process", "Asisten Praktikum Proses Manufaktur"],
      tempat: ["Faculty of Engineering, Mulawarman University", "Fakultas Teknik, Universitas Mulawarman"] },
    { tahun: "2026", proyek: "fryer",
      waktu: ["Aug – Dec 2026", "Agu – Des 2026"],
      posisi: "Mechanical Design & Drafting Member",
      tempat: ["PKM BIMA, Mulawarman University", "PKM BIMA, Universitas Mulawarman"] },
    { tahun: "2026", proyek: "cylinder",
      waktu: "Jun – Jul 2026",
      posisi: "International Intern",
      tempat: "Akaliko Global, Thailand" },
    { tahun: "2025", proyek: "tank",
      waktu: ["Dec 2025 – Jan 2026", "Des 2025 – Jan 2026"],
      posisi: "Engineering Drafter",
      tempat: ["Oil storage tank project, Sanga-Sanga", "Proyek tangki minyak, Sanga-Sanga"] },
    { tahun: "2025",
      waktu: ["Oct – Dec 2025", "Okt – Des 2025"],
      posisi: ["Coordinator, Engineering Drawing Practicum", "Koordinator Praktikum Menggambar Teknik"],
      tempat: ["Faculty of Engineering, Mulawarman University", "Fakultas Teknik, Universitas Mulawarman"] },
    { tahun: "2023",
      waktu: "Jul – Sep 2023",
      posisi: "Cylinder Fluid Technician Intern",
      tempat: "PT United Hydraulic Technology" },
    { tahun: "2023",
      waktu: "Jan – Jun 2023",
      posisi: "Mechanical and Electrical Technician Intern",
      tempat: "PT Isuzu Astra Motor Indonesia" }
  ],

  tentang: {
    foto: "rod.jpg",
    kalimat: ["I started on the workshop floor, then moved into engineering design.",
              "Berawal dari bengkel, lalu berkembang ke perancangan teknik."],
    daftar: [
      { judul: ["Education", "Pendidikan"], isi: [
        ["Industrial Engineering, Mulawarman University, 2024 – Present", "S1 Teknik Industri, Universitas Mulawarman, 2024 – Sekarang"],
        ["Automotive Light Vehicle Engineering, Kartika V-1 Vocational High School, 2021 – 2024", "Teknik Kendaraan Ringan Otomotif, SMK Kartika V-1 Balikpapan, 2021 – 2024"]] },
      { judul: ["Engineering", "Keteknikan"], isi: [
        ["Engineering drawing and 3D modeling", "Gambar teknik dan pemodelan 3D"],
        ["Hydraulics and mechanical assembly", "Hidraulik dan perakitan mekanis"],
        ["Quality control", "Pengendalian mutu"],
        ["Operations research and data analysis", "Riset operasi dan analisis data"]] },
      { judul: ["Software", "Perangkat lunak"], isi: [
        "AutoCAD, Inventor, SolidWorks, Fusion",
        "Excel, SPSS, Python",
        "Arena, Vensim, LINGO, POM-QM, WinQSB"] },
      { judul: ["Certificates", "Sertifikat"], isi: [
        ["International Internship, Akaliko Global Thailand, 2026", "Magang Internasional, Akaliko Global Thailand, 2026"],
        ["Electrical Junior Technician, BNSP, valid until May 2027", "Electrical Junior Technician, BNSP, berlaku hingga Mei 2027"],
        ["Laboratory Assistant, Manufacturing Process, 2026", "Asisten Laboratorium, Proses Manufaktur, 2026"]] }
    ]
  },

  penutup: {
    judul: ["Let's build something that works.", "Mari wujudkan sesuatu yang bekerja."],
    kalimat: ["Open to roles in industrial operations, supply chain, maintenance planning and project engineering.",
              "Terbuka untuk peluang di operasi industri, rantai pasok, perencanaan pemeliharaan, dan rekayasa proyek."]
  },

  tombol: {
    proyek: ["Projects", "Proyek"], pengalaman: ["Experience", "Pengalaman"], tentang: ["About", "Tentang"], kontak: ["Contact", "Kontak"],
    lihat: ["See projects", "Lihat proyek"], detail: ["View details", "Lihat detail"], tutup: ["Close", "Tutup"],
    salin: ["Copy email", "Salin email"], tersalin: ["Copied", "Tersalin"]
  }
};
