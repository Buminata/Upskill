interface CourseData {
  id: number;
  category: string;
  details: Details[];
}
interface Details {
  id: number;
  heading: string;
  title: string;
  description: string;
  hours: string;
  fee: string;
  level: string;
  btn: string;
  KHDA: string;
  label: string;
}

export const courseSectionData: CourseData[] = [
  {
    id: 1,
    category: "Semua",
    details: [
      {
        id: 1,
        heading: "Kursus",
        title: "Desain UX/UI",
        description:
          "Dapatkan pemahaman mendalam tentang teknologi web penting dan jadilah spesialis UX/UI. Pelajari cara membuat desain interaktif yang responsif di semua perangkat.",
        hours: "8",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 2,
        heading: "Kursus",
        title: "Pengembangan Front-End",
        description:
          "Pahami teknologi web modern dan jadilah spesialis front-end. Pelajari cara membuat halaman web interaktif menggunakan React dan framework terbaru.",
        hours: "10",
        fee: "3.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 3,
        heading: "Kursus",
        title: "Pengembangan Back-End",
        description:
          "Kuasai sisi server dengan Node.js dan database. Pelajari cara membangun API yang kuat dan mengelola data aplikasi secara efisien.",
        hours: "20",
        fee: "1.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 4,
        heading: "Kursus",
        title: "Dasar Blockchain",
        description:
          "Pelajari konsep dasar teknologi blockchain dan smart contracts. Persiapkan diri Anda untuk masa depan teknologi desentralisasi.",
        hours: "8",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 5,
        heading: "Kursus",
        title: "Analitik Data",
        description:
          "Pelajari cara mengolah dan memvisualisasikan data untuk mengambil keputusan bisnis yang cerdas menggunakan Python dan alat modern lainnya.",
        hours: "20",
        fee: "3.000.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 6,
        heading: "Kursus",
        title: "Kecerdasan Buatan (AI)",
        description:
          "Pelajari dasar-dasar AI dan machine learning. Pahami bagaimana teknologi ini mengubah dunia industri saat ini.",
        hours: "20",
        fee: "4.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 7,
        heading: "Bootcamp",
        title: "Bootcamp Pengembangan Full-Stack",
        description:
          "Program intensif untuk menguasai pengembangan frontend dan backend dalam satu paket. Siap kerja hanya dalam beberapa bulan.",
        hours: "12",
        fee: "7.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 8,
        heading: "Bootcamp",
        title: "Bootcamp Dasar Python",
        description:
          "Pelajari pemrograman Python secara mendalam dari nol hingga tingkat mahir melalui proyek nyata dan bimbingan mentor.",
        hours: "8",
        fee: "3.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 9,
        heading: "Bootcamp",
        title: "Bootcamp Pengembangan Mobile",
        description:
          "Kembangkan aplikasi mobile untuk Android dan iOS menggunakan teknologi cross-platform terbaru seperti React Native.",
        hours: "10",
        fee: "5.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
    ],
  },
  {
    id: 2,
    category: "Bootcamp Intensif",
    details: [
      {
        id: 1,
        heading: "Bootcamp",
        title: "Bootcamp Pengembangan Full-Stack",
        description:
          "Program intensif untuk menguasai pengembangan frontend dan backend dalam satu paket. Siap kerja hanya dalam beberapa bulan.",
        hours: "12",
        fee: "7.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 2,
        heading: "Bootcamp",
        title: "Bootcamp Dasar Python",
        description:
          "Pelajari pemrograman Python secara mendalam dari nol hingga tingkat mahir melalui proyek nyata dan bimbingan mentor.",
        hours: "8",
        fee: "3.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 3,
        heading: "Bootcamp",
        title: "Bootcamp Pengembangan Mobile",
        description:
          "Kembangkan aplikasi mobile untuk Android dan iOS menggunakan teknologi cross-platform terbaru seperti React Native.",
        hours: "10",
        fee: "5.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
    ],
  },
  {
    id: 3,
    category: "Kursus Akhir Pekan",
    details: [
      {
        id: 1,
        heading: "Kursus",
        title: "Desain UX/UI Akhir Pekan",
        description:
          "Tingkatkan keterampilan desain Anda tanpa mengganggu jadwal kerja mingguan Anda. Kelas intensif setiap Sabtu dan Minggu.",
        hours: "8",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 2,
        heading: "Kursus",
        title: "Frontend React Akhir Pekan",
        description:
          "Kuasai React JS di akhir pekan. Belajar membuat aplikasi web modern dengan bimbingan praktisi ahli.",
        hours: "10",
        fee: "3.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 3,
        heading: "Kursus",
        title: "Backend Node.js Akhir Pekan",
        description:
          "Pelajari pengembangan sisi server menggunakan Node.js. Cocok bagi profesional yang ingin memperluas keahlian mereka.",
        hours: "20",
        fee: "4.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 4,
        heading: "Kursus",
        title: "Dasar Blockchain Akhir Pekan",
        description:
          "Pelajari konsep dasar teknologi blockchain dan smart contracts. Persiapkan diri Anda untuk masa depan teknologi desentralisasi.",
        hours: "8",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 5,
        heading: "Kursus",
        title: "Analitik Data Akhir Pekan",
        description:
          "Pelajari cara mengolah dan memvisualisasikan data untuk mengambil keputusan bisnis yang cerdas menggunakan Python dan alat modern lainnya.",
        hours: "20",
        fee: "3.000.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 6,
        heading: "Kursus",
        title: "Dasar Python Akhir Pekan",
        description:
          "Pelajari pemrograman Python secara mendalam dari nol hingga tingkat mahir melalui proyek nyata dan bimbingan mentor.",
        hours: "10",
        fee: "3.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
    ],
  },
  {
    id: 4,
    category: "Kelas Anak-anak",
    details: [
      {
        id: 1,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        description:
          "Memperkenalkan konsep logika pemrograman kepada anak-anak melalui cara yang menyenangkan dan interaktif.",
        hours: "12",
        fee: "1.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 2,
        heading: "Anak",
        title: "Bootcamp Gamer Muda",
        description:
          "Belajar membuat game sendiri dan pahami mekanisme di balik permainan favorit Anda menggunakan alat yang ramah anak.",
        hours: "8",
        fee: "1.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
      {
        id: 3,
        heading: "Anak",
        title: "Katalog Kelas Anak Lengkap",
        description:
          "Jelajahi berbagai pilihan kelas teknologi lainnya khusus untuk anak usia 7-15 tahun.",
        hours: "10",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN TATAP MUKA",
      },
    ],
  },
];

export const OnlineCourseSectionData: CourseData[] = [
  {
    id: 1,
    category: "Semua",
    details: [
      {
        id: 1,
        heading: "Kursus",
        title: "Desain UX/UI Live",
        description:
          "Belajar desain UX/UI secara interaktif melalui sesi live online dengan instruktur ahli.",
        hours: "8",
        fee: "1.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 2,
        heading: "Kursus",
        title: "Pengembangan Frontend Live",
        description:
          "Kuasai React dan teknologi web modern melalui sesi live coding dan diskusi langsung.",
        hours: "10",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 3,
        heading: "Kursus",
        title: "Pengembangan Backend Live",
        description:
          "Bangun API dan kelola database secara live dengan panduan instruktur profesional.",
        hours: "20",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 4,
        heading: "Kursus",
        title: "Dasar Blockchain Live",
        description:
          "Diskusi interaktif tentang masa depan blockchain dan implementasi smart contracts secara live.",
        hours: "8",
        fee: "1.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 5,
        heading: "Kursus",
        title: "Back-End Lanjutan Live",
        description:
          "Optimalkan performa aplikasi dan pelajari arsitektur mikroservis dalam sesi live intensif.",
        hours: "20",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 6,
        heading: "Kursus",
        title: "Node.js Live",
        description:
          "Kuasai runtime JavaScript terpopuler untuk sisi server melalui pembelajaran live yang interaktif.",
        hours: "20",
        fee: "1.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 7,
        heading: "Bootcamp",
        title: "Bootcamp Full-Stack Live",
        description:
          "Transformasi karir Anda menjadi pengembang full-stack melalui program live bootcamp yang komprehensif.",
        hours: "12",
        fee: "5.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 8,
        heading: "Bootcamp",
        title: "Bootcamp Python Live",
        description:
          "Belajar Python secara live dengan studi kasus dunia nyata dan bimbingan mentor berpengalaman.",
        hours: "8",
        fee: "2.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
      {
        id: 9,
        heading: "Bootcamp",
        title: "Bootcamp Backend Live",
        description:
          "Fokus pada pengembangan infrastruktur backend yang skalabel melalui sesi live interaktif.",
        hours: "10",
        fee: "3.500.000",
        level: "Pemula",
        btn: "Jelajahi Kursus",
        KHDA: "Sertifikat",
        label: "PEMBELAJARAN LIVE",
      },
    ],
  },
];
