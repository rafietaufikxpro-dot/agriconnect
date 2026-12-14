window.AGRI_DATA = {
  products: [
    {
      id: "beras-premium-ciherang",
      name: "Beras Premium Ciherang",
      category: "Padi",
      price: 13500,
      marketRefPrice: 14800,
      stockKg: 1200,
      minOrderKg: 10,
      harvestDate: "Panen Baru • 12 Des 2026",
      grade: "Grade A (Kadar Air 13%)",
      farmerName: "Poktan Makmur Jaya",
      location: "Karawang, Jawa Barat",
      rating: 4.9,
      reviews: 148,
      image: "./assets/beras_premium.jpg",
      description: "Beras putih varietas Ciherang kualitas premium tanpa pemutih dan pengawet, digiling langsung dari gabah kering giling petani Karawang. Pulen, bersih, dan cocok untuk ritel maupun kebutuhan katering."
    },
    {
      id: "jagung-manis-pipil",
      name: "Jagung Manis Pipil",
      category: "Jagung",
      price: 12000,
      marketRefPrice: 13200,
      stockKg: 850,
      minOrderKg: 10,
      harvestDate: "Panen Baru • 10 Des 2026",
      grade: "Grade A (Kadar Air 14%)",
      farmerName: "Bpk. Hendra Kusuma",
      location: "Kediri, Jawa Timur",
      rating: 4.8,
      reviews: 94,
      image: "./assets/jagung_pipil.jpg",
      description: "Jagung manis hibrida pilihan yang dipanen pada tingkat kemanisan optimal. Tersedia dalam bentuk tongkol segar maupun pipilan bersih siap olah untuk industri pangan dan pasar modern."
    },
    {
      id: "sawi-hijau-organik",
      name: "Sawi Hijau Organik",
      category: "Sayur",
      price: 6000,
      marketRefPrice: 7500,
      stockKg: 320,
      minOrderKg: 5,
      harvestDate: "Petik Pagi • Hari Ini",
      grade: "Organik Segar",
      farmerName: "Ibu Sri Wahyuni",
      location: "Lembang, Jawa Barat",
      rating: 4.9,
      reviews: 112,
      image: "./assets/sawi_hijau.jpg",
      description: "Sawi hijau budidaya tanpa pestisida kimia sintetis dari dataran tinggi Lembang. Dipetik pagi hari dan langsung didinginkan sebelum pengiriman agar kesegaran daun tetap terjaga."
    },
    {
      id: "tomat-segar-highland",
      name: "Tomat Segar Highland",
      category: "Buah",
      price: 14000,
      marketRefPrice: 16000,
      stockKg: 480,
      minOrderKg: 5,
      harvestDate: "Panen Segar • Kemarin",
      grade: "Grade A (Sortir Ukuran)",
      farmerName: "Koperasi Agro Merapi",
      location: "Boyolali, Jawa Tengah",
      rating: 4.8,
      reviews: 87,
      image: "./assets/tomat_segar.jpg",
      description: "Tomat merah dataran tinggi berdaging tebal dengan rasa manis-asam seimbang. Telah melalui proses sortir ukuran dan dikemas dalam keranjang ventilasi aman."
    },
    {
      id: "cabai-merah-keriting",
      name: "Cabai Merah Keriting",
      category: "Sayur",
      price: 38000,
      marketRefPrice: 44000,
      stockKg: 240,
      minOrderKg: 5,
      harvestDate: "Petik Pagi • Hari Ini",
      grade: "Grade A (Bebas Busuk)",
      farmerName: "Kelompok Tani Harapan",
      location: "Garut, Jawa Barat",
      rating: 4.7,
      reviews: 76,
      image: "./assets/cabai_merah.jpg",
      description: "Cabai merah keriting segar dengan tingkat kepedasan tinggi dan warna merah cerah merata. Langsung dari kebun petani Garut tanpa perantara tengkulak."
    },
    {
      id: "kentang-dieng-grade-a",
      name: "Kentang Dieng Grade A",
      category: "Sayur",
      price: 16500,
      marketRefPrice: 18500,
      stockKg: 950,
      minOrderKg: 10,
      harvestDate: "Panen Baru • 09 Des 2026",
      grade: "Grade A (3–5 butir/kg)",
      farmerName: "Paguyuban Tani Dieng",
      location: "Wonosobo, Jawa Tengah",
      rating: 4.9,
      reviews: 131,
      image: "./assets/kentang.jpg",
      description: "Kentang varietas Granola khas Dataran Tinggi Dieng dengan tekstur padat dan kadar pati tinggi. Ideal untuk restoran, katering, maupun olahan kentang beku."
    },
    {
      id: "kopi-arabika-gayo",
      name: "Kopi Arabika Gayo",
      category: "Kopi & Rempah",
      price: 92000,
      marketRefPrice: 105000,
      stockKg: 400,
      minOrderKg: 5,
      harvestDate: "Proses Semi-Washed • Nov 2026",
      grade: "Specialty Grade 1 (Green Bean)",
      farmerName: "Koperasi Kopi Takengon",
      location: "Aceh Tengah, Aceh",
      rating: 5.0,
      reviews: 64,
      image: "./assets/kopi_arabika.jpg",
      description: "Biji kopi hijau (green bean) Arabika Gayo ketinggian 1.450 mdpl dengan catatan rasa karamel, rempah lembut, dan keasaman seimbang. Cocok untuk roastery dan kedai kopi."
    },
    {
      id: "beras-merah-organik",
      name: "Beras Merah Organik",
      category: "Padi",
      price: 18500,
      marketRefPrice: 21000,
      stockKg: 600,
      minOrderKg: 5,
      harvestDate: "Panen Baru • 08 Des 2026",
      grade: "Sertifikasi Organik Lokal",
      farmerName: "Poktan Tani Lestari",
      location: "Magelang, Jawa Tengah",
      rating: 4.9,
      reviews: 59,
      image: "./assets/beras_premium.jpg",
      description: "Beras merah pecah kulit kaya serat yang dibudidayakan menggunakan pupuk kompos alami di lereng Merbabu. Kemasan vakum menjaga kesegaran hingga 12 bulan."
    }
  ],

  tools: [
    {
      id: "traktor-roda-4",
      name: "Traktor Roda 4 Kubota L3218",
      type: "Olah Lahan",
      dailyPrice: 450000,
      operatorIncluded: true,
      owner: "UPJA Tani Mandiri",
      location: "Karawang, Jawa Barat",
      specs: "32 HP • 4WD • Termasuk Bajak Rotary & Operator",
      status: "Tersedia",
      description: "Traktor serbaguna bertenaga 32 HP untuk pembajakan lahan sawah maupun tegalan hingga 2,5 hektar per hari."
    },
    {
      id: "combine-harvester",
      name: "Combine Harvester Mini",
      type: "Panen Padi",
      dailyPrice: 850000,
      operatorIncluded: true,
      owner: "Mitra Alsintan Subang",
      location: "Subang, Jawa Barat",
      specs: "Kapasitas 2 Ha/hari • Pemotong + Perontok Otomatis",
      status: "Tersedia",
      description: "Memangkas waktu panen hingga 70% dan menekan tingkat kehilangan hasil panen (losses) di bawah 2%."
    },
    {
      id: "drone-sprayer",
      name: "Drone Penyemprot Agras T20",
      type: "Pemeliharaan",
      dailyPrice: 600000,
      operatorIncluded: true,
      owner: "AeroAgri Nusantara",
      location: "Kediri, Jawa Timur",
      specs: "Tangki 20 Liter • Radar Terrain • Pilot Bersertifikat",
      status: "Tersedia",
      description: "Penyemprotan pupuk cair dan pestisida presisi tinggi hingga 10 hektar per hari secara merata dan hemat air."
    },
    {
      id: "pompa-irigasi-surya",
      name: "Pompa Irigasi Tenaga Surya",
      type: "Irigasi",
      dailyPrice: 175000,
      operatorIncluded: false,
      owner: "Koperasi Hijau Boyolali",
      location: "Boyolali, Jawa Tengah",
      specs: "Debit 18.000 L/jam • Panel Surya Portabel 1.200W",
      status: "Tersedia",
      description: "Solusi pengairan lahan hemat biaya BBM di musim kemarau dengan instalasi cepat di tepi sumur atau sungai."
    }
  ],

  warehouses: [
    {
      id: "cold-storage-lembang",
      name: "Cold Storage Lembang",
      type: "Pendingin Sayur & Buah",
      temperature: "2°C – 6°C",
      capacityTon: 45,
      availableTon: 18,
      ratePerTonMonth: 750000,
      owner: "PT Agro Dingin Parahyangan",
      location: "Lembang, Bandung Barat",
      features: ["Monitoring Suhu IoT 24/7", "Akses Truk Box", "Sortir & Grading Area"]
    },
    {
      id: "gudang-kering-karawang",
      name: "Gudang Kering Karawang",
      type: "Padi, Jagung & Palawija",
      temperature: "Suhu Ruang Terkontrol (RH < 65%)",
      capacityTon: 120,
      availableTon: 54,
      ratePerTonMonth: 350000,
      owner: "Gudang Tani Pantura",
      location: "Karawang Timur, Jawa Barat",
      features: ["Palet Kayu Anti Lembap", "Keamanan CCTV 24 Jam", "Dekat Akses Tol"]
    },
    {
      id: "silo-gabah-indramayu",
      name: "Silo Gabah Modern Indramayu",
      type: "Penyimpanan Gabah & Pengering",
      temperature: "Aerasi Otomatis • Kadar Air 13%",
      capacityTon: 200,
      availableTon: 82,
      ratePerTonMonth: 280000,
      owner: "Koperasi Lumbung Sejahtera",
      location: "Indramayu, Jawa Barat",
      features: ["Layanan Dryer Gabah", "Uji Kadar Air Digital", "Resi Gudang Terintegrasi"]
    }
  ],

  articles: [
    {
      id: "memahami-harga-acuan-pasar",
      category: "Transparansi Harga",
      readTime: "4 mnt baca",
      title: "Cara Membaca Harga Acuan Pasar agar Panen Tidak Rugi",
      summary: "Pelajari cara membandingkan harga tingkat petani dengan harga acuan regional sebelum menyepakati kontrak jual beli.",
      body: [
        "Salah satu tantangan terbesar petani adalah ketimpangan informasi harga saat musim panen tiba. Tanpa acuan yang jelas, petani kerap menerima penawaran jauh di bawah harga wajar.",
        "Di AgriConnect, setiap komoditas menampilkan Harga Acuan Pasar yang diperbarui secara berkala berdasarkan rata-rata transaksi sentra produksi. Pembeli melihat nilai penghematan langsung, sementara petani memperoleh margin yang adil.",
        "Tips praktis: selalu periksa kadar air, grade ukuran, dan estimasi biaya angkut sebelum menentukan harga jual akhir di etalase Marketplace."
      ]
    },
    {
      id: "sistem-escrow-dp-aman",
      category: "Keamanan Transaksi",
      readTime: "3 mnt baca",
      title: "Mengenal Sistem Escrow DP 30% dan Pesanan Terjadwal",
      summary: "Bagaimana rekening bersama menjaga keamanan dana pembeli sekaligus memberi kepastian modal panen bagi petani.",
      body: [
        "Transaksi hasil pertanian bernilai besar membutuhkan rasa saling percaya antara petani dan pembeli. Sistem Escrow di AgriConnect menahan pembayaran uang muka (DP 30%) atau pembayaran penuh di rekening netral sementara.",
        "Untuk kebutuhan pasokan rutin, pembeli dapat memilih opsi Pesanan Terjadwal. Petani mendapat kepastian serapan panen lebih awal, sedangkan dana baru dicairkan ke petani setelah pembeli mengonfirmasi kesesuaian barang saat diterima.",
        "Dengan alur verifikasi ini, risiko gagal bayar maupun ketidaksesuaian kualitas dapat ditekan secara signifikan."
      ]
    },
    {
      id: "teknik-pascapanen-sayuran",
      category: "Budidaya & Pascapanen",
      readTime: "5 mnt baca",
      title: "Menekan Susut Panen Sayur hingga 40% dengan Pre-Cooling",
      summary: "Langkah sederhana menurunkan suhu lapangan sesaat setelah panen sebelum komoditas masuk ke cold storage.",
      body: [
        "Sayuran daun seperti sawi hijau kehilangan kesegaran dengan cepat apabila langsung ditumpuk dalam kondisi panas terik matahari.",
        "Lakukan pemanenan sebelum pukul 08.00 pagi, bersihkan akar dari tanah berlebih tanpa merendam daun terlalu lama, lalu simpan di area teduh berventilasi atau cold storage bersuhu 2°C–6°C.",
        "Anda dapat memanfaatkan layanan Cari Gudang di AgriConnect untuk memesan ruang pendingin terdekat sebelum pengiriman jarak jauh."
      ]
    },
    {
      id: "optimalisasi-alsintan-kelompok",
      category: "Teknologi Pertanian",
      readTime: "4 mnt baca",
      title: "Efisiensi Biaya Produksi melalui Sewa Alsintan Kolektif",
      summary: "Strategi gabungan kelompok tani untuk menyewa traktor dan combine harvester tepat waktu saat puncak musim tanam.",
      body: [
        "Membeli alat mesin pertanian berukuran besar sering kali tidak ekonomis bagi petani lahan sempit. Skema sewa kolektif antardesa menjadi jalan tengah paling efisien.",
        "Melalui menu Sewa Alat di AgriConnect, petani atau kelompok tani dapat memesan jadwal traktor roda 4 maupun drone penyemprot lengkap dengan operatornya sesuai tanggal olah lahan."
      ]
    }
  ],

  defaultOrders: [
    {
      id: "ORD-20261210-01",
      productId: "beras-premium-ciherang",
      productName: "Beras Premium Ciherang",
      farmerName: "Poktan Makmur Jaya",
      qtyKg: 50,
      unitPrice: 13500,
      totalPrice: 675000,
      paymentType: "Escrow DP 30%",
      paidAmount: 202500,
      remainingAmount: 472500,
      scheduleMode: "Pengiriman Langsung",
      scheduleDate: "14 Des 2026",
      status: "Menunggu Konfirmasi Penerimaan",
      stepIndex: 2,
      createdAt: "10 Des 2026"
    },
    {
      id: "ORD-20261212-02",
      productId: "kentang-dieng-grade-a",
      productName: "Kentang Dieng Grade A",
      farmerName: "Paguyuban Tani Dieng",
      qtyKg: 30,
      unitPrice: 16500,
      totalPrice: 495000,
      paymentType: "Escrow Penuh 100%",
      paidAmount: 495000,
      remainingAmount: 0,
      scheduleMode: "Pesanan Terjadwal",
      scheduleDate: "20 Des 2026",
      status: "Dana Ditahan di Escrow (Sedang Disiapkan)",
      stepIndex: 1,
      createdAt: "12 Des 2026"
    }
  ]
};
