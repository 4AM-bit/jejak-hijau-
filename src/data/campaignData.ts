export const EXTERNAL_LINKS = {
  chatbotUrl:
    'https://misterhvzs22.app.n8n.cloud/webhook/53a4c6a6-5540-4d09-89e9-afb4c57f0930/chat',
  instagramUrl: '[MASUKKAN_URL_INSTAGRAM_ANDA]',
};

export function isPlaceholderUrl(url: string): boolean {
  const trimmed = url.trim();
  return !trimmed || trimmed.startsWith('[') || !/^https?:\/\//i.test(trimmed);
}

export const IMAGES = {
  hero: '/src/assets/images/hero_zero_waste_living_1796189841436.jpg',
  upcycling: '/src/assets/images/upcycling_diy_craft_1796189842466.jpg',
  bambooCutlery: '/src/assets/images/product_bamboo_cutlery_1796189842697.jpg',
  organicTote: '/src/assets/images/product_organic_tote_1796189844677.jpg',
  naturalSoap: '/src/assets/images/product_natural_soap_1796189844731.jpg',
  miniComposter: '/src/assets/images/product_mini_composter_1796189846143.jpg',
};

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '14.800+',
    label: 'Keluarga Berpartisipasi',
    context: 'Menerapkan kebiasaan hidup minim sampah sejak 2024',
  },
  {
    value: '42,6 Ton',
    label: 'Plastik Sekali Pakai Dicegah',
    context: 'Tercatat dari tantangan 30 hari komunitas nasional',
  },
  {
    value: '185+',
    label: 'Panduan Edukasi & DIY',
    context: 'Materi edukasi sustainability dan pemanfaatan barang bekas',
  },
  {
    value: '24/7',
    label: 'Konsultasi Zero Waste AI',
    context: 'Pendampingan personal 1-on-1 tanpa biaya',
  },
];

export interface Principle5R {
  id: 'refuse' | 'reduce' | 'reuse' | 'recycle' | 'rot';
  order: string;
  title: string;
  indonesianName: string;
  summary: string;
  impactNote: string;
  actions: string[];
  weeklyChallenge: string;
}

