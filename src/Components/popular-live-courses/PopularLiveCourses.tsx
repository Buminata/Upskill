import React, { useState } from "react";
import cardShape from "../../assets/images/live-online-classes-files/shape.png";
import beginnerIcon from "../../assets/images/live-online-classes-files/beginner-icon.png";
import htmlIcon from "../../assets/images/live-online-classes-files/html.png";
import cssIcon from "../../assets/images/live-online-classes-files/css-3.png";
import jsIcon from "../../assets/images/live-online-classes-files/js.png";
import reactIcon from "../../assets/images/live-online-classes-files/react.png";
import figmaIcon from "../../assets/images/live-online-classes-files/html.png";
import adobeIcon from "../../assets/images/live-online-classes-files/css-3.png";
import adobeXdIcon from "../../assets/images/live-online-classes-files/js.png";
import { motion } from "framer-motion";
import { Rings } from "react-loader-spinner";
interface Course {
  id: number;
  type: string;
  title: string;
  description: string;
  price: string;
  priceLabel: string;
  duration: string;
  durationLabel: string;
  level: string;
  bgColor: string;
  // NEW: Dynamic technology icons for each course
  techIcons: { src: string; alt: string }[];
}

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const {
    type,
    title,
    description,
    price,
    priceLabel,
    duration,
    durationLabel,
    level,
    bgColor,
    techIcons,
  } = course;

  // Helper to assign margin classes for overlapping effect
  const getIconMarginClass = (index: number) => {
    return index === 0 ? "-mr-2 z-10" : "-ml-2";
  };

  const [changeBtnBG, setChangeBtnBG] = useState(true);
  return (
    <article
      className={`relative rounded-3xl p-5 overflow-hidden ${bgColor}`}
      aria-label={`${title} course card`}
    >
      {/* Technology Icons */}
      <div className="absolute right-5 flex">
        {techIcons.map((icon, index) => (
          <div
            key={icon.alt}
            className={`p-3 rounded-full bg-white border border-[#F2F1FE] ${getIconMarginClass(
              index
            )}`}
          >
            <img className="w-6" src={icon.src} alt={`${icon.alt} icon`} />
          </div>
        ))}
      </div>

      {/* Decorative Shape */}
      <img
        className="absolute top-0 right-0"
        src={cardShape}
        alt="Decorative shape"
      />

      {/* Course Information */}
      <p className="w-24 py-1 bg-white text-center border border-stone-300 rounded-xl font-bold">
        {type}
      </p>
      <h2 className="text-3xl mt-7 text-nowrap">{title}</h2>
      <p className="my-7">{description}</p>
      <p className="mb-1">
        <span className="text-3xl text-[#0066C7]">{price}</span> {priceLabel}
      </p>
      <p>
        <span className="text-3xl text-[#0066C7]">{duration}</span>{" "}
        {durationLabel}
      </p>

      {/* Action Buttons */}
      <div className="flex overflow-hidden relative justify-between items-center w-full text-lg bg-[#0099F4] text-white rounded-lg mt-7 py-3">
        <button
          onClick={() => setChangeBtnBG(true)}
          className={`
           z-[2] w-[50%] text-[15px] h-full rounded-lg flex items-center justify-center gap-2`}
        >
          <img src={beginnerIcon} alt="Beginner level icon" /> {level}
        </button>
        <button
          onClick={() => setChangeBtnBG(false)}
          className={`
          z-[2] w-[50%] h-full text-[15px] rounded-lg`}
        >
          Explore Course
        </button>
        <motion.div
          className={` 
          w-[50%]
            absolute rounded-lg inset-0 z-[1] bg-[#0066C7]`}
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
          animate={{ x: changeBtnBG ? "0%" : "100%" }}
        />
      </div>
    </article>
  );
};

const PopularLiveCourses: React.FC = () => {
  const courses: Course[] = [
    {
      id: 1,
      type: "Part Time",
      title: "UX/UI Design",
      description:
        "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealing interfaces for both web and mobile applications.",
      price: "AFN 7,000",
      priceLabel: "/Full Course",
      duration: "Total 96",
      durationLabel: "/Learning hours",
      level: "Beginner",
      bgColor: "bg-[#F2F1FE]",
      // For a UX/UI Design course, use Figma, Adobe, and Adobe XD icons.
      techIcons: [
        { src: figmaIcon, alt: "Figma" },
        { src: adobeIcon, alt: "Adobe" },
        { src: adobeXdIcon, alt: "Adobe XD" },
      ],
    },
    {
      id: 2,
      type: "Part Time",
      title: "Front-End Development",
      description:
        "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealing interfaces for both web and mobile applications.",
      price: "AFN 7,000",
      priceLabel: "/Full Course",
      duration: "Total 96",
      durationLabel: "/Learning hours",
      level: "Beginner",
      bgColor: "bg-[#FAFFEF]",
      // For a Front-End Development course, use HTML, CSS, JavaScript, and React icons.
      techIcons: [
        { src: htmlIcon, alt: "HTML" },
        { src: cssIcon, alt: "CSS" },
        { src: jsIcon, alt: "JavaScript" },
        { src: reactIcon, alt: "React" },
      ],
    },
    {
      id: 3,
      type: "Part Time",
      title: "UX/UI Design",
      description:
        "Explore the features of Figma and learn how to create exceptional web and mobile UI/UX designs. By the end of this course, you will have the skills to design user-friendly and visually appealing interfaces for both web and mobile applications.",
      price: "AFN 7,000",
      priceLabel: "/Full Course",
      duration: "Total 96",
      durationLabel: "/Learning hours",
      level: "Beginner",
      bgColor: "bg-[#FEF0E9]",
      // Another UX/UI Design course with a different combination of tech icons.
      techIcons: [
        { src: figmaIcon, alt: "Figma" },
        { src: adobeXdIcon, alt: "Adobe XD" },
      ],
    },
  ];

  return (
    <section className="mt-20 flex flex-col gap-14 items-center justify-center">
      <h1 className="md:text-center flex items-center justify-center text-3xl sm:text-4xl lg:text-[43px] text-center">
        The Most Popular{" "}
        <span className="mt-3">
          <Rings
            visible={true}
            height="30"
            width="30"
            color="#22c55e"
            ariaLabel="rings-loading"
            wrapperStyle={{}}
            wrapperClass=""
          />
        </span>
        Live Online Courses
      </h1>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
};

export default PopularLiveCourses;
