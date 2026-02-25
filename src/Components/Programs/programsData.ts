interface Career {
  title: string;
  description: string;
}

interface Program {
  title: string;
  description: string;
  skills: string[];
  careersHeading: string;
  careers: Career[];
}

export const programs: Program[] = [
  {
    title: "Pengembangan Frontend",
    description: "Pelajari teknologi dan framework frontend modern. ",
    skills: [
      "HTML, CSS, dan JavaScript",
      "React.js & Next.js",
      "Vue.js & Nuxt.js",
      "Optimasi Performa",
    ],
    careersHeading: "Karir yang Berkembang di Pengembangan Frontend Modern",
    careers: [
      {
        title: "Frontend Developer",
        description:
          "Sebagai Frontend Developer, Anda akan membuat antarmuka pengguna yang responsif dan menarik, memastikan interaksi pengguna yang mulus di berbagai perangkat dan platform.",
      },
    ],
  },
  {
    title: "Pengembangan Backend",
    description: "Kuasai seni teknologi pengembangan sisi server. ",
    skills: [
      "Node.js & Express.js",
      "Django & Flask",
      "Manajemen Database (SQL & NoSQL)",
      "RESTful APIs & GraphQL",
    ],
    careersHeading: "Berbagai Peluang Karir dengan Permintaan Tinggi di Backend",
    careers: [
      {
        title: "Backend Developer",
        description:
          "Sebagai Backend Developer, Anda akan merancang dan mengembangkan aplikasi sisi server yang kuat, mengelola database, dan memastikan ketersediaan serta keamanan layanan web yang tinggi.",
      },
    ],
  },
  {
    title: "Desain UI/UX",
    description: "Persiapkan Karir dengan Keterampilan Desain UX/UI di Figma. ",
    skills: [
      "Kuasai Figma untuk UX/UI",
      "Keterampilan Wireframing dan Prototyping",
      "Fokus pada Desain yang Mudah Diakses",
      "Riset dan Pengujian Berpusat pada Pengguna",
    ],
    careersHeading:
      "Jalur Karir Menarik yang Dapat Anda Kejar dengan Keahlian Desain UX/UI",
    careers: [
      {
        title: "Senior UX/UI Expert",
        description:
          "Sebagai Senior UX/UI Expert, Anda akan bertanggung jawab untuk merancang pengalaman pengguna yang intuitif, melakukan riset, dan menerapkan sistem desain yang menarik secara visual untuk meningkatkan kepuasan pengguna.",
      },
    ],
  },
  {
    title: "Desain Grafis",
    description:
      "Kuasai prinsip dan metodologi desain serta seni digital.",
    skills: [
      "Adobe Photoshop & Illustrator",
      "Tipografi & Teori Warna",
      "Branding & Desain Logo",
      "Dasar-dasar Desain UI/UX",
    ],
    careersHeading: "Jalur Karir Kreatif di Dunia Desain Grafis",
    careers: [
      {
        title: "Graphic Designer",
        description:
          "Sebagai Graphic Designer, Anda akan membuat visual yang menarik, mengembangkan materi pencitraan merek, dan menyusun konten digital yang menarik untuk meningkatkan identitas merek dan penceritaan.",
      },
    ],
  },
  {
    title: "Akuntansi Keuangan",
    description: "Pelajari konsep akuntansi dasar dan lanjutan. ",
    skills: [
      "Laporan Keuangan",
      "Perpajakan & Audit",
      "Penganggaran & Peramalan",
      "Perangkat Lunak Akuntansi (QuickBooks, SAP)",
    ],
    careersHeading: "Peluang Karir yang Menguntungkan di Bidang Akuntansi",
    careers: [
      {
        title: "Akuntan",
        description:
          "Sebagai Akuntan, Anda akan mengelola transaksi keuangan, menyiapkan laporan keuangan, dan memastikan kepatuhan terhadap peraturan pajak dan standar industri.",
      },
    ],
  },
  {
    title: "Pemrograman",
    description: "Menjadi mahir dalam berbagai bahasa pemrograman. ",
    skills: [
      "Python, Java, C++",
      "Struktur Data & Algoritma",
      "Prinsip Rekayasa Perangkat Lunak",
      "Pemecahan Masalah & Debugging",
    ],
    careersHeading: "Berbagai Peluang Karir untuk Calon Programmer",
    careers: [
      {
        title: "Software Engineer",
        description:
          "Sebagai Software Engineer, Anda akan merancang, mengembangkan, dan mengoptimalkan solusi perangkat lunak untuk mengatasi tantangan bisnis yang kompleks dan meningkatkan pengalaman pengguna.",
      },
    ],
  },
];