export const FIVE_R_PRINCIPLES: Principle5R[] = [
  {
    id: 'refuse',
    order: '01',
    title: 'Refuse',
    indonesianName: 'Tolak yang Tidak Perlu',
    summary:
      'Langkah pertama hidup minim sampah dimulai sebelum barang masuk ke rumah. Menolak plastik sekali pakai, brosur kertas, atau bonus kemasan sachet langsung memutus sumber timbulan sampah harian.',
    impactNote: 'Mampu memangkas hingga 35% sampah kemasan mingguan keluarga.',
    actions: [
      'Ucapkan "tanpa sedotan dan tanpa kantong plastik" saat memesan minuman atau belanja harian.',
      'Tambahkan catatan "tidak perlu sendok-garpu plastik" setiap memesan makanan secara daring.',
      'Tolak suvenir berbahan plastik tipis atau katalog cetak yang hanya berakhir di tempat sampah.',
    ],
    weeklyChallenge: 'Tantangan Minggu Ini: Tolak minimal 7 kantong plastik dan 5 alat makan sekali pakai.',
  },
  {
    id: 'reduce',
    order: '02',
    title: 'Reduce',
    indonesianName: 'Kurangi Konsumsi Berlebih',
    summary:
      'Zero waste lifestyle bukan berarti membeli semua barang bertuliskan "ramah lingkungan", melainkan membeli secukupnya dengan kualitas tahan lama dan memilih isi ulang (refill).',
    impactNote: 'Menghemat anggaran rumah tangga sekaligus menekan jejak karbon produksi.',
    actions: [
      'Terapkan aturan jeda 48 jam sebelum membeli barang non-esensial agar terhindar dari pembelian impulsif.',
      'Belanja bahan pangan di pasar lokal atau toko curah (bulk store) sesuai porsi masak mingguan.',
      'Beralih ke sabun batang natural dan pembersih konsentrat agar mengurangi botol kemasan.',
    ],
    weeklyChallenge: 'Tantangan Minggu Ini: Buat daftar belanja terencana agar tidak ada bahan makanan terbuang.',
  },
  {
    id: 'reuse',
    order: '03',
    title: 'Reuse',
    indonesianName: 'Gunakan Kembali & Perpanjang Usia',
    summary:
      'Berikan kehidupan kedua bagi barang yang sudah ada. Dari membawa wadah makan sendiri hingga memperbaiki pakaian yang sedikit robek, kebiasaan ini menjadi inti edukasi sustainability yang paling realistis.',
    impactNote: '1 tas kain organik menggantikan rata-rata 350 kantong plastik per tahun.',
    actions: [
      'Simpan tas belanja lipat, tumbler, dan alat makan bambu di dalam tas harian atau bagasi kendaraan.',
      'Gunakan toples kaca bekas selai dan saus sebagai wadah penyimpanan rempah dan bahan kering.',
      'Perbaiki ritsleting, kancing, atau jahitan pakaian sebelum memutuskan membeli yang baru.',
    ],
    weeklyChallenge: 'Tantangan Minggu Ini: Bawa tumbler dan wadah sendiri setiap keluar rumah selama 5 hari.',
  },
  {
    id: 'recycle',
    order: '04',
    title: 'Recycle',
    indonesianName: 'Pilah & Daur Ulang dengan Benar',
    summary:
      'Ketika sebuah kemasan tidak bisa dihindari, pastikan ia berakhir di bank sampah atau fasilitas daur ulang dalam kondisi bersih dan kering—bukan tercampur sampah basah di TPA.',
    impactNote: 'Sampah anorganik yang bersih dan terpilah memiliki nilai serap daur ulang 3x lebih tinggi.',
    actions: [
      'Sediakan minimal 2 wadah terpisah di rumah: sampah organik basah dan anorganik kering.',
      'Bilas dan keringkan botol plastik, karton minuman, serta kaleng sebelum disetorkan ke bank sampah.',
      'Manfaatkan barang bekas layak olah menjadi karya DIY upcycling fungsional untuk kebutuhan rumah.',
    ],
    weeklyChallenge: 'Tantangan Minggu Ini: Pilah kemasan bersih selama 7 hari dan setorkan ke bank sampah terdekat.',
  },
  {
    id: 'rot',
    order: '05',
    title: 'Rot',
    indonesianName: 'Komposkan Sisa Organik',
    summary:
      'Lebih dari 50% sampah rumah tangga Indonesia berupa sisa dapur dan makanan. Mengomposkan sisa organik mengembalikan nutrisi ke tanah dan mencegah gas metana berbahaya di tempat pembuangan akhir.',
    impactNote: 'Mengurangi volume kantong sampah rumah tangga hingga setengahnya dalam 2 minggu.',
    actions: [
      'Kumpulkan kulit buah, potongan sayur, dan ampas kopi dalam wadah tertutup di sudut dapur.',
      'Olah kulit buah segar menjadi cairan eco-enzyme atau masukkan sisa dapur ke mini komposter rumahan.',
      'Gunakan pupuk cair hasil kompos untuk menyuburkan tanaman hias dan kebun bumbu dapur.',
    ],
    weeklyChallenge: 'Tantangan Minggu Ini: Kumpulkan ampas kopi dan kulit sayur untuk batch kompos pertama Anda.',
  },
];

export interface UpcyclingProject {
  id: string;
  number: string;
  title: string;
  sourceMaterial: string;
  duration: string;
  difficulty: string;
  summary: string;
  environmentalBenefit: string;
  materials: string[];
  steps: string[];
}

