export type Availability = "Tersedia" | "Terbatas" | "Dipinjam" | "Dipesan";

export type CoverTheme = {
  gradient: string;
  accent: string;
  ink: string;
  pattern: "star" | "arch" | "grid" | "wave";
};

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  publisher: string;
  year: number;
  category: string;
  ddc: string;
  pages: number;
  language: string;
  edition: string;
  isbn: string;
  status: Availability;
  copiesTotal: number;
  copiesAvailable: number;
  rating: number;
  reviews: number;
  description: string;
  summary: string[];
  tags: string[];
  featured?: boolean;
  khazanah?: boolean;
  cover: CoverTheme;
  arabic?: {
    text: string;
    translation: string;
    source: string;
  };
};

export type Decision = {
  id: string;
  number: string;
  title: string;
  arabicTitle: string;
  topic: string;
  year: number;
  date: string;
  type: "Fatwa" | "Putusan" | "Maklumat";
  pages: number;
  summary: string;
  tags: string[];
  fileSize: string;
};

export const coverThemes: Record<string, CoverTheme> = {
  emerald: {
    gradient:
      "bg-gradient-to-br from-[#0f766e] via-[#0b5f59] to-[#083f3b]",
    accent: "text-[#ffe08e]",
    ink: "text-white",
    pattern: "star",
  },
  gold: {
    gradient:
      "bg-gradient-to-br from-[#d4af37] via-[#b48f1f] to-[#6f5406]",
    accent: "text-[#fff7d6]",
    ink: "text-white",
    pattern: "arch",
  },
  midnight: {
    gradient:
      "bg-gradient-to-br from-[#283044] via-[#1b2338] to-[#101626]",
    accent: "text-[#80d5cb]",
    ink: "text-white",
    pattern: "grid",
  },
  sand: {
    gradient:
      "bg-gradient-to-br from-[#f4e6c8] via-[#e7d2a4] to-[#c7a96b]",
    accent: "text-[#6f5406]",
    ink: "text-[#3b2d08]",
    pattern: "wave",
  },
  teal: {
    gradient:
      "bg-gradient-to-br from-[#14b8a6] via-[#0d9488] to-[#0f766e]",
    accent: "text-[#d1fae5]",
    ink: "text-white",
    pattern: "arch",
  },
  maroon: {
    gradient:
      "bg-gradient-to-br from-[#7f2d3a] via-[#5d1f2a] to-[#3d131b]",
    accent: "text-[#ffe08e]",
    ink: "text-white",
    pattern: "star",
  },
  forest: {
    gradient:
      "bg-gradient-to-br from-[#365314] via-[#28420c] to-[#172806]",
    accent: "text-[#d9f99d]",
    ink: "text-white",
    pattern: "grid",
  },
  slate: {
    gradient:
      "bg-gradient-to-br from-[#475569] via-[#334155] to-[#1e293b]",
    accent: "text-[#a5f3fc]",
    ink: "text-white",
    pattern: "wave",
  },
};

export const categories = [
  { name: "Tafsir", icon: "menu_book", tint: "bg-primary-subtle text-primary" },
  { name: "Hadis", icon: "auto_stories", tint: "bg-[#eef2ff] text-[#4338ca]" },
  { name: "Fiqih", icon: "gavel", tint: "bg-success-container text-on-success-container" },
  { name: "Tarjih", icon: "verified", tint: "bg-warning-container text-on-warning-container" },
  { name: "Sejarah", icon: "history_edu", tint: "bg-[#fdf2f8] text-[#9d174d]" },
  { name: "Pendidikan", icon: "school", tint: "bg-[#ecfeff] text-[#0e7490]" },
  { name: "Akidah", icon: "brightness_7", tint: "bg-[#f5f3ff] text-[#6d28d9]" },
  { name: "Khazanah", icon: "workspace_premium", tint: "bg-[#fef9c3] text-[#854d0e]" },
  { name: "Jurnal", icon: "science", tint: "bg-[#f0fdf4] text-[#15803d]" },
  { name: "Ibadah", icon: "mosque", tint: "bg-[#fef2f2] text-[#b91c1c]" },
];

