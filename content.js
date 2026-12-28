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
      tempat: ["Company, City", "Perusahaan, Kota"],
      foto: [ ["foto1.jpg", ["Caption", "Keterangan"]] ],
      sertifikat: ["sertifikat.jpg", ["Certificate", "Sertifikat"]],
      poin: [ ["Did this.", "Mengerjakan ini."] ] },

      Baris foto, sertifikat, dan poin boleh dihapus bila belum ada.
      Tambahkan  proyek: "fryer"  bila pop-up-nya memakai proyek tersebut.

   MENAMBAH PROYEK: salin blok ini ke daftar "proyek"

    { id: "namaunik", tampilan: "latar",
      judul:   ["English title", "Judul Indonesia"],
      info:    ["Place, 2027", "Tempat, 2027"],
      ringkas: ["One sentence.", "Satu kalimat."],
      poin: [ ["Did this.", "Mengerjakan ini."],
              ["Did that.", "Mengerjakan itu."] ],
      foto: [ ["foto1.jpg", ["Caption", "Keterangan"]],
              ["foto2.jpg", ["Caption", "Keterangan"]] ] },

   MENAMBAH PRODUK: tambah satu baris di "baris" pada keluarga yang cocok,
   atau salin satu keluarga utuh di "katalog" bagian "produk".
   Jumlah isi tiap baris harus sama dengan jumlah "kolom".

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
    kalimat: ["Industrial engineering student. I design machines and sell equipment for heavy vehicle workshops.",
              "Mahasiswa Teknik Industri. Merancang mesin dan menjual peralatan untuk bengkel alat berat."],
    sekarang: {
      label: ["Now", "Saat ini"],
      posisi: "Maintenance Planner & Dump Truck Intern",
      tempat: ["Plant and Civil Department, PT RMK Energy Tbk, Jakarta", "Departemen Plant and Civil, PT RMK Energy Tbk, Jakarta"]
    },
    gulir: ["Scroll to see my work", "Gulir untuk melihat karya saya"],
    foto: "hero.webp",
    besar: [["From drawing", "Dari gambar"], ["to working machine", "menjadi mesin"]]
  },

  /* Ubin foto: [angka, judul, rincian, foto, tujuan saat diklik, posisi potongan foto (opsional)] */
  angka: [
    ["4", ["industry internships", "magang industri"], ["Mining, hydraulics and automotive", "Pertambangan, hidraulik, dan otomotif"], "isuzu.webp", "#experience", "6% 50%"],
    ["1", ["international internship", "magang internasional"], ["Akaliko Global, Thailand", "Akaliko Global, Thailand"], "team.jpg", "#cylinder"],
    ["2×", ["practicum assistant", "asisten praktikum"], ["Engineering drawing, manufacturing process", "Menggambar teknik, proses manufaktur"], "practicum-class.webp", "#experience"],
    ["2", ["product lines I sell", "lini produk yang saya jual"], ["EDMO lifting equipment, PDC drill bits", "Alat angkat EDMO, mata bor PDC"], "dma200.jpg", "#products"]
  ],

  /* Judul pembuka bagian proyek */
  bagianProyek: {
    judul: ["Engineering projects", "Proyek keteknikan"],
    kalimat: ["What I have drawn, built and tested since 2025.", "Yang sudah saya gambar, buat, dan uji sejak 2025."]
  },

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
        ["fryer-test.webp", ["Testing", "Pengujian"]]],
      fotoLain: [["fryer-me.webp", ["With the frame during fabrication", "Bersama rangka saat fabrikasi"]]] },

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
        ["warehouse.webp", ["Cylinders ready for delivery", "Silinder siap kirim"]],
        ["measure.jpg", ["Precision measurement", "Pengukuran presisi"]],
        ["cylinder.jpg", ["Cylinder before assembly", "Silinder sebelum dirakit"]],
        ["inventor.jpg", ["Modelling in Inventor", "Pemodelan di Inventor"]],
        ["rod.webp", ["Piston and chrome rod", "Piston dan batang krom"]],
        ["pressure.webp", ["Pressure testing unit", "Unit uji tekan"]],
        ["machining.webp", ["Machining area", "Area permesinan"]],
        ["team.jpg", ["With the Akaliko team", "Bersama tim Akaliko"]]],
      fotoLain: [["cert-akaliko.webp", ["Internship certificate, July 2026", "Sertifikat magang, Juli 2026"]]] },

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
        ["gokart-real.webp", ["The gokart on campus", "Gokart di kampus"]],
        ["gokart-rear.webp", ["Drivetrain and electronics", "Penggerak dan kelistrikan"]]],
      fotoLain: [["gokart-drive.webp", ["Driving test", "Uji jalan"]], ["gokart-lab.webp", ["Mahakam Team workshop", "Workshop Mahakam Team"]]] }
  ],

  produk: {
    /* Pembuka bagian produk: menjelaskan hubungan pengalaman dengan produk */
    pembuka: {
      judul: ["Why I sell lifting equipment", "Kenapa saya menjual alat angkat"],
      kalimat: ["A vehicle jack is a hydraulic cylinder on wheels. I assembled and inspected cylinders before I started selling jacks.",
                "Jack kendaraan adalah silinder hidraulik beroda. Saya merakit dan menginspeksi silinder sebelum mulai menjual jack."],
      alur: [
        ["2023", ["Assembled cylinders", "Merakit silinder"], "PT United Hydraulic Technology, Balikpapan", "seal.webp"],
        ["2026", ["Inspected cylinders", "Menginspeksi silinder"], "Akaliko Global, Thailand", "measure.jpg"],
        [["Now", "Sekarang"], ["Sell hydraulic jacks", "Menjual jack hidraulik"], ["8 Ball Equip, Indonesia market", "8 Ball Equip, pasar Indonesia"], "dma200.jpg"]
      ],
      judulPosisi: ["My two product roles", "Dua posisi saya di bidang produk"],
      posisi: [
        ["Sales Engineer – Indonesia", "8 Ball Equip", ["EDMO jacks and stands", "Jack dan stand EDMO"], "#jacks"],
        ["Product Manager & Designer", "PT Borneo Quantum Teknik", ["PDC drill bits", "Mata bor PDC"], "#drill-bits"]
      ]
    },

    judul: ["EDMO jacks and stands", "Jack dan stand EDMO"],
    info: ["My role: Sales Engineer – Indonesia, 8 Ball Equip", "Posisi saya: Sales Engineer – Indonesia, 8 Ball Equip"],
    ringkas: ["From Australia, for trucks, loaders and dozers. Tell me the vehicle and the lifting height, and I will help find the model.",
              "Dari Australia, untuk truk, loader, dan dozer. Sebutkan kendaraan dan tinggi angkatnya, saya bantu carikan modelnya."],
    skala: ["Heights to scale in mm, closed to raised. Widths are simplified.", "Tinggi sesuai skala dalam mm, dari tertutup ke terangkat. Lebar disederhanakan."],

    /* Gambar skala: [nama, kapasitas, tertutup, terangkat, tahap kedua, id katalog] */
    model: [
      ["DM5", "50 t", 422, 599, 0, "single"], ["DM7", "75 t", 420, 600, 0, "single"],
      ["DM10", "100 t", 637, 1018, 0, "single"], ["DM15", "150 t", 647, 1015, 0, "single"],
      ["DMA200", "200 t", 651, 1018, 0, "dma200"],
      ["LPDT55/25", "55 t", 250, 378, 490, "telescopic"], ["MPDT100/50", "100 t", 615, 956, 1299, "telescopic"],
      ["TPDT150/75", "150 t", 615, 956, 1299, "telescopic"], ["PDT200/100", "200 t", 746, 1181, 1635, "telescopic"],
      ["LL5", "50 t", 435, 655, 0, "liftnlock"], ["LL10", "100 t", 727, 1158, 0, "liftnlock"],
      ["JS2", "stand", 625, 1020, 0, "stands"], ["JS10", "stand", 840, 1350, 0, "stands"]
    ],

    /* Adegan mata bor yang berputar dan menembus lapisan tanah */
    bor: {
      judul: ["PDC drill bits", "Mata bor PDC"],
      info: ["My role: Product Manager & Designer, PT Borneo Quantum Teknik", "Posisi saya: Product Manager & Designer, PT Borneo Quantum Teknik"],
      ringkas: ["Steel body and five blades, for soft to medium formations.", "Bodi baja dan lima bilah, untuk formasi lunak hingga sedang."],
      ukuran: [["6 3/4\"", ["5 nozzles", "5 nozzle"]], ["7 7/8\"", ["7 nozzles", "7 nozzle"]], ["16 mm", ["primary cutter", "cutter utama"]]],
      lapisan: [["Soft formation", "Formasi lunak"], ["Medium formation", "Formasi sedang"]]
    },

    judulKatalog: ["Product catalogue", "Katalog produk"],
    katalog: [
      { id: "single", nama: ["Single-stage jacks", "Jack satu tahap"], merek: "EDMO",
        ringkas: ["Air-powered jacks for trucks, loaders and dozers. The operator works from the handle, away from the load.",
                  "Jack bertenaga udara untuk truk, loader, dan dozer. Operator bekerja dari handle, jauh dari beban."],
        kolom: ["Model", ["Capacity", "Kapasitas"], ["Closed", "Tertutup"], ["Raised", "Terangkat"], ["Extension supplied", "Ekstensi bawaan"]],
        baris: [["DM5", "50 t", "422 mm", "599 mm", "150 mm"], ["DM7", "75 t", "420 mm", "600 mm", "150 mm"], ["DM10", "100 t", "637 mm", "1,018 mm", "250 mm"],
                ["DM15", "150 t", "647 mm", "1,015 mm", "250 mm"], ["DMA200", "200 t", "651 mm", "1,018 mm", "250 mm"]],
        catatan: ["Air supply 100 to 120 PSI. Fitted with safety shut-off valves. Use only one extension at a time, with a flat or dished cap.",
                  "Suplai udara 100 sampai 120 PSI. Dilengkapi safety shut-off valve. Gunakan hanya satu ekstensi dalam satu waktu, bersama cap datar atau cekung."] },

      { id: "dma200", nama: ["DMA200 with self-drive", "DMA200 dengan penggerak"], merek: "EDMO", foto: "dma200.jpg",
        ringkas: ["200-tonne jack with a drive wheel powered by the jack's own pump, so one person can steer it into place.",
                  "Jack 200 ton dengan roda penggerak dari pompa jack itu sendiri, sehingga satu orang bisa mengarahkannya."],
        kolom: [["Specification", "Spesifikasi"], "DMA200"],
        baris: [[["Working load limit", "Batas beban kerja"], "200,000 kg"], [["Closed / raised with load cap", "Tertutup / terangkat dengan load cap"], "651 / 1,018 mm"],
                [["Length × width × height", "Panjang × lebar × tinggi"], "3,000 × 590 × 1,040 mm"], [["Weight", "Berat"], "± 635 kg"], [["Air supply", "Suplai udara"], "110 PSI"],
                [["Drive unit", "Unit penggerak"], "EDMOTIVATOR Type T3"], [["Lead time", "Waktu pengadaan"], ["12 weeks from deposit", "12 minggu sejak deposit"]]],
        catatan: ["The lowering valve needs the jack to be pumped down, which protects against free fall.", "Katup penurun mengharuskan jack dipompa turun, sehingga melindungi dari jatuh bebas."] },

      { id: "telescopic", nama: ["Two-stage jacks", "Jack dua tahap"], merek: "EDMO", foto: "mpdt.jpg", kecil: true,
        ringkas: ["A second piston adds height when one stage is not enough. Capacity drops on the second stage.",
                  "Piston kedua menambah tinggi saat satu tahap tidak cukup. Kapasitasnya turun di tahap kedua."],
        kolom: ["Model", ["Stage 1 / stage 2", "Tahap 1 / tahap 2"], ["Closed", "Tertutup"], ["Raised, stage 1", "Terangkat, tahap 1"], ["Raised, stage 2", "Terangkat, tahap 2"]],
        baris: [["LPDT55/25", "55 / 25 t", "250 mm", "378 mm", "490 mm"], ["MPDT100/50", "100 / 50 t", "615 mm", "956 mm", "1,299 mm"],
                ["TPDT150/75", "150 / 75 t", "615 mm", "956 mm", "1,299 mm"], ["PDT200/100", "200 / 100 t", "746 mm", "1,181 mm", "1,635 mm"]],
        catatan: ["Photo: MPDT100/50 from the EDMO catalogue.", "Foto: MPDT100/50 dari katalog EDMO."] },

      { id: "liftnlock", nama: "Lift'n'Lock", merek: "EDMO", foto: "liftnlock.jpg", kecil: true,
        ringkas: ["Jack and stand in one unit. A mechanical lock holds the raised height, adjustable every 35 mm.",
                  "Jack dan stand dalam satu unit. Kunci mekanis menahan tinggi angkat, bisa diatur setiap 35 mm."],
        kolom: ["Model", ["Capacity", "Kapasitas"], ["Closed", "Tertutup"], ["Raised", "Terangkat"], ["Optional extensions", "Ekstensi opsional"]],
        baris: [["LL5", "50 t", "435 mm", "655 mm", "150, 200, 300, 450 mm"], ["LL10", "100 t", "727 mm", "1,158 mm", "150, 200, 300 mm"]],
        catatan: ["The EDMO catalogue states AS/NZ 2693 for jacks and AS2538 for support stands.", "Katalog EDMO mencantumkan AS/NZ 2693 untuk jack dan AS2538 untuk support stand."] },

      { id: "stands", nama: ["Support stands", "Support stand"], merek: "EDMO", foto: "js10.webp",
        ringkas: ["Hold the vehicle after it has been lifted. A hand pump raises the inner cylinder.",
                  "Menopang kendaraan setelah diangkat. Pompa tangan menaikkan silinder dalam."],
        kolom: [["Specification", "Spesifikasi"], "JS2", "JS10"],
        baris: [[["Working load limit", "Batas beban kerja"], ["On request", "Sesuai konfirmasi"], "100,000 kg"], [["Closed", "Tertutup"], "625 mm", "840 mm"], [["Raised", "Terangkat"], "1,020 mm", "1,350 mm"],
                [["Maximum operating height", "Tinggi kerja maksimum"], "1,400 mm", "1,900 mm"], [["Height step", "Kenaikan tinggi"], "28 mm", "51 mm"], [["Weight", "Berat"], "± 116 kg", "± 295 kg"]],
        catatan: ["Stands are not jacks and must not be used to lift a load. Photo: JS10.", "Stand bukan jack dan tidak boleh dipakai untuk mengangkat beban. Foto: JS10."] },

      { id: "handling", nama: ["Handling and accessories", "Pemindah dan aksesori"], merek: "EDMO", foto: "swivel.jpg", kecil: true,
        ringkas: ["Move heavy stands around the workshop, or fit the jack to an angled lifting point.", "Memindahkan stand berat di bengkel, atau menyesuaikan jack dengan titik angkat yang miring."],
        kolom: [["Item", "Barang"], ["What it does", "Fungsi"]],
        baris: [["STC Jack Stand Carrier", ["Hand-pumped carrier with braked swivel wheels", "Pembawa stand dengan pompa tangan dan roda putar berrem"]],
                ["JST Transporter", ["Lever transporter, 80 kg, 3,140 mm long", "Pemindah dengan tuas, 80 kg, panjang 3.140 mm"]],
                ["JSTF Transporter", ["JST with a higher folding handle, for heavier stands", "JST dengan handle lipat lebih tinggi, untuk stand lebih berat"]],
                ["Forklift attachment", ["Carries a stand on forklift tines, limit 1,000 kg", "Membawa stand di garpu forklift, batas 1.000 kg"]],
                [["Swivel load cap", "Swivel load cap"], ["Follows the load up to 10° with 360° rotation", "Mengikuti beban hingga 10° dengan putaran 360°"]],
                [["Air line remote for DMA200", "Remote selang udara DMA200"], ["Raise and lower from up to 5 m away", "Naik dan turun dari jarak hingga 5 m"]]],
        catatan: ["Photo: swivel load cap from the EDMO catalogue.", "Foto: swivel load cap dari katalog EDMO."] },

      { id: "drill", nama: ["PDC drill bits", "Mata bor PDC"], merek: "Borneo Quantum Teknik", foto: "bit-face.webp", foto2: "bit-side.webp", email: "sadewapradityarahman@gmail.com",
        ringkas: ["Steel-body bits with five blades, for soft to medium formations.", "Mata bor bodi baja dengan lima bilah, untuk formasi lunak hingga sedang."],
        kolom: [["Specification", "Spesifikasi"], "ANT S-516, 6 3/4\"", "ANT S-516, 7 7/8\""],
        baris: [[["IADC code", "Kode IADC"], "S323", "S323"], [["Blades", "Jumlah bilah"], "5", "5"], [["Primary cutter", "Cutter utama"], "16 mm", "16 mm"], [["Nozzles", "Nozzle"], "5", "7"],
                [["Gauge length", "Panjang gauge"], "63 mm", "63 mm"], [["Pin connection", "Sambungan pin"], ["On request", "Sesuai konfirmasi"], "4-1/2\" API Reg"]],
        catatan: ["Sold by PT Borneo Quantum Teknik, Balikpapan.", "Dijual oleh PT Borneo Quantum Teknik, Balikpapan."] }
    ],
    email: "sadewa@8ball.global",
    sumber: ["Specifications come from supplier catalogues and datasheets and are confirmed again before any quotation. Use equipment under your site's operating procedures.",
             "Spesifikasi berasal dari katalog dan datasheet pemasok, dan dikonfirmasi ulang sebelum penawaran. Gunakan alat sesuai prosedur kerja di lokasi Anda."]
  },

  pengalaman: [
    { tahun: "2026",
      waktu: ["Dec 2026 – Present", "Des 2026 – Sekarang"],
      posisi: "Maintenance Planner & Dump Truck Intern",
      tempat: ["Plant and Civil Department, PT RMK Energy Tbk, West Jakarta", "Departemen Plant and Civil, PT RMK Energy Tbk, Jakarta Barat"],
      foto: [["wisma-rmk.webp", ["Wisma RMK, head office", "Wisma RMK, kantor pusat"]]],
      poin: [["Learning maintenance planning for dump trucks.", "Mempelajari perencanaan pemeliharaan dump truck."],
             ["Helping collect and process operational data.", "Membantu pengumpulan dan pengolahan data operasional."],
             ["Helping prepare reports and documentation.", "Membantu penyusunan laporan dan dokumentasi."]] },
    { tahun: "2026",
      waktu: ["Dec 2026 – Present", "Des 2026 – Sekarang"],
      posisi: ["Head of Professional Development", "Kepala Departemen Keprofesian"],
      tempat: ["Industrial Engineering Student Association, Mulawarman University", "Himpunan Mahasiswa Teknik Industri, Universitas Mulawarman"],
      foto: [["hmti.webp", ["Professional Development members", "Anggota Departemen Keprofesian"]]],
      poin: [["Coordinates training and competency development programmes.", "Mengoordinasikan program pelatihan dan pengembangan kompetensi."],
             ["Works with other departments and stakeholders.", "Bekerja sama dengan departemen lain dan pemangku kepentingan."]] },
    { tahun: "2026", proyek: "gokart",
      waktu: ["Dec 2026 – Present", "Des 2026 – Sekarang"],
      posisi: "Gokart Manager",
      tempat: ["Mahakam Team, Mulawarman University", "Mahakam Team, Universitas Mulawarman"],
      foto: [["gokart-drive.webp", ["Driving test", "Uji jalan"]]] },
    { tahun: "2026", produk: "dma200",
      waktu: ["Nov 2026 – Present", "Nov 2026 – Sekarang"],
      posisi: "Sales Engineer – Indonesia",
      tempat: ["8 Ball Equip, contract, remote", "8 Ball Equip, kontrak, jarak jauh"],
      foto: [["dma200.jpg", ["EDMO DMA200", "EDMO DMA200"]]] },
    { tahun: "2026", produk: "drill",
      waktu: ["Nov 2026 – Present", "Nov 2026 – Sekarang"],
      posisi: "Product Manager & Designer",
      tempat: ["Borneo Quantum Teknik, part-time, remote", "Borneo Quantum Teknik, paruh waktu, jarak jauh"],
      foto: [["bit-card.webp", ["PDC drill bit", "Mata bor PDC"]]] },
    { tahun: "2026",
      waktu: ["Sep – Dec 2026", "Sep – Des 2026"],
      posisi: ["Workshop Assistant, Manufacturing Process", "Asisten Praktikum Proses Manufaktur"],
      tempat: ["Faculty of Engineering, Mulawarman University", "Fakultas Teknik, Universitas Mulawarman"],
      foto: [["practicum-assist.webp", ["In the faculty workshop", "Di workshop fakultas"]], ["practicum-shop.webp", ["Practicum session", "Sesi praktikum"]], ["practicum-team.webp", ["Practicum team", "Tim praktikum"]]],
      poin: [["Assisted students with machining and welding.", "Membimbing mahasiswa dalam permesinan dan pengelasan."],
             ["Guided students on safety and equipment handling.", "Membimbing keselamatan kerja dan penggunaan alat."]] },
    { tahun: "2026", proyek: "fryer",
      waktu: ["Aug – Dec 2026", "Agu – Des 2026"],
      posisi: "Mechanical Design & Drafting Member",
      tempat: ["PKM BIMA, Mulawarman University", "PKM BIMA, Universitas Mulawarman"],
      foto: [["fryer-me.webp", ["With the frame during fabrication", "Bersama rangka saat fabrikasi"]]] },
    { tahun: "2026", proyek: "cylinder",
      waktu: "Jun – Jul 2026",
      posisi: "International Intern",
      tempat: "Akaliko Global, Thailand",
      foto: [["measure.jpg", ["Precision measurement", "Pengukuran presisi"]]],
      sertifikat: ["cert-akaliko.webp", ["Internship certificate, July 2026", "Sertifikat magang, Juli 2026"]] },
    { tahun: "2025", proyek: "tank",
      waktu: ["Dec 2025 – Jan 2026", "Des 2025 – Jan 2026"],
      posisi: "Engineering Drafter",
      tempat: ["Oil storage tank project, Sanga-Sanga", "Proyek tangki minyak, Sanga-Sanga"],
      foto: [["tank-plot.webp", ["Assembly drawing", "Gambar assembly"]]], utuh: "kertas" },
    { tahun: "2025",
      waktu: ["Oct – Dec 2025", "Okt – Des 2025"],
      posisi: ["Coordinator, Engineering Drawing Practicum", "Koordinator Praktikum Menggambar Teknik"],
      tempat: ["Faculty of Engineering, Mulawarman University", "Fakultas Teknik, Universitas Mulawarman"],
      foto: [["practicum-class.webp", ["Practicum class", "Kelas praktikum"]]],
      sertifikat: ["cert-drawing.webp", ["Practicum assistant certificate, January 2026", "Sertifikat asisten praktikum, Januari 2026"]],
      poin: [["Coordinated the teaching assistants.", "Mengoordinasikan tim asisten praktikum."],
             ["Guided students in technical drawing with AutoCAD.", "Membimbing mahasiswa menggambar teknik dengan AutoCAD."]] },
    { tahun: "2023",
      waktu: "Jul – Sep 2023",
      posisi: "Cylinder Fluid Technician Intern",
      tempat: ["PT United Hydraulic Technology, Balikpapan", "PT United Hydraulic Technology, Balikpapan"],
      foto: [["seal.webp", ["Hydraulic cylinder seal", "Seal silinder hidraulik"]]],
      poin: [["Assembled and disassembled hydraulic cylinders.", "Merakit dan membongkar silinder hidraulik."],
             ["Helped install seals, rods and pistons.", "Membantu pemasangan seal, batang, dan piston."]] },
    { tahun: "2023",
      waktu: "Jan – Jun 2023",
      posisi: "Mechanical and Electrical Technician Intern",
      tempat: ["PT Isuzu Astra Motor Indonesia, Balikpapan", "PT Isuzu Astra Motor Indonesia, Balikpapan"],
      foto: [["isuzu.webp", ["Vehicle service and maintenance", "Servis dan perawatan kendaraan"]]],
      sertifikat: ["cert-isuzu.webp", ["Internship certificate, June 2023", "Sertifikat magang, Juni 2023"]],
      poin: [["Helped maintain diesel engines and vehicle systems.", "Membantu perawatan mesin diesel dan sistem kendaraan."],
             ["Supported mechanical and electrical troubleshooting.", "Membantu pemecahan masalah mekanis dan kelistrikan."]] }
  ],

  /* Sertifikat: [file, judul, penerbit dan waktu] */
  sertifikat: [
    ["cert-akaliko.webp", ["International Internship Program", "Program Magang Internasional"], ["Akaliko Academy, Thailand, 2026", "Akaliko Academy, Thailand, 2026"]],
    ["cert-bnsp.webp", "Electrical Junior Technician", ["BNSP, valid until May 2027", "BNSP, berlaku hingga Mei 2027"]],
    ["cert-drawing.webp", ["Engineering Drawing Assistant", "Asisten Menggambar Teknik"], ["Mulawarman University, 2026", "Universitas Mulawarman, 2026"]],
    ["cert-isuzu.webp", ["Vehicle Service Internship", "Magang Servis Kendaraan"], ["Astra Isuzu Balikpapan, 2023", "Astra Isuzu Balikpapan, 2023"]]
  ],

  tentang: {
    foto: "haul-truck.webp",
    ketFoto: ["Sadewa in front of a mining haul truck", "Sadewa di depan dump truck tambang"],
    kalimat: ["I learned to repair cars first. Now I draw machines.",
              "Dulu belajar memperbaiki mobil. Sekarang menggambar mesin."],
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
        "Arena, Vensim, LINGO, POM-QM, WinQSB"] }
    ]
  },

  penutup: {
    judul: ["Hiring, or looking for equipment?", "Sedang merekrut, atau mencari alat?"],
    kerja: { judul: ["For a job or internship", "Untuk pekerjaan atau magang"],
      kalimat: ["Industrial operations, supply chain, maintenance planning and project engineering.", "Operasi industri, rantai pasok, perencanaan pemeliharaan, dan rekayasa proyek."] },
    jual: { judul: ["For product enquiries", "Untuk pertanyaan produk"],
      kalimat: ["Send the vehicle type, load and lifting height you need.", "Kirim jenis kendaraan, beban, dan tinggi angkat yang dibutuhkan."] }
  },

  tombol: {
    proyek: ["Projects", "Proyek"], produk: ["Products", "Produk"], menu: ["Menu", "Menu"], atas: ["Back to top", "Kembali ke atas"], awal: ["Start", "Awal"],
    sertifikat: ["Certificates", "Sertifikat"], lihatSertifikat: ["Certificate", "Sertifikat"], lihatFoto: ["Photos and details", "Foto dan rincian"], katalog: ["See the catalogue", "Lihat katalog"], tanya: ["Ask about this product", "Tanyakan produk ini"], tautan: ["Copy product link", "Salin link produk"], lihatProduk: ["View product", "Lihat produk"], pengalaman: ["Experience", "Pengalaman"], tentang: ["About", "Tentang"], kontak: ["Contact", "Kontak"],
    lihat: ["See projects", "Lihat proyek"], detail: ["View details", "Lihat detail"], tutup: ["Close", "Tutup"],
    salin: ["Copy email", "Salin email"], tersalin: ["Copied", "Tersalin"]
  }
};
