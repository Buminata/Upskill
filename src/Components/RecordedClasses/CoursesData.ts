// mix
import img1 from "../../assets/images/Recorded-Classes-imgs/mix/img (1).png";
import img2 from "../../assets/images/Recorded-Classes-imgs/mix/img (2).png";
import img3 from "../../assets/images/Recorded-Classes-imgs/mix/img (3).png";
import img4 from "../../assets/images/Recorded-Classes-imgs/mix/img (4).png";
import img5 from "../../assets/images/Recorded-Classes-imgs/mix/img (5).png";
import img6 from "../../assets/images/Recorded-Classes-imgs/mix/img (6).png";

// python
import python1 from "../../assets/images/Recorded-Classes-imgs/PythonF/python1.png";
import python2 from "../../assets/images/Recorded-Classes-imgs/PythonF/python2.png";
import python3 from "../../assets/images/Recorded-Classes-imgs/PythonF/python3.png";
import python4 from "../../assets/images/Recorded-Classes-imgs/PythonF/python4.png";
import python5 from "../../assets/images/Recorded-Classes-imgs/PythonF/python5.png";
import python6 from "../../assets/images/Recorded-Classes-imgs/PythonF/python6.png";

// backEnd
import backEnd1 from "../../assets/images/Recorded-Classes-imgs/back-end/back-end1.png";
import backEnd2 from "../../assets/images/Recorded-Classes-imgs/back-end/back-end2.png";
import backEnd3 from "../../assets/images/Recorded-Classes-imgs/back-end/back-end3.png";
import backEnd4 from "../../assets/images/Recorded-Classes-imgs/back-end/back-end4.png";
import backEnd5 from "../../assets/images/Recorded-Classes-imgs/back-end/back-end5.png";
import backEnd6 from "../../assets/images/Recorded-Classes-imgs/back-end/back-end6.png";

// frontEnd

import frontEnd1 from "../../assets/images/Recorded-Classes-imgs/fron-end/fron-end1.png";
import frontEnd2 from "../../assets/images/Recorded-Classes-imgs/fron-end/fron-end2.png";
import frontEnd3 from "../../assets/images/Recorded-Classes-imgs/fron-end/fron-end3.png";
import frontEnd4 from "../../assets/images/Recorded-Classes-imgs/fron-end/fron-end4.png";
import frontEnd5 from "../../assets/images/Recorded-Classes-imgs/fron-end/fron-end5.png";
import frontEnd6 from "../../assets/images/Recorded-Classes-imgs/fron-end/fron-end6.png";

// uiux
import uiux1 from "../../assets/images/Recorded-Classes-imgs/ui&ux/ui&ux1.png";
import uiux2 from "../../assets/images/Recorded-Classes-imgs/ui&ux/ui&ux2.png";
import uiux3 from "../../assets/images/Recorded-Classes-imgs/ui&ux/ui&ux3.png";
import uiux4 from "../../assets/images/Recorded-Classes-imgs/ui&ux/ui&ux4.png";
import uiux5 from "../../assets/images/Recorded-Classes-imgs/ui&ux/ui&ux5.png";
import uiux6 from "../../assets/images/Recorded-Classes-imgs/ui&ux/ui&ux6.png";

// kids
import kids1 from "../../assets/images/Recorded-Classes-imgs/kids/Kids1.png";
import kids2 from "../../assets/images/Recorded-Classes-imgs/kids/Kids5.png";
import kids3 from "../../assets/images/Recorded-Classes-imgs/kids/Kids3.png";
import kids4 from "../../assets/images/Recorded-Classes-imgs/kids/Kids4.png";
import kids5 from "../../assets/images/Recorded-Classes-imgs/kids/Kids6.png";

interface CourseData {
  id: number;
  category: string;
  details: Details[];
}
interface Details {
  id: number;
  heading: string;
  title: string;
  img: string;
}

