export type ReaderSection = {
  id: string;
  number: string;
  title: string;
  arabic: string;
  translation: string;
  source: string;
  paragraphs: string[];
  note?: string;
};

export const readerSections: ReaderSection[] = [
  {
    id: "muqaddimah",
    number: "01",
    title: "Muqaddimah: Manhaj Tarjih",
    arabic: "وَمَا جَعَلَ عَلَيْكُمْ فِي الدِّينِ مِنْ حَرَجٍ",
    translation:
      "Dan Dia tidak menjadikan kesulitan bagi kamu dalam agama. (QS. Al-Hajj: 78)",
    source: "QS. Al-Hajj: 78",
    paragraphs: [
      "Manhaj tarjih adalah cara berpikir yang menempatkan Al-Qur'an dan Sunnah sahihah sebagai rujukan utama, disertai penggunaan akal yang sehat dan pertimbangan kemaslahatan. Ia tidak dimaksudkan untuk mempersulit, tetapi untuk menemukan jalan yang paling dekat dengan maksud syariat.",
      "Dalam praktiknya, tarjih menuntut tiga hal: kejelasan sumber, kejujuran analisis, dan keberanian menyimpulkan. Ketiganya perlu ditopang oleh adab: tidak mencela pendapat yang berbeda, tidak menyembunyikan dalil yang tidak mendukung, dan tidak memaksakan kesimpulan di luar batas pengetahuan.",
      "Buku ini disusun sebagai panduan awal. Pembaca diajak memahami kerangka, bukan sekadar menghafal putusan. Dengan begitu, ketika menghadapi persoalan baru, ia dapat menempuh proses penelusuran yang bertanggung jawab.",
    ],
    note: "Prinsip dasar: mencari kebenaran dengan rendah hati, bukan memenangkan perdebatan.",
  },
  {
    id: "thaharah",
    number: "02",
    title: "Thaharah: Kebersihan sebagai Pondasi",
    arabic: "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ",
    translation:
      "Sesungguhnya Allah menyukai orang-orang yang bertaubat dan menyukai orang-orang yang menyucikan diri. (QS. Al-Baqarah: 222)",
    source: "QS. Al-Baqarah: 222",
    paragraphs: [
      "Thaharah bukan hanya urusan sah atau tidaknya ibadah, tetapi juga ekspresi penghormatan kepada diri, tempat, dan waktu. Islam menempatkan kebersihan sebagai kebutuhan dasar manusia dan bagian dari keimanan.",
      "Air merupakan alat utama bersuci. Ketika air tidak tersedia atau penggunaannya menimbulkan bahaya, syariat memberi jalan tayamum dengan debu yang suci. Kemudahan ini menunjukkan bahwa hukum Islam dibangun di atas kemampuan dan kondisi nyata pemeluknya.",
      "Pembahasan kontemporer tentang sanitasi, air daur ulang, dan produk pembersih perlu dirujuk kepada prinsip-prinsip ini: menghilangkan najis, menjaga kesehatan, dan tidak memberatkan. Fatwa teknis dapat berubah seiring bukti ilmiah, tetapi prinsip kebersihan tetap.",
    ],
  },
  {
    id: "shalat",
    number: "03",
    title: "Shalat dalam Kondisi Khusus",
    arabic: "فَإِنْ خِفْتُمْ فَرِجَالًا أَوْ عَلَىٰ رَكْبٍ",
    translation:
      "Jika kamu dalam keadaan takut, maka shalatlah sambil berjalan atau berkendara. (QS. Al-Baqarah: 239)",
    source: "QS. Al-Baqarah: 239",
    paragraphs: [
      "Shalat adalah kewajiban yang tidak gugur, tetapi bentuk pelaksanaannya dapat menyesuaikan kondisi. Musafir, orang sakit, tenaga kesehatan yang bertugas, dan pekerja dengan jadwal khusus mendapat keringanan yang telah diatur.",
      "Keringanan bukan berarti meninggalkan shalat. Ia adalah cara syariat menjaga agar ibadah tetap terlaksana tanpa menimbulkan bahaya atau kesulitan yang berlebihan. Karena itu, penilaian kondisi perlu dilakukan dengan jujur dan tidak mencari-cari alasan.",
      "Dalam konteks perjalanan modern, jarak dan waktu tempuh bukan satu-satunya ukuran. Perlu dipertimbangkan tujuan perjalanan, durasi menetap, kesempatan menunaikan shalat secara normal, serta kondisi keamanan dan kesehatan.",
    ],
    note: "Rujuk putusan Majelis Tarjih tentang shalat jamak-qashar untuk pembahasan rinci.",
  },
  {
    id: "zakat",
    number: "04",
    title: "Zakat dan Keadilan Sosial",
    arabic: "خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا",
    translation:
      "Ambillah zakat dari harta mereka, guna membersihkan dan menyucikan mereka. (QS. At-Taubah: 103)",
    source: "QS. At-Taubah: 103",
    paragraphs: [
      "Zakat adalah ibadah harta yang sekaligus menjadi instrumen keadilan sosial. Ia tidak hanya memindahkan sebagian kekayaan, tetapi menumbuhkan kesadaran bahwa harta memiliki fungsi sosial dan amanah.",
      "Pengelolaan zakat produktif memungkinkan mustahik memperoleh alat kerja, modal usaha, atau pelatihan yang membantunya keluar dari kesulitan. Namun program seperti ini harus tetap menjaga prinsip kepemilikan, transparansi, dan akuntabilitas.",
      "Lembaga amil bertanggung jawab memastikan penyaluran tepat sasaran, menghindari penumpukan manfaat pada segelintir pihak, dan melaporkan penggunaan dana secara terbuka kepada masyarakat.",
    ],
  },
  {
    id: "muamalah",
    number: "05",
    title: "Muamalah Digital",
    arabic: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ",
    translation:
      "Wahai orang-orang yang beriman, penuhilah akad-akad itu. (QS. Al-Ma'idah: 1)",
    source: "QS. Al-Ma'idah: 1",
    paragraphs: [
      "Perkembangan teknologi melahirkan bentuk-bentuk transaksi baru yang tidak dikenal pada masa awal Islam. Prinsipnya tetap: akad harus jelas, objek harus halal, tidak ada penipuan, dan kedua pihak saling ridha.",
      "Transaksi digital sering kali melibatkan ketidakpastian, data pribadi, dan pihak ketiga. Karena itu, umat perlu bersikap kritis: memahami risiko, membaca ketentuan layanan, dan tidak tergoda oleh keuntungan yang tidak wajar.",
      "Pada persoalan aset digital, Majelis Tarjih menekankan pentingnya kejelasan objek, legalitas, dan dampak sosial. Kesimpulan fikih dapat berbeda sesuai jenis aset dan praktiknya, sehingga rujukan kepada putusan resmi menjadi penting.",
    ],
    note: "Lihat Putusan Tarjih No. 01/TARJIH/2025 untuk kerangka lengkap.",
  },
  {
    id: "adab",
    number: "06",
    title: "Adab Ilmu dan Perbedaan",
    arabic: "وَقُولُوا لِلنَّاسِ حُسْنًا",
    translation: "Dan ucapkanlah kata-kata yang baik kepada manusia. (QS. Al-Baqarah: 83)",
    source: "QS. Al-Baqarah: 83",
    paragraphs: [
      "Ilmu yang bermanfaat menuntut pemiliknya untuk rendah hati. Semakin luas pengetahuan seseorang, semakin ia menyadari batas kemampuannya dan semakin hati-hati dalam berbicara.",
      "Perbedaan pendapat adalah kenyataan dalam tradisi keislaman. Yang perlu dijaga adalah adab: tidak menuduh tanpa bukti, tidak menyederhanakan pandangan lawan, dan tidak menjadikan perbedaan sebagai alasan permusuhan.",
      "Dalam forum tarjih, perbedaan diselesaikan melalui musyawarah dan penelusuran dalil. Keputusan yang diambil mengikat secara organisatoris, tetapi tetap membuka ruang kajian ulang bila muncul bukti baru yang lebih kuat.",
    ],
    note: "Adab berbeda pendapat adalah bagian dari kesalehan, bukan pelengkap yang bisa diabaikan.",
  },
];

export function findReaderSection(id: string): ReaderSection | undefined {
  return readerSections.find((section) => section.id === id);
}