export const books: Book[] = [
  {
    slug: "fiqih-tarjih-kontemporer",
    title: "Fiqih Tarjih Kontemporer",
    subtitle: "Panduan hukum Islam untuk persoalan kehidupan masa kini",
    author: "Majelis Tarjih dan Tajdid PDM",
    publisher: "Suara Muhammadiyah",
    year: 2024,
    category: "Tarjih",
    ddc: "297.14",
    pages: 486,
    language: "Indonesia & Arab",
    edition: "Cetakan ke-3",
    isbn: "978-602-1234-01-7",
    status: "Tersedia",
    copiesTotal: 6,
    copiesAvailable: 4,
    rating: 4.9,
    reviews: 128,
    description:
      "Kompilasi putusan dan pembahasan Majelis Tarjih yang disusun untuk menjawab persoalan kontemporer dengan metodologi tarjih yang terbuka, kontekstual, dan bertanggung jawab.",
    summary: [
      "Buku ini menghimpun pembahasan fikih kontemporer yang dikaji melalui manhaj tarjih Muhammadiyah: merujuk langsung pada Al-Qur'an dan Sunnah sahihah, menggunakan akal sehat, serta mempertimbangkan kemaslahatan umat.",
      "Setiap bab dibuka dengan kerangka dalil, dilanjutkan dengan analisis masalah, dan ditutup dengan kesimpulan praktis. Bahasa yang dipakai sengaja dibuat tenang dan terukur agar dapat dibaca oleh anggota persyarikatan dari berbagai latar pendidikan.",
      "Edisi ini memuat pembaruan pada bagian muamalah digital, fikih wakaf produktif, serta panduan ibadah bagi musafir dan tenaga kesehatan.",
    ],
    tags: ["Tarjih", "Fikih", "Kontemporer"],
    featured: true,
    cover: coverThemes.emerald,
    arabic: {
      text: "وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ",
      translation:
        "Dan Dia tidak menjadikan kesulitan bagi kamu dalam agama.",
      source: "QS. Al-Hajj: 78",
    },
  },
  {
    slug: "tafsir-al-quran-tematik",
    title: "Tafsir Al-Qur'an Tematik",
    subtitle: "Menghadirkan pesan wahyu dalam kehidupan berjamaah",
    author: "Dr. H. Syamsul Anwar",
    publisher: "Majelis Tarjih dan Tajdid PDM",
    year: 2023,
    category: "Tafsir",
    ddc: "297.122",
    pages: 612,
    language: "Indonesia",
    edition: "Cetakan ke-2",
    isbn: "978-602-1234-02-4",
    status: "Tersedia",
    copiesTotal: 8,
    copiesAvailable: 5,
    rating: 4.8,
    reviews: 96,
    description:
      "Penafsiran tematik atas ayat-ayat pilihan yang membahas keimanan, ilmu, keadilan sosial, dan etika bermasyarakat dengan pendekatan yang mudah dipahami.",
    summary: [
      "Tafsir ini disusun untuk pembaca yang ingin memahami Al-Qur'an secara utuh, bukan sekadar mengutip ayat secara terpisah. Setiap tema dijelaskan melalui asbabun nuzul, munasabah, dan pandangan para mufasir.",
      "Penulis menempatkan ayat dalam konteks Indonesia modern tanpa kehilangan prinsip-prinsip tafsir klasik. Cocok untuk pengajian, kajian kader, dan bahan khutbah.",
    ],
    tags: ["Tafsir", "Al-Qur'an", "Tematik"],
    featured: true,
    cover: coverThemes.midnight,
    arabic: {
      text: "وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّذَّكِرٍ",
      translation:
        "Dan sesungguhnya telah Kami mudahkan Al-Qur'an untuk pelajaran, maka adakah orang yang mengambil pelajaran?",
      source: "QS. Al-Qamar: 17",
    },
  },
  {
    slug: "risalah-islam-berkemajuan",
    title: "Risalah Islam Berkemajuan",
    subtitle: "Akar teologis dan arah gerakan Muhammadiyah",
    author: "Arsip Persyarikatan Muhammadiyah",
    publisher: "Pustaka Pimpinan Daerah",
    year: 2022,
    category: "Khazanah",
    ddc: "297.6",
    pages: 328,
    language: "Indonesia",
    edition: "Edisi khusus",
    isbn: "978-602-1234-03-1",
    status: "Terbatas",
    copiesTotal: 2,
    copiesAvailable: 1,
    rating: 4.7,
    reviews: 74,
    description:
      "Kumpulan dokumen dan risalah yang merekam perkembangan pemikiran Islam berkemajuan dalam tubuh Persyarikatan Muhammadiyah.",
    summary: [
      "Buku ini menghimpun naskah-naskah penting, mulai dari mukadimah anggaran dasar hingga risalah-risalah pembaruan yang jarang ditemukan dalam satu terbitan.",
      "Setiap dokumen diberi pengantar historis dan catatan editorial sehingga pembaca dapat memahami konteks kelahirannya, bukan hanya teksnya.",
    ],
    tags: ["Khazanah", "Risalah", "Persyarikatan"],
    featured: true,
    khazanah: true,
    cover: coverThemes.gold,
    arabic: {
      text: "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا",
      translation:
        "Dan berpegang teguhlah kamu semuanya pada tali Allah, dan janganlah kamu bercerai berai.",
      source: "QS. Ali 'Imran: 103",
    },
  },
  {
    slug: "satu-abad-muhammadiyah",
    title: "Satu Abad Muhammadiyah Beramal",
    subtitle: "Rekam jejak dakwah, pendidikan, dan kesehatan",
    author: "Pustaka Pimpinan Daerah",
    publisher: "Suara Muhammadiyah",
    year: 2021,
    category: "Sejarah",
    ddc: "297.65",
    pages: 540,
    language: "Indonesia",
    edition: "Cetakan ke-1",
    isbn: "978-602-1234-04-8",
    status: "Tersedia",
    copiesTotal: 5,
    copiesAvailable: 3,
    rating: 4.8,
    reviews: 88,
    description:
      "Potret perjalanan seratus tahun Muhammadiyah dari ruang pengajian sederhana menjadi gerakan sosial-keagamaan yang melayani umat di berbagai bidang.",
    summary: [
      "Disusun dari arsip, wawancara, dan dokumen resmi, buku ini menempatkan sejarah Muhammadiyah sebagai sejarah kerja nyata: sekolah, rumah sakit, panti asuhan, dan majelis-majelis yang menyertai kehidupan warga.",
      "Foto-foto arsip dan catatan kronologis membantu pembaca menelusuri jejak Persyarikatan di tingkat pusat hingga daerah.",
    ],
    tags: ["Sejarah", "Satu Abad", "Arsip"],
    featured: false,
    cover: coverThemes.slate,
    arabic: {
      text: "وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ",
      translation:
        "Dan katakanlah, 'Bekerjalah kamu, maka Allah akan melihat pekerjaanmu.'",
      source: "QS. At-Taubah: 105",
    },
  },
  {
    slug: "hadis-tarjih-pilihan",
    title: "Hadis Tarjih Pilihan",
    subtitle: "Kompilasi hadis sahih untuk kajian keagamaan",
    author: "Tim Kajian Hadis PDM",
    publisher: "Majelis Tarjih dan Tajdid PDM",
    year: 2024,
    category: "Hadis",
    ddc: "297.124",
    pages: 412,
    language: "Indonesia & Arab",
    edition: "Cetakan ke-2",
    isbn: "978-602-1234-05-5",
    status: "Dipinjam",
    copiesTotal: 4,
    copiesAvailable: 0,
    rating: 4.6,
    reviews: 59,
    description:
      "Kompilasi hadis pilihan yang disertai takhrij singkat, terjemahan, dan catatan konteks untuk memudahkan pembaca memahami pesan hadis secara utuh.",
    summary: [
      "Setiap hadis dilengkapi informasi sumber, derajat, dan catatan pemahaman. Buku ini dirancang sebagai pendamping kajian, bukan pengganti kitab hadis utama.",
      "Pembaca akan menemukan tema akhlak, ibadah, muamalah, dan kepemimpinan yang disusun secara tematis.",
    ],
    tags: ["Hadis", "Takhrij", "Kajian"],
    featured: false,
    cover: coverThemes.forest,
    arabic: {
      text: "إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ",
      translation:
        "Sesungguhnya aku diutus untuk menyempurnakan akhlak yang mulia.",
      source: "HR. Ahmad",
    },
  },
  {
    slug: "akidah-islam-berkemajuan",
    title: "Akidah Islam Berkemajuan",
    subtitle: "Iman yang hidup dan berdampak",
    author: "Dr. H. Haedar Nashir",
    publisher: "Suara Muhammadiyah",
    year: 2023,
    category: "Akidah",
    ddc: "297.2",
    pages: 288,
    language: "Indonesia",
    edition: "Cetakan ke-4",
    isbn: "978-602-1234-06-2",
    status: "Tersedia",
    copiesTotal: 7,
    copiesAvailable: 4,
    rating: 4.7,
    reviews: 67,
    description:
      "Uraian tentang akidah Islam yang tidak berhenti pada keyakinan, tetapi bergerak menjadi amal, ilmu, dan tanggung jawab sosial.",
    summary: [
      "Buku ini mengajak pembaca memahami tauhid sebagai fondasi gerakan: keyakinan yang melahirkan keberanian berbuat baik, keterbukaan berpikir, dan kepedulian pada sesama.",
      "Ditulis dengan bahasa reflektif, cocok untuk kader, guru, dan siapa pun yang ingin menata kembali orientasi keimanannya.",
    ],
    tags: ["Akidah", "Tauhid", "Kader"],
    featured: true,
    cover: coverThemes.teal,
    arabic: {
      text: "فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ",
      translation:
        "Maka ketahuilah, bahwa tidak ada tuhan selain Allah.",
      source: "QS. Muhammad: 19",
    },
  },
  {
    slug: "pendidikan-muhammadiyah",
    title: "Pendidikan Muhammadiyah",
    subtitle: "Risalah dan praktik pembaruan pendidikan",
    author: "Prof. Dr. Abdul Mu'ti",
    publisher: "Majelis Dikdasmen PDM",
    year: 2022,
    category: "Pendidikan",
    ddc: "297.07",
    pages: 356,
    language: "Indonesia",
    edition: "Cetakan ke-1",
    isbn: "978-602-1234-07-9",
    status: "Tersedia",
    copiesTotal: 5,
    copiesAvailable: 2,
    rating: 4.6,
    reviews: 51,
    description:
      "Refleksi dan panduan tentang pendidikan yang memadukan keimanan, ilmu, dan karakter berkemajuan dalam ekosistem sekolah Muhammadiyah.",
    summary: [
      "Buku ini membahas kurikulum, kepemimpinan sekolah, dan relasi guru-murid sebagai bagian dari amal usaha pendidikan Muhammadiyah.",
      "Setiap bab ditutup dengan pertanyaan refleksi yang dapat digunakan dalam forum guru dan musyawarah majelis.",
    ],
    tags: ["Pendidikan", "Karakter", "Sekolah"],
    featured: false,
    cover: coverThemes.sand,
    arabic: {
      text: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ",
      translation:
        "Allah akan mengangkat derajat orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu beberapa derajat.",
      source: "QS. Al-Mujadilah: 11",
    },
  },
  {
    slug: "sirah-nabi-kepemimpinan",
    title: "Sirah Nabi: Teladan Kepemimpinan",
    subtitle: "Membaca perjalanan Rasulullah saw. sebagai pemimpin umat",
    author: "Tim Pustaka Tarjih",
    publisher: "Pustaka Pimpinan Daerah",
    year: 2022,
    category: "Sejarah",
    ddc: "297.63",
    pages: 448,
    language: "Indonesia",
    edition: "Cetakan ke-2",
    isbn: "978-602-1234-08-6",
    status: "Tersedia",
    copiesTotal: 6,
    copiesAvailable: 3,
    rating: 4.9,
    reviews: 112,
    description:
      "Kisah perjalanan Rasulullah saw. yang dituturkan dengan fokus pada nilai kepemimpinan, kesabaran, dan pembangunan masyarakat madani.",
    summary: [
      "Buku ini tidak hanya menceritakan peristiwa, tetapi menarik pelajaran kepemimpinan dari setiap fase kehidupan Rasulullah saw.",
      "Dilengkapi peta kronologi, daftar tokoh, dan catatan sumber yang memudahkan pembaca menelusuri rujukan.",
    ],
    tags: ["Sirah", "Kepemimpinan", "Sejarah"],
    featured: false,
    cover: coverThemes.maroon,
    arabic: {
      text: "لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ",
      translation:
        "Sungguh, telah ada pada diri Rasulullah itu suri teladan yang baik bagimu.",
      source: "QS. Al-Ahzab: 21",
    },
  },
  {
    slug: "fikih-wakaf-produktif",
    title: "Fikih Wakaf Produktif",
    subtitle: "Mengelola aset umat untuk kemaslahatan berkelanjutan",
    author: "Majelis Ekonomi PDM",
    publisher: "Majelis Ekonomi PDM",
    year: 2023,
    category: "Fiqih",
    ddc: "297.273",
    pages: 264,
    language: "Indonesia",
    edition: "Cetakan ke-1",
    isbn: "978-602-1234-09-3",
    status: "Tersedia",
    copiesTotal: 4,
    copiesAvailable: 1,
    rating: 4.5,
    reviews: 38,
    description:
      "Panduan fikih dan tata kelola wakaf produktif, dari akad, peruntukan, hingga pelaporan agar aset umat benar-benar memberi manfaat.",
    summary: [
      "Buku ini menjembatani pembahasan fikih klasik dengan praktik pengelolaan wakaf di tingkat cabang dan amal usaha.",
      "Dilengkapi contoh perhitungan, format laporan sederhana, dan daftar pertanyaan yang sering muncul dari nazir.",
    ],
    tags: ["Wakaf", "Ekonomi", "Filantropi"],
    featured: false,
    cover: coverThemes.gold,
    arabic: {
      text: "لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ",
      translation:
        "Kamu tidak akan memperoleh kebajikan sebelum kamu menginfakkan sebagian harta yang kamu cintai.",
      source: "QS. Ali 'Imran: 92",
    },
  },
  {
    slug: "jurnal-tarjih-vol-12",
    title: "Jurnal Tarjih Vol. 12",
    subtitle: "Pengembangan pemikiran dan studi keislaman",
    author: "Lembaga Litbang PDM",
    publisher: "Lembaga Litbang PDM",
    year: 2025,
    category: "Jurnal",
    ddc: "297.05",
    pages: 180,
    language: "Indonesia",
    edition: "Volume 12",
    isbn: "2580-1234",
    status: "Tersedia",
    copiesTotal: 3,
    copiesAvailable: 3,
    rating: 4.4,
    reviews: 22,
    description:
      "Kumpulan artikel ilmiah tentang metodologi tarjih, pendidikan Islam, ekonomi syariah, dan isu-isu keumatan kontemporer.",
    summary: [
      "Terbitan ini memuat delapan artikel yang telah melalui telaah sejawat, ditulis oleh peneliti dan dosen dari berbagai amal usaha Muhammadiyah.",
      "Tersedia versi digital untuk anggota dan versi cetak terbatas di ruang baca PDM.",
    ],
    tags: ["Jurnal", "Riset", "Akademik"],
    featured: false,
    cover: coverThemes.midnight,
    arabic: {
      text: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
      translation:
        "Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan.",
      source: "QS. Al-'Alaq: 1",
    },
  },
  {
    slug: "doa-dzikir-harian",
    title: "Doa & Dzikir Harian",
    subtitle: "Panduan ibadah dan ketenangan jiwa",
    author: "Tim Bimbingan Rohani",
    publisher: "Suara Muhammadiyah",
    year: 2024,
    category: "Ibadah",
    ddc: "297.382",
    pages: 192,
    language: "Indonesia & Arab",
    edition: "Cetakan ke-5",
    isbn: "978-602-1234-11-6",
    status: "Dipinjam",
    copiesTotal: 10,
    copiesAvailable: 0,
    rating: 4.8,
    reviews: 145,
    description:
      "Kumpulan doa dan dzikir harian dengan teks Arab, transliterasi, terjemahan, serta catatan singkat tentang keutamaannya.",
    summary: [
      "Disusun mengikuti ritme hari: pagi, siang, sore, malam, dan kesempatan-kesempatan khusus.",
      "Cocok untuk dibaca perorangan maupun digunakan dalam pembinaan rohani keluarga.",
    ],
    tags: ["Doa", "Dzikir", "Ibadah"],
    featured: false,
    cover: coverThemes.emerald,
    arabic: {
      text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
      translation:
        "Ingatlah, hanya dengan mengingat Allah hati menjadi tenang.",
      source: "QS. Ar-Ra'd: 28",
    },
  },
  {
    slug: "manuskrip-ulama-pdm",
    title: "Manuskrip Ulama PDM",
    subtitle: "Katalog khazanah naskah dan arsip keulamaan",
    author: "Bidang Arsip PDM",
    publisher: "Bidang Arsip PDM",
    year: 2025,
    category: "Khazanah",
    ddc: "091",
    pages: 220,
    language: "Indonesia & Arab",
    edition: "Edisi terbatas",
    isbn: "978-602-1234-12-3",
    status: "Terbatas",
    copiesTotal: 1,
    copiesAvailable: 1,
    rating: 4.9,
    reviews: 31,
    description:
      "Katalog naskah, surat, dan arsip ulama di lingkungan Pimpinan Daerah Muhammadiyah yang telah didigitalkan dan diverifikasi.",
    summary: [
      "Buku ini memuat deskripsi fisik naskah, ringkasan isi, kondisi konservasi, dan tautan ke reprografi digital yang dapat diakses secara terbatas.",
      "Menjadi pintu masuk bagi peneliti yang ingin menelusuri jejak pemikiran ulama dan sejarah Persyarikatan di daerah.",
    ],
    tags: ["Manuskrip", "Arsip", "Khazanah"],
    featured: true,
    khazanah: true,
    cover: coverThemes.sand,
    arabic: {
      text: "الْعِلْمُ نُورٌ يُضِيءُ طَرِيقَ صَاحِبِهِ",
      translation:
        "Ilmu adalah cahaya yang menerangi jalan pemiliknya.",
      source: "Kata hikmah",
    },
  },
];