export const courseData: CourseData[] = [
  // All's data
  {
    id: 1,
    category: "Semua",
    details: [
      {
        id: 1,
        heading: "Desain",
        title: "Desain UX/UI",
        img: uiux1,
      },
      {
        id: 2,
        heading: "Pemrograman",
        title: "Node js ",
        img: backEnd5,
      },
      {
        id: 3,
        heading: "Desain",
        title: "React js",
        img: frontEnd4,
      },

      {
        id: 4,
        heading: "Database",
        title: "MY SQL",
        img: backEnd1,
      },
      {
        id: 5,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: img4,
      },
      {
        id: 6,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: kids1,
      },
    ],
  },
  // UI-UX Design's data

  {
    id: 2,
    category: "Desain UI-UX",
    details: [
      {
        id: 1,
        heading: "Desain",
        title: "Sistem desain dan perpustakaan pola",
        img: uiux1,
      },
      {
        id: 2,
        heading: "Desain",
        title: "Pelajari Desain Web interaktif dengan membangun proyek nyata",
        img: uiux2,
      },
      {
        id: 3,
        heading: "Desain",
        title: "Teknik photoshop tingkat lanjut untuk desainer",
        img: uiux3,
      },
      {
        id: 4,
        heading: "Desain",
        title: "Teknik photoshop tingkat lanjut untuk desainer",
        img: uiux4,
      },
      {
        id: 5,
        heading: "Desain",
        title: "Teknik photoshop tingkat lanjut untuk desainer",
        img: uiux5,
      },
      {
        id: 6,
        heading: "Desain",
        title: "Teknik photoshop tingkat lanjut untuk desainer",
        img: uiux6,
      },
    ],
  },
  // Front-End Development's data

  {
    id: 3,
    category: "Pengembangan Front-End",
    details: [
      {
        id: 1,
        heading: "Desain",
        title: "HTML",
        img: frontEnd1,
      },
      {
        id: 2,
        heading: "Desain",
        title: "CSS",
        img: frontEnd2,
      },
      {
        id: 3,
        heading: "Desain",
        title: "Javascript",
        img: frontEnd3,
      },
      {
        id: 4,
        heading: "Desain",
        title: "Bootstrap",
        img: frontEnd4,
      },
      {
        id: 5,
        heading: "Desain",
        title: "Tailwind css",
        img: frontEnd5,
      },
      {
        id: 6,
        heading: "Desain",
        title: "React js",
        img: frontEnd6,
      },
    ],
  },
  // Back-End Development's data

  {
    id: 4,
    category: "Pengembangan Back-End",
    details: [
      {
        id: 1,
        heading: "Database",
        title: "MY SQL",
        img: backEnd1,
      },
      {
        id: 2,
        heading: "Pemrograman",
        title: "Node js ",
        img: backEnd2,
      },
      {
        id: 3,
        heading: "Pemrograman",
        title: "Node js",
        img: backEnd3,
      },
      {
        id: 4,
        heading: "Database",
        title: "MY SQL",
        img: backEnd4,
      },
      {
        id: 5,
        heading: "Pemrograman",
        title: "Node js ",
        img: backEnd5,
      },
      {
        id: 6,
        heading: "Pemrograman",
        title: "Node js",
        img: backEnd6,
      },
    ],
  },
  // Python Fundamental's data

  {
    id: 5,
    category: "Dasar Python",
    details: [
      {
        id: 1,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: python1,
      },
      {
        id: 2,
        heading: "Anak",
        title: "Bootcamp Gamer Muda",
        img: python2,
      },
      {
        id: 3,
        heading: "Anak",
        title: "Katalog Kelas Tatap Muka & Live Online",
        img: python3,
      },
      {
        id: 4,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: python4,
      },
      {
        id: 5,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: python5,
      },
      {
        id: 6,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: python6,
      },
    ],
  },
  // Kids Code's data

  {
    id: 6,
    category: "Coding Anak",
    details: [
      {
        id: 1,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: kids1,
      },
      {
        id: 2,
        heading: "Anak",
        title: "Bootcamp Gamer Muda",
        img: kids2,
      },
      {
        id: 3,
        heading: "Anak",
        title: "Katalog Kelas Tatap Muka & Live Online",
        img: kids3,
      },
      {
        id: 4,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: kids4,
      },
      {
        id: 5,
        heading: "Anak",
        title: "Bootcamp Gamer Muda",
        img: kids5,
      },
      {
        id: 6,
        heading: "Anak",
        title: "Katalog Kelas Tatap Muka & Live Online",
        img: kids5,
      },
    ],
  },
  // CIT & DIT's data

  {
    id: 7,
    category: "CIT & DIT",
    details: [
      {
        id: 1,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: img1,
      },
      {
        id: 2,
        heading: "Anak",
        title: "Bootcamp Gamer Muda",
        img: img2,
      },
      {
        id: 3,
        heading: "Anak",
        title: "Katalog Kelas Tatap Muka & Live Online",
        img: img3,
      },
      {
        id: 1,
        heading: "Anak",
        title: "Bootcamp Developer Muda",
        img: img4,
      },
      {
        id: 2,
        heading: "Anak",
        title: "Bootcamp Gamer Muda",
        img: img5,
      },
      {
        id: 3,
        heading: "Anak",
        title: "Katalog Kelas On-Site & Live Online",
        img: img6,
      },
    ],
  },
];
