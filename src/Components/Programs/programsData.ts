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
    title: "Frontend Development",
    description: "Learn modern frontend technologies and frameworks. ",
    skills: [
      "HTML, CSS, and JavaScript",
      "React.js & Next.js",
      "Vue.js & Nuxt.js",
      "Performance Optimization",
    ],
    careersHeading: "Thriving Careers in Modern Frontend Development",
    careers: [
      {
        title: "Frontend Developer",
        description:
          "As a Frontend Developer, you will create responsive and engaging user interfaces, ensuring seamless user interactions across multiple devices and platforms.",
      },
    ],
  },
  {
    title: "Backend Development",
    description: "Master the art of server-side development technologies. ",
    skills: [
      "Node.js & Express.js",
      "Django & Flask",
      "Database Management (SQL & NoSQL)",
      "RESTful APIs & GraphQL",
    ],
    careersHeading: "A Bunch of High-Demand Career Opportunities in Backend",
    careers: [
      {
        title: "Backend Developer",
        description:
          "As a Backend Developer, you will design and develop robust server-side applications, manage databases, and ensure high availability and security of web services.",
      },
    ],
  },
  {
    title: "UI/UX Design",
    description: "Prepare For A Career with UX/UI Design Skills In Figma. ",
    skills: [
      "Master Figma for UX/UI",
      "Wireframing and Prototyping Skills",
      "Focus on Accessible Design",
      "User-Centered Research and Testing",
    ],
    careersHeading:
      "Exciting Career Paths You Can Pursue with UX/UI Design Expertise",
    careers: [
      {
        title: "Senior UX/UI Expert",
        description:
          "As a Senior UX/UI Expert, you will be responsible for designing intuitive user experiences, conducting research, and implementing visually appealing design systems to enhance user satisfaction.",
      },
    ],
  },
  {
    title: "Graphic Design",
    description:
      "Master the principles and methodology of design and digital art.",
    skills: [
      "Adobe Photoshop & Illustrator",
      "Typography & Color Theory",
      "Branding & Logo Design",
      "UI/UX Design Fundamentals",
    ],
    careersHeading: "Creative Career Paths in the World of Graphic Design",
    careers: [
      {
        title: "Graphic Designer",
        description:
          "As a Graphic Designer, you will create compelling visuals, develop branding materials, and craft engaging digital content to enhance brand identity and storytelling.",
      },
    ],
  },
  {
    title: "Financial Accounting",
    description: "Learn the fundamental and advanced concepts of accounting. ",
    skills: [
      "Financial Statements",
      "Taxation & Auditing",
      "Budgeting & Forecasting",
      "Accounting Software (QuickBooks, SAP)",
    ],
    careersHeading: "Lucrative Your Career Avenues in the Field of Accounting",
    careers: [
      {
        title: "Accountant",
        description:
          "As an Accountant, you will manage financial transactions, prepare financial statements, and ensure compliance with tax regulations and industry standards.",
      },
    ],
  },
  {
    title: "Programming",
    description: "Become proficient in multiple programming languages. ",
    skills: [
      "Python, Java, C++",
      "Data Structures & Algorithms",
      "Software Engineering Principles",
      "Problem Solving & Debugging",
    ],
    careersHeading: "Diverse Career Opportunities for Aspiring Programmers",
    careers: [
      {
        title: "Software Engineer",
        description:
          "As a Software Engineer, you will design, develop, and optimize software solutions to address complex business challenges and improve user experiences.",
      },
    ],
  },
];