export const decisions: Decision[] = [
  {
    id: "tarjih-01-2025",
    number: "01/TARJIH/2025",
    title: "Hukum Transaksi Digital dan Mata Uang Kripto",
    arabicTitle: "الْحُكْمُ فِي الْمُعَامَلَاتِ الرَّقْمِيَّةِ وَالْعُمْلَاتِ الْمُشَفَّرَةِ",
    topic: "Ekonomi",
    year: 2025,
    date: "14 Februari 2025",
    type: "Putusan",
    pages: 32,
    summary:
      "Panduan bermuamalah dengan aset digital, uang elektronik, dan mata uang kripto dengan menimbang kejelasan akad, risiko, dan kemaslahatan.",
    tags: ["Muamalah", "Digital", "Ekonomi"],
    fileSize: "1,8 MB",
  },
  {
    id: "tarjih-04-2024",
    number: "04/TARJIH/2024",
    title: "Panduan Shalat Jamak dan Qashar bagi Musafir",
    arabicTitle: "أَحْكَامُ الْجَمْعِ وَالْقَصْرِ لِلْمُسَافِرِ",
    topic: "Ibadah",
    year: 2024,
    date: "22 November 2024",
    type: "Putusan",
    pages: 24,
    summary:
      "Ketentuan jarak tempuh, durasi mukim, dan tata cara shalat jamak-qashar dalam perjalanan modern, termasuk perjalanan kerja dan ibadah.",
    tags: ["Ibadah", "Musafir", "Shalat"],
    fileSize: "1,2 MB",
  },
  {
    id: "tarjih-12-2024",
    number: "12/TARJIH/2024",
    title: "Etika Bermedia Sosial dalam Perspektif Islam",
    arabicTitle: "أَخْلَاقُ التَّوَاصُلِ الرَّقْمِيِّ فِي ضَوْءِ الْإِسْلَامِ",
    topic: "Muamalah",
    year: 2024,
    date: "8 Agustus 2024",
    type: "Fatwa",
    pages: 18,
    summary:
      "Prinsip tabayun, menjaga amanah informasi, menghindari ujaran kebencian, dan adab berinteraksi di ruang digital.",
    tags: ["Media Sosial", "Akhlak", "Digital"],
    fileSize: "980 KB",
  },
  {
    id: "tarjih-07-2023",
    number: "07/TARJIH/2023",
    title: "Hukum Vaksinasi dan Ikhtiar Kesehatan",
    arabicTitle: "الْحُكْمُ فِي التَّطْعِيمِ وَالْعِنَايَةِ بِالصِّحَّةِ",
    topic: "Kesehatan",
    year: 2023,
    date: "19 Mei 2023",
    type: "Putusan",
    pages: 28,
    summary:
      "Kajian fikih tentang vaksinasi sebagai ikhtiar menjaga kesehatan diri dan masyarakat, serta kewajiban menaati kebijakan yang maslahat.",
    tags: ["Kesehatan", "Vaksin", "Ikhtiar"],
    fileSize: "1,5 MB",
  },
  {
    id: "tarjih-03-2023",
    number: "03/TARJIH/2023",
    title: "Pengelolaan Zakat Produktif",
    arabicTitle: "إِدَارَةُ الزَّكَاةِ الْإِنْتَاجِيَّةِ",
    topic: "Ekonomi",
    year: 2023,
    date: "11 Maret 2023",
    type: "Fatwa",
    pages: 21,
    summary:
      "Tata cara menyalurkan zakat dalam bentuk modal usaha, alat kerja, dan program pemberdayaan tanpa mengurangi hak mustahik.",
    tags: ["Zakat", "Ekonomi", "Pemberdayaan"],
    fileSize: "1,1 MB",
  },
  {
    id: "pdm-02-2025",
    number: "02/PDM/2025",
    title: "Panduan Literasi Digital Warga Persyarikatan",
    arabicTitle: "دَلِيلُ الْمَعْرِفَةِ الرَّقْمِيَّةِ لِأَعْضَاءِ الْجَمْعِيَّةِ",
    topic: "Pendidikan",
    year: 2025,
    date: "30 Januari 2025",
    type: "Maklumat",
    pages: 16,
    summary:
      "Rekomendasi pemanfaatan perpustakaan digital, verifikasi informasi, dan penguatan literasi keluarga di lingkungan Persyarikatan.",
    tags: ["Literasi", "Digital", "Pendidikan"],
    fileSize: "860 KB",
  },
];

export const featuredBooks = books.filter((book) => book.featured);

export const khazanahBooks = books.filter((book) => book.khazanah);

export function findBook(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function countCategory(name: string): number {
  return books.filter((book) => book.category === name).length;
}
