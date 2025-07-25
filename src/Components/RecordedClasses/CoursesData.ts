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
    category: "All",
    details: [
      {
        id: 1,
        heading: "Design",
        title: "UX/UI Design",
        img: uiux1,
      },
      {
        id: 2,
        heading: "programming",
        title: "Node js ",
        img: backEnd5,
      },
      {
        id: 3,
        heading: "Design",
        title: "React js",
        img: frontEnd4,
      },

      {
        id: 4,
        heading: "Data Base",
        title: "MY SQL",
        img: backEnd1,
      },
      {
        id: 5,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: img4,
      },
      {
        id: 6,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: kids1,
      },
    ],
  },
  // UI-UX Design's data

  {
    id: 2,
    category: "UI-UX Design",
    details: [
      {
        id: 1,
        heading: "Design",
        title: "Design systems and pattern libraries",
        img: uiux1,
      },
      {
        id: 2,
        heading: "Design",
        title: "Learn interactive Web Design by building real projects",
        img: uiux2,
      },
      {
        id: 3,
        heading: "Design",
        title: "Advanced photoshop techniques for designers",
        img: uiux3,
      },
      {
        id: 4,
        heading: "Design",
        title: "Advanced photoshop techniques for designers",
        img: uiux4,
      },
      {
        id: 5,
        heading: "Design",
        title: "Advanced photoshop techniques for designers",
        img: uiux5,
      },
      {
        id: 6,
        heading: "Design",
        title: "Advanced photoshop techniques for designers",
        img: uiux6,
      },
    ],
  },
  // Front-End Development's data

  {
    id: 3,
    category: "Front-End Development",
    details: [
      {
        id: 1,
        heading: "Design",
        title: "HTML",
        img: frontEnd1,
      },
      {
        id: 2,
        heading: "Design",
        title: "CSS",
        img: frontEnd2,
      },
      {
        id: 3,
        heading: "Design",
        title: "Javascript",
        img: frontEnd3,
      },
      {
        id: 4,
        heading: "Design",
        title: "Bootstrap",
        img: frontEnd4,
      },
      {
        id: 5,
        heading: "Design",
        title: "Tailwind css",
        img: frontEnd5,
      },
      {
        id: 6,
        heading: "Design",
        title: "React js",
        img: frontEnd6,
      },
    ],
  },
  // Back-End Development's data

  {
    id: 4,
    category: "Back-End Development",
    details: [
      {
        id: 1,
        heading: "Data Base",
        title: "MY SQL",
        img: backEnd1,
      },
      {
        id: 2,
        heading: "programming",
        title: "Node js ",
        img: backEnd2,
      },
      {
        id: 3,
        heading: "programming",
        title: "Node js",
        img: backEnd3,
      },
      {
        id: 4,
        heading: "Data Base",
        title: "MY SQL",
        img: backEnd4,
      },
      {
        id: 5,
        heading: "programming",
        title: "Node js ",
        img: backEnd5,
      },
      {
        id: 6,
        heading: "programming",
        title: "Node js",
        img: backEnd6,
      },
    ],
  },
  // Python Fundamental's data

  {
    id: 5,
    category: "Python Fundamental",
    details: [
      {
        id: 1,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: python1,
      },
      {
        id: 2,
        heading: "Kids",
        title: "Junior Gamer Bootcamp",
        img: python2,
      },
      {
        id: 3,
        heading: "Kids",
        title: "Catalog On-Site & Live Online Classes",
        img: python3,
      },
      {
        id: 4,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: python4,
      },
      {
        id: 5,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: python5,
      },
      {
        id: 6,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: python6,
      },
    ],
  },
  // Kids Code's data

  {
    id: 6,
    category: "Kids Code",
    details: [
      {
        id: 1,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: kids1,
      },
      {
        id: 2,
        heading: "Kids",
        title: "Junior Gamer Bootcamp",
        img: kids2,
      },
      {
        id: 3,
        heading: "Kids",
        title: "Catalog On-Site & Live Online Classes",
        img: kids3,
      },
      {
        id: 4,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: kids4,
      },
      {
        id: 5,
        heading: "Kids",
        title: "Junior Gamer Bootcamp",
        img: kids5,
      },
      {
        id: 6,
        heading: "Kids",
        title: "Catalog On-Site & Live Online Classes",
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
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: img1,
      },
      {
        id: 2,
        heading: "Kids",
        title: "Junior Gamer Bootcamp",
        img: img2,
      },
      {
        id: 3,
        heading: "Kids",
        title: "Catalog On-Site & Live Online Classes",
        img: img3,
      },
      {
        id: 1,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        img: img4,
      },
      {
        id: 2,
        heading: "Kids",
        title: "Junior Gamer Bootcamp",
        img: img5,
      },
      {
        id: 3,
        heading: "Kids",
        title: "Catalog On-Site & Live Online Classes",
        img: img6,
      },
    ],
  },
];
