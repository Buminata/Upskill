import { FaGraduationCap } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { FaPlay, FaPause } from "react-icons/fa";
import googleIcon from "../../assets/images/Recorded-Classes-imgs/google-icon.png";
import bookIcon from "../../assets/images/Recorded-Classes-imgs/book-icon.png";
import preson from "../../assets/images/Recorded-Classes-imgs/preson-icon.png";
import HTML from "../../assets/images/Recorded-Classes-imgs/html-icon.png";
import figma from "../../assets/images/Recorded-Classes-imgs/figma-icon.png";
import python from "../../assets/images/Recorded-Classes-imgs/python-icon.png";
import laravel from "../../assets/images/Recorded-Classes-imgs/laravel-icon.png";
import all from "../../assets/images/Recorded-Classes-imgs/all-icon.png";
import Video from "../../assets/upskill.png";
import { useRef, useState } from "react";
import { courseData } from "./CoursesData";

const RecordedClasses = () => {
  const [courseTab, setCourseTab] = useState<string | boolean>("All");

  // tab buttons
  const tabItems = [
    { name: "All", img: all },
    { name: "UI-UX Design", img: figma },
    { name: "Front-End Development", img: HTML },
    { name: "Back-End Development", img: laravel },
    { name: "Python Fundamental", img: python },
    { name: "Kids Code", img: HTML },
    { name: "CIT & DIT", img: laravel },
  ];
  const videoRef = useRef(null);
  const [playVideo, setPlayVideo] = useState(false);

  const togglePlay = () => {
    // if(playVideo){
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlayVideo(true);
    } else {
      videoRef.current.pause();
      setPlayVideo(false);
    }
    // }
  };
  return (
    <>
      <div className="relative">
        <div className="px-3 sm:px-6 md:px-14 lg:px-16 py-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl text-black font-semibold">
            Variety Of Coding & IT Courses
          </h1>
          <p>Designed to enhance your skills</p>
        </div>
        {/* bg section end  */}
        <div className="bg-blue-950 min-h-screen py-10 ">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-white font-semibold">
              Master Coding & Design at Your Own Pace
            </h1>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl mt-3 text-amber-500 font-semibold">
              with Our Recorded Classes
            </h1>
          </div>

          {/* Master Coding start */}
          <div className="grid gap-5 lg:gap-16 grid-cols-1 md:grid-cols-2 pb-20 w-full px-5 md:px-12 lg:px-16">
            {/* Left Card */}
            <div className="bg-[#151a305b] border border-gray-600 rounded-lg p-6 flex w-full flex-col justify-start lg:items-start gap-y-3">
              <p className="text-white text-base sm:text-lg">
                Take control of your learning with our recorded courses. Learn
                from the best, on your schedule, and gain the skills needed to
                succeed!
              </p>

              {/* Student Info */}
              <span className="flex items-center">
                <span className="bg-[#0099F4] h-9 w-9 rounded-full flex justify-center items-center">
                  <FaGraduationCap className="text-white" />
                </span>
                <span className="text-blue-400 pl-2">
                  <h2 className="text-[#0099F4] text-lg">+1205</h2>
                </span>
                <h2 className="text-white pl-3">Students</h2>
              </span>
              <span className="flex items-center">
                <span className="bg-[#0099F4] h-9 w-9 rounded-full flex justify-center items-center">
                  <FaGraduationCap className="text-white" />
                </span>
                <span className="text-blue-400 pl-2">
                  <h2 className="text-[#0099F4] text-lg">+103</h2>
                </span>
                <h2 className="text-white pl-3">Hours of Learning</h2>
              </span>

              <a href="https://hkarimi.vercel.app/" target="_blank">
                <button className="bg-[#0099F4] py-2 px-16 text-white rounded-lg mt-4 hover:bg-blue-500 transition">
                  Explore Courses
                </button>
              </a>

              {/* Google Rating */}
              <div className="flex items-center mt-4">
                <img className="h-9" src={googleIcon} alt="Google Icon" />
                <div className="pl-4">
                  <p className="text-white">Google Rating</p>
                  <div className="flex items-center">
                    <h1 className="text-yellow-300 text-lg">5.0</h1>
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-300 text-lg" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Video Section */}
            <div className="relative border py-6 px-4 border-gray-600 rounded-2xl">
              <div className="h-4 absolute top-0 left-1/2 transform -translate-x-1/2 rounded-b-2xl w-32 bg-gray-600"></div>
              <div className="relative">
                <video
                  muted
                  onClick={togglePlay}
                  ref={videoRef}
                  className="w-full rounded-lg object-cover cursor-pointer"
                  src={Video}
                  poster="./upskill.png"
                ></video>
                <span
                  onClick={togglePlay}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full p-4 flex items-center justify-center shadow-lg transition"
                >
                  {playVideo ? (
                    // <FaPause className="text-white text-xl" />
                    <button className="relative">
                      <FaPlay className="text-5xl text-[#0099F4]" />
                      <FaPause className="absolute text-[16px] text-white top-0 left-1/2 transform -translate-x-[80%] translate-y-[100%] transition duration-300" />
                    </button>
                  ) : (
                    // <FaPlay className="text-white text-xl" />
                    <button className="relative">
                      <FaPlay className="text-5xl text-[#0099F4]" />
                      <FaPlay className="absolute text-2xl text-white top-0 left-1/2 transform -translate-x-[60%] translate-y-[50%] transition duration-300" />
                    </button>
                  )}
                </span>
              </div>
            </div>
            <div className="md:col-span-2 w-full flex items-center flex-wrap justify-center gap-2 sm:gap-3 md:gap-2">
              {tabItems.map((itemBtn) => (
                <button
                  key={itemBtn.name}
                  onClick={() => setCourseTab(itemBtn.name)}
                  className={`py-2 px-5 cursor-pointer text-xs sm:text-sm md:text-base font-medium flex items-center justify-center gap-2 rounded-lg transition-all duration-300 ${
                    itemBtn.name === courseTab
                      ? "bg-blue-500 text-white border border-gray-300"
                      : "bg-transparent text-white border border-gray-300"
                  }`}
                >
                  <img
                    className="h-4 sm:h-5 w-4 sm:w-5"
                    src={itemBtn.img}
                    alt=""
                  />
                  {itemBtn.name}
                </button>
              ))}
            </div>
          </div>
          {/* Master Coding end */}
        </div>
        {/* bg section end  */}
        {/* Recorded Classes start */}
        {/*Recorded Classes main section start   */}
        <div className="flex flex-col justify-center items-center gap-2 px-16 relative top-[-50px]">
          {/* Recorded Classes cards section start */}

          {/* courses card section */}
          {courseData.map((data) => (
            <div
              key={data.id}
              className="grid sm:grid-cols-2 lg:grid-cols-3 justify-items-center overflow-hidden gap-3 md:gap-5 w-full items-start"
            >
              {data.category === courseTab
                ? data.details.map((cardData) => (
                    <div
                      key={cardData.id}
                      className="flex h-[27rem] w-full cursor-pointer relative flex-col overflow-hidden group justify-between items-start pb-4 border bg-white border-[#E0E2E7] rounded-2xl"
                    >
                      <div className="w-full overflow-hidden">
                        <img
                          src={cardData.img}
                          className="transition-transform duration-300 h-48 w-full ease-in-out transform group-hover:scale-110"
                          alt=""
                        />
                      </div>
                      <div className="flex flex-col px-4 justify-between items-start mt-0 gap-3">
                        <p>{cardData.heading}</p>
                        <h1 className="lg:text-[17px] xl:text-[18px] font-semibold">
                          {cardData.title}
                        </h1>
                        <p className="flex items-center">
                          <FaStar className="text-yellow-300" />
                          <FaStar className="text-yellow-300" />
                          <FaStar className="text-yellow-300" />
                          <FaStar className="text-yellow-300" />
                          <FaStar className="text-yellow-300 mr-2" />
                          5.00 (1.2K)
                        </p>
                      </div>
                      <div className="flex px-5 flex-col justify-between items-center gap-5 w-full m-0">
                        <div className="flex flex-col justify-between w-full">
                          <hr className="bg-gray-400 h-[1px] border-0 w-[100%]" />
                          <div className="flex justify-around">
                            <button className=" text-black flex items-center justify-center gap-3 ">
                              <img src={bookIcon} alt="" />
                              <p className="text-[14px]"> 8 Lessons</p>
                            </button>
                            <span className="bg-gray-400 h-10 w-[0.5px]"></span>
                            <button className=" text-black flex items-center justify-center gap-3 ">
                              <img src={preson} alt="" />{" "}
                              <p className="text-[14px]">25k Enrolled</p>
                            </button>
                          </div>
                        </div>
                        <span className="transition-transform duration-300 ease-in-out transform group-hover:scale-110 absolute top-36 sm:top-36 lg:top-36 xl:top-40 z-1 right-7 h-16 w-16 lg:h-20 lg:w-20 flex items-center justify-center font-semibold bg-blue-500 text-white rounded-full">
                          FREE
                        </span>
                      </div>
                    </div>
                  ))
                : ""}
            </div>
          ))}
          {/* Recorded Classes cards section start */}

          <button className="bg-[#0099F4] py-2 px-16 text-white rounded-lg hover:bg-[#0099F4]">
            Explore Courses
          </button>
        </div>
        {/*Recorded Classes main section end   */}

        {/* Recorded Classes end */}

        {/* main section end  */}
      </div>
    </>
  );
};

export default RecordedClasses;
