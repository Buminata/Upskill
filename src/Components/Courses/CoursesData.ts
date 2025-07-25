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

export const courseData: CourseData[] = [
  {
    id: 1,
    category: "All",
    details: [
      {
        id: 1,
        heading: "Course",
        title: "UX/UI Design",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "8",
        fee: "2,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 2,
        heading: "Course",
        title: "Front-End Development",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "10",
        fee: "3,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 3,
        heading: "Course",
        title: "Back-End Development",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "20",
        fee: "1,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 4,
        heading: "Course",
        title: "Blockchain Fundamentals",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "8",
        fee: "2,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 5,
        heading: "Course",
        title: "Back-End Development",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "20",
        fee: "1,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 6,
        heading: "More Courses",
        title: "Explore Our Full Catalog On-Site & Live Online Classes",
        description:
          "Gain a solid understanding of essential web technologies and. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices. Explore our full range of courses — from in-person to live online sessions. Discover the perfect way to learn for you, anytime, anywhere.",
        hours: "",
        fee: "",
        level: "",
        btn: "Explore Full Catalog",
        KHDA: "",
        label: "ON-SITE-LEARNING",
      },
    ],
  },
  {
    id: 2,
    category: "Intensive Bootcamps",
    details: [
      {
        id: 1,
        heading: "Bootcamp",
        title: "Full-Stack Development Bootcamp",
        description:
          "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealinginterfaces for both web and mobile applications.",
        hours: "12",
        fee: "2,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 2,
        heading: "Bootcamp",
        title: "Python Fundamentals Bootcamp",
        description:
          "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealinginterfaces for both web and mobile applications.",
        hours: "8",
        fee: "3,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 3,
        heading: "Bootcamp",
        title: "Back-End Development",
        description:
          "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealinginterfaces for both web and mobile applications.",
        hours: "10",
        fee: "5,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
    ],
  },
  {
    id: 3,
    category: "Weekend Courses",
    details: [
      {
        id: 1,
        heading: "Course",
        title: "UX/UI Design",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "8",
        fee: "2,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 2,
        heading: "Course",
        title: "Front-End Development",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "10",
        fee: "3,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 3,
        heading: "Course",
        title: "Back-End Development",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "20",
        fee: "1,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 4,
        heading: "Course",
        title: "Blockchain Fundamentals",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "8",
        fee: "2,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 5,
        heading: "Course",
        title: "Back-End Development",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "20",
        fee: "1,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 6,
        heading: "Course",
        title: "Python Fundamentals",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "10",
        fee: "3,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
    ],
  },
  {
    id: 4,
    category: "Kids Classes",
    details: [
      {
        id: 1,
        heading: "Kids",
        title: "Junior Developer Bootcamp",
        description:
          "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealinginterfaces for both web and mobile applications.",
        hours: "12",
        fee: "2,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 2,
        heading: "Kids",
        title: "Junior Gamer Bootcamp",
        description:
          "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealinginterfaces for both web and mobile applications.",
        hours: "8",
        fee: "3,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
      {
        id: 3,
        heading: "Kids",
        title: "Catalog On-Site & Live Online Classes",
        description:
          "Gain a solid understanding of essential web technologies and become a front-end specialist. ain a solid understand Learn how to create interactive web pages that respond to user interactions and are fully responsive across all devices.",
        hours: "10",
        fee: "5,500",
        level: "Beginner",
        btn: "Explore Course",
        KHDA: "Certificate",
        label: "ON-SITE-LEARNING",
      },
    ],
  },
];