export const UPCYCLING_PROJECTS: UpcyclingProject[] = [
  {
    id: 'botol-kaca',
    number: '01',
    title: 'Botol & Toples Kaca Jadi Pot Hidroponik dan Wadah Bumbu',
    sourceMaterial: 'Botol kaca sirup / toples selai bekas',
    duration: '20 menit',
    difficulty: 'Pemula',
    summary:
      'Jangan buang botol kaca bekas minuman atau selai. Dengan sentuhan sederhana, kaca bening menjadi pot propagasi herba dapur (daun mint, kemangi) sekaligus wadah rempah yang kedap udara.',
    environmentalBenefit: 'Kaca membutuhkan lebih dari 1 juta tahun untuk terurai di alam—memakainya ulang menjaga energi peleburan ulang.',
    materials: [
      'Botol atau toples kaca bekas yang sudah dicuci bersih',
      'Air hangat dan soda kue untuk melepas sisa lem label',
      'Kertas label daur ulang dan tali rami',
      'Media tanam air / tanah gembur & bibit mint atau daun bawang',
    ],
    steps: [
      'Rendam botol kaca dalam air hangat dicampur 2 sendok soda kue selama 15 menit hingga label terlepas bersih.',
      'Keringkan sempurna. Untuk wadah bumbu, tempel label nama rempah menggunakan tali rami agar mudah diganti.',
      'Untuk pot herba jendela, isi 3/4 botol dengan air bersih atau media tanam porous, lalu letakkan batang mint atau daun bawang.',
      'Tempatkan di ambang jendela yang terkena sinar matahari pagi dan ganti air setiap 4 hari sekali.',
    ],
  },
  {
    id: 'kain-perca',
    number: '02',
    title: 'Kain Perca & Kemeja Lama Jadi Tas Belanja Lipat',
    sourceMaterial: 'Kemeja katun lama / potongan kain perca',
    duration: '45 menit',
    difficulty: 'Menengah',
    summary:
      'Limbah tekstil rumah tangga sering menumpuk di lemari. Gabungkan potongan kain katun tebal atau kaus lama menjadi tas belanja patchwork unik yang kuat, bisa dicuci, dan mudah dilipat.',
    environmentalBenefit: 'Memperpanjang usia tekstil mencegah 2,5 kg emisi karbon setara produksi tas baru.',
    materials: [
      'Potongan kain perca katun/kanvas atau 1 kemeja katun bekas ukuran dewasa',
      'Gunting kain, jarum jahit tangan atau mesin jahit, dan benang katun',
      'Kancing bekas sebagai pengikat lipatan tas',
    ],
    steps: [
      'Potong kain menjadi panel persegi seukuran 12 x 12 cm atau gunakan bagian badan kemeja berukuran 38 x 42 cm.',
      'Susun paduan warna earth-tone lalu jahit menyambung sisi dalam hingga membentuk dua lembar bidang utama tas.',
      'Satukan sisi kiri, kanan, dan bawah dengan jahitan ganda (kampuh balik) agar kuat menahan beban belanjaan.',
      'Buat tali pegangan sepanjang 55 cm dari sisa kain lengan, jahit kokoh di bagian atas, lalu tambahkan kancing lipat.',
    ],
  },
  {
    id: 'eco-enzyme',
    number: '03',
    title: 'Sampah Organik Dapur Jadi Eco-Enzyme & Kompos Cair',
    sourceMaterial: 'Kulit jeruk, nanas, apel & sisa sayur segar',
    duration: '15 menit persiapan',
    difficulty: 'Pemula',
    summary:
      'Kulit buah yang biasanya langsung dibuang dapat difermentasi dengan rumus 1:3:10 menjadi eco-enzyme—cairan pembersih lantai alami, pencuci piring bebas kimia keras, sekaligus penyubur tanaman.',
    environmentalBenefit: 'Mengubah 1 kg kulit buah menjadi 3 liter pembersih serbaguna bebas botol plastik.',
    materials: [
      '100 gram gula merah / molase (bukan gula pasir putih)',
      '300 gram kulit buah segar (jeruk, lemon, nanas, pepaya)',
      '1 liter air bersih',
      'Wadah plastik bermulut lebar bertutup rapat (gunakan bekas galon/toples besar)',
    ],
    steps: [
      'Larutkan gula merah ke dalam air bersih di dalam wadah bertutup hingga merata.',
      'Potong kecil kulit buah segar agar proses fermentasi berlangsung lebih cepat, lalu masukkan ke larutan.',
      'Tutup rapat dan beri label tanggal pembuatan. Pastikan masih ada ruang kosong 20% untuk gas fermentasi.',
      'Buka tutup sebentar setiap 2 hari pada minggu pertama untuk membuang gas. Setelah 90 hari, saring cairan cokelat keemasan dan siap dipakai.',
    ],
  },
];

export type ProductCategory = 'Semua' | 'Dapur & Makan' | 'Belanja' | 'Perawatan Diri' | 'Kompos';

export interface EcoProduct {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  price: number;
  image: string;
  shortBenefit: string;
  plasticSaved: string;
  details: string;
  stockLabel: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Semua',
  'Dapur & Makan',
  'Belanja',
  'Perawatan Diri',
  'Kompos',
];

export const ECO_PRODUCTS: EcoProduct[] = [
  {
    id: 'bamboo-cutlery-set',
    name: 'Paket Alat Makan Bambu Organik',
    category: 'Dapur & Makan',
    price: 68000,
    image: IMAGES.bambooCutlery,
    shortBenefit:
      'Set lengkap sendok, garpu, pisau, sumpit, sedotan bambu, dan sikat dalam kantong katun tanpa pemutih.',
    plasticSaved: 'Cegah ±240 alat makan plastik/tahun',
    details: 'Bambu petung lokal finishing minyak kelapa food-grade, ringan dibawa ke kantor atau perjalanan.',
    stockLabel: 'Tersedia',
  },
  {
    id: 'organic-cotton-tote',
    name: 'Tas Belanja Kain Katun Organik',
    category: 'Belanja',
    price: 54000,
    image: IMAGES.organicTote,
    shortBenefit:
      'Kanvas katun organik 12 oz berjahitan ganda dengan saku depan sage untuk belanja pasar maupun supermarket.',
    plasticSaved: 'Cegah ±350 kantong plastik/tahun',
    details: 'Kapasitas beban hingga 12 kg, mudah dicuci berulang kali, dan bebas pewarna sintetis berbahaya.',
    stockLabel: 'Favorit Komunitas',
  },
  {
    id: 'natural-bar-soap',
    name: 'Sabun Natural Tanpa Kemasan Plastik',
    category: 'Perawatan Diri',
    price: 45000,
    image: IMAGES.naturalSoap,
    shortBenefit:
      'Sabun batang cold-process berbahan minyak zaitun, oat, dan tanah liat alami tanpa SLS maupun botol plastik.',
    plasticSaved: 'Gantikan 3 botol sabun cair plastik',
    details: 'Varian Botanical Sage, Artisan Oat, & Terracotta Clay. Ramah kulit sensitif dan biodegradable.',
    stockLabel: 'Tersedia',
  },
  {
    id: 'mini-home-composter',
    name: 'Mini Komposter Rumahan 20 Liter',
    category: 'Kompos',
    price: 245000,
    image: IMAGES.miniComposter,
    shortBenefit:
      'Wadah kompos dapur desain kompak dengan tutup bambu kedap bau dan keran panen pupuk cair (lindi).',
    plasticSaved: 'Olah ±15 kg sampah dapur/bulan',
    details: 'Ideal untuk rumah minimalis maupun balkon apartemen. Dilengkapi panduan aktivator kompos.',
    stockLabel: 'Stok Terbatas',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  outcomeMetric: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'nadia',
    name: 'Nadia Pramesti',
    role: 'Ibu Rumah Tangga & Desainer Lepas',
    city: 'Bandung',
    outcomeMetric: 'Sampah dapur berkurang 65% dalam 6 minggu',
    quote:
      'Awalnya saya kira hidup minim sampah itu rumit dan mahal. Setelah mengikuti panduan 5R Jejak Hijau dan memakai mini komposter di teras, kantong sampah rumah kami yang biasanya penuh setiap hari kini baru penuh seminggu sekali.',
  },
  {
    id: 'dimas',
    name: 'Dimas Pratama',
    role: 'Analis Produk Digital',
    city: 'Jakarta Selatan',
    outcomeMetric: '0 alat makan sekali pakai selama 4 bulan',
    quote:
      'Fitur konsultasi Zero Waste AI sangat membantu saat saya bingung memilah kemasan makanan pesan-antar di kos. Paket alat makan bambu dan tas belanja organiknya sekarang selalu ada di ransel kerja saya.',
  },
  {
    id: 'ratna',
    name: 'Ratna Wulandari',
    role: 'Guru IPA & Penggerak Bank Sampah',
    city: 'Yogyakarta',
    outcomeMetric: '120+ siswa ikut kelas DIY upcycling',
    quote:
      'Materi edukasi sustainability dan ide pemanfaatan barang bekas di sini sangat runtut dan mudah dipraktikkan. Kami mengadaptasi resep eco-enzyme dan kerajinan botol kaca untuk proyek sekolah bulan lalu.',
  },
];

export const AI_CONSULTATION_TOPICS = [
  {
    number: '01',
    title: 'Audit Sampah Harian Rumah Tangga',
    description: 'Bantu identifikasi jenis sampah terbanyak di rumah Anda dan susun rencana pengurangan bertahap selama 30 hari.',
  },
  {
    number: '02',
    title: 'Ide DIY Pemanfaatan Barang Bekas',
    description: 'Sebutkan barang bekas yang menumpuk di rumah, lalu dapatkan panduan upcycling praktis langkah demi langkah.',
  },
  {
    number: '03',
    title: 'Panduan Kompos & Eco-Enzyme Pemula',
    description: 'Tanya kendala kompos berbau, rasio bahan cokelat-hijau, hingga cara panen pupuk cair di ruang terbatas.',
  },
  {
    number: '04',
    title: 'Rekomendasi Pengganti Ramah Lingkungan',
    description: 'Dapatkan saran substitusi produk harian yang sesuai anggaran tanpa harus membeli barang yang tidak perlu.',
  },
];

export const INSTAGRAM_HIGHLIGHTS = [
  {
    series: 'Tips 5R Harian',
    title: '5 Kebiasaan Belanja Pasar Tradisional Tanpa Kantong Plastik',
    schedule: 'Setiap Senin',
  },
  {
    series: 'Tutorial Upcycling',
    title: 'Ubah Kaus Bekas Menjadi Tas Jaring Buah Tanpa Mesin Jahit',
    schedule: 'Setiap Rabu',
  },
  {
    series: 'Fakta Sustainability',
    title: 'Kenapa Memilah Sampah Organik Menekan Emisi Metana Kota?',
    schedule: 'Setiap Jumat',
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
