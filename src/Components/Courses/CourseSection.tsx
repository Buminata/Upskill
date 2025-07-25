import dots from "../../assets/images/courses/dots.svg.png";
import mark from "../../assets/images/courses/icons(25).png";
import time from "../../assets/images/courses/icons(24).png";
import beg from "../../assets/images/courses/beginner-icon-background-colored.svg.png";
import camera from "../../assets/images/courses/icons(26).svg";
import { useState } from "react";
import { motion } from "framer-motion";

// background dot images
import dot1 from "../../assets/images/courses/icon(1).png";
import dot2 from "../../assets/images/courses/icon(2).png";
import dot3 from "../../assets/images/courses/icon(3).png";
import dot4 from "../../assets/images/courses/icon(4).png";
import dot5 from "../../assets/images/courses/icon(5).png";
import dot6 from "../../assets/images/courses/icon(6).png";
import dot7 from "../../assets/images/courses/icon(7).png";
import dot8 from "../../assets/images/courses/dot.png";
import dot9 from "../../assets/images/courses/dot1.png";
import dot10 from "../../assets/images/courses/dot2.png";
import dot11 from "../../assets/images/courses/dot3.png";
import dot12 from "../../assets/images/courses/dot4.png";
import dot13 from "../../assets/images/courses/dot5.png";
import dot14 from "../../assets/images/courses/dot6.png";
import dot15 from "../../assets/images/courses/dot7.png";
import dot16 from "../../assets/images/courses/dot8.png";
import dot17 from "../../assets/images/courses/dot9.png";
import dot18 from "../../assets/images/courses/dot10.png";
import dot19 from "../../assets/images/courses/dot11.png";
import dot20 from "../../assets/images/courses/dot12.png";

import people from "../../assets/images/courses/people.png";
import bg from "../../assets/images/courses/kids-bg.png.png";

import {
  courseSectionData,
  OnlineCourseSectionData,
} from "./CourseSectionData";
import { Rings } from "react-loader-spinner";

function CourseSection() {
  const [courseTab, setCourseTab] = useState<string | boolean>("All");
  // const [load, setLoad] = useState(true);

  // tab buttons
  const tabItems = [
    "All",
    "Intensive Bootcamps",
    "Weekend Courses",
    "Kids Classes",
  ];

  return (
    // general section
    <div className="relative">
      {/* course title section */}
      <div className="flex flex-col justify-between items-center gap-8 relative pt-40 pb-60 h-[300px] bg-[#0E1223] text-white">
        <div className="text-center flex flex-col justify-center items-center gap-2 w-[700px]">
          <h1 className="text-[25px] sm:text-[30px] md:text-[26px] lg:text-[30px] font-medium">
            Discover <span className="text-[#FFB143]">On-Site</span>,{" "}
            <span className="text-[#1DFF32]">Live Online</span>, and{" "}
            <span className="text-[#F16522]">Recorded</span> courses that guide
            you from learning to earning.
          </h1>
        </div>
        {/* Tab Buttons */}
        <div className="flex justify-center sm:justify-between items-center px-5 sm:px-0 gap-0">
          {tabItems.map((itemBtn) => (
            <button
              key={itemBtn}
              onClick={() => setCourseTab(itemBtn)}
              className="relative px-5 py-[6px] cursor-pointer text-[12px] sm:text-[14px] font-medium"
            >
              {itemBtn}
              {courseTab === itemBtn && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 border border-[#0099F4] rounded-sm"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* background dot img */}
        <img src={dot1} className="absolute left-0 top-32" alt="" />
        <img src={dot2} className="absolute left-44 top-44" alt="" />
        <motion.img
          src={dot2}
          className="absolute left-[250px] sm:left-[350px] bottom-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 4,
            delay: 6,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <img
          src={dot2}
          className="absolute left-[300px] sm:left-[470px] bottom-14"
          alt=""
        />
        <motion.img
          src={dot2}
          className="absolute left-[300px] sm:left-[445px] bottom-28"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 4,
            delay: 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.img
          src={dot3}
          className="absolute left-40 top-32"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 4,
            delay: 5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.img
          src={dot4}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          className="absolute left-52 top-10"
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
        />

        <motion.img
          src={dot5}
          animate={{ translateY: 400 }}
          transition={{ duration: 4, delay: 5, repeat: Infinity }}
          className="absolute left-[360px] top-12"
        />
        <img
          src={dot6}
          className="absolute left-[300px] sm:left-[410px] top-14"
          alt=""
        />
        <img
          src={dot2}
          className="absolute left-[300px] sm:left-[460px] top-24"
          alt=""
        />
        <motion.img
          src={dot7}
          className="absolute right-[300px] bottom-12"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 2,
          }}
        />

        <img src={dot2} className="absolute right-52 bottom-20" alt="" />
        <motion.img
          src={dot3}
          className="absolute right-96 top-44"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.img
          src={dot2}
          className="absolute right-80 top-24"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 8,
          }}
        />
        <motion.img
          src={dot2}
          className="absolute right-80 top-36"
          initial={{ filter: "grayscale(0)" }}
          animate={{ filter: "grayscale(1)" }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.img
          src={dot4}
          className="absolute right-60 top-12"
          animate={{ translateY: 400 }}
          transition={{ duration: 7, delay: 8, repeat: Infinity }}
        />
        <motion.img
          src={dot1}
          className="absolute right-14 top-12"
          animate={{ translateY: [0, 400, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.img
          src={dot3}
          className="absolute right-5 top-36"
          initial={{ filter: "grayscale(0)" }}
          animate={{ filter: "grayscale(1)" }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
        />
      </div>
      {/* courses card section */}
      {courseSectionData.map((data) => (
        <div
          key={data.id}
          className="grid sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-2 md:gap-5 w-full px-5 lg:px-8 xl:px-16 items-start relative top-[-35px]"
        >
          {data.category === courseTab
            ? data.details.map((cardData) => (
                <div
                  key={cardData.id}
                  className="flex flex-col justify-between items-start gap-5 py-4 border bg-white border-[#E0E2E7] rounded-2xl"
                >
                  <div className="flex justify-between items-center px-4 w-full">
                    <div className="flex justify-center items-center gap-2">
                      <h2 className="font-semibold text-[16px]">Part Time</h2>
                      <span className="font-semibold">/</span>
                      <p className="text-[16px]">{cardData.heading}</p>
                    </div>
                    <div>
                      <img src={dots} className="cursor-pointer w-8" alt="" />
                    </div>
                  </div>
                  <hr className="text-[#E0E2E7] w-full" />
                  <div className="flex flex-col px-4 justify-between items-start gap-4">
                    <h1 className="flex justify-center items-center gap-2 lg:text-[17px] xl:text-[14px] px-1 py-[2px] bg-[#0099F4] text-white rounded-md">
                      <img src={people} className="w-4" alt="" />
                      {cardData.label}
                    </h1>
                    <h1 className="lg:text-[17px] xl:text-[18px] font-semibold">
                      {cardData.title}
                    </h1>
                    <p className="text-[14.7px] text-[#313131]">
                      {cardData.description}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between items-center gap-5 w-full mt-10">
                    {cardData.KHDA && <hr className="text-[#E0E2E7] w-full" />}
                    <div className="flex justify-between items-center px-4 w-full">
                      <div className="flex flex-col justify-start items-start gap-2">
                        {cardData.KHDA && (
                          <div className="flex justify-center items-center gap-2">
                            <img src={mark} className="w-4" alt="" />
                            <h1 className="text-[15px] font-semibold">
                              {cardData.KHDA}
                            </h1>
                            <p className="text-[15px]">Certificate</p>
                          </div>
                        )}

                        {cardData.hours && (
                          <div className="flex justify-center items-center gap-2">
                            <img src={time} className="w-4" alt="" />
                            <h1 className="text-[15px] font-semibold">
                              {cardData.hours}
                            </h1>
                            <p className="text-[15px]">Hours / Week</p>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col justify-start items-start gap-2">
                        {cardData.level && (
                          <div className="flex justify-center items-center gap-2">
                            <img src={beg} className="w-4" alt="" />
                            <h1 className="text-[15px] font-semibold">
                              {cardData.level}
                            </h1>
                            <p className="text-[15px]">Level</p>
                          </div>
                        )}

                        {cardData.fee && (
                          <div className="flex justify-center items-center gap-2">
                            <img src={camera} className="w-4" alt="" />
                            <h1 className="text-[15px] font-semibold">
                              AFG {cardData.fee}
                            </h1>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-center items-center px-4 w-full">
                      <button className="bg-[#0099F4] text-white py-2 w-full rounded-lg cursor-pointer">
                        {cardData.btn}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            : ""}
        </div>
      ))}

      <div className="flex flex-col gap-7 justify-center items-center">
        <div className="relative overflow-hidden px-5 md:px-16 py-28 text-center flex flex-col justify-center items-center gap-2">
          <h1 className="text-[25px] sm:text-[30px] md:text-[35px] lg:text-[35px] w-[90%] font-medium">
            Provides a dynamic learning experience with
            <span className="text-[#F16522]"> real-time interaction </span> with
            expert instructors and peers.
          </h1>
          <img src={bg} className="absolute right-0 bottom-0 w-28" alt="" />
          <img src={dot8} className="absolute left-0 top-32" alt="" />
          <img src={dot9} className="absolute left-44 top-44" alt="" />
          <motion.img
            src={dot10}
            className="absolute left-[250px] sm:left-[350px] bottom-14"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 4,
              delay: 6,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <img
            src={dot11}
            className="absolute left-[300px] sm:left-[470px] bottom-14"
            alt=""
          />
          <motion.img
            src={dot12}
            className="absolute left-[300px] sm:left-[445px] bottom-28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 4,
              delay: 3,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.img
            src={dot13}
            className="absolute left-40 top-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 4,
              delay: 5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.img
            src={dot14}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            className="absolute left-52 top-10"
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />

          <motion.img
            src={dot15}
            animate={{ translateY: 400 }}
            transition={{ duration: 4, delay: 5, repeat: Infinity }}
            className="absolute left-[360px] top-12"
          />
          <img
            src={dot16}
            className="absolute left-[300px] sm:left-[410px] top-14"
            alt=""
          />
          <img
            src={dot17}
            className="absolute left-[300px] sm:left-[460px] top-24"
            alt=""
          />
          <motion.img
            src={dot18}
            className="absolute right-[300px] bottom-12"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 2,
            }}
          />

          <img src={dot19} className="absolute right-52 bottom-20" alt="" />
          <motion.img
            src={dot20}
            className="absolute right-96 top-44"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.img
            src={dot8}
            className="absolute right-80 top-24"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 8,
            }}
          />
          <motion.img
            src={dot12}
            className="absolute right-80 top-36"
            initial={{ filter: "grayscale(0)" }}
            animate={{ filter: "grayscale(1)" }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
          <motion.img
            src={dot14}
            className="absolute right-60 top-12"
            animate={{ translateY: 400 }}
            transition={{
              duration: 7,
              delay: 8,
              repeat: Infinity,
            }}
          />
          <motion.img
            src={dot11}
            className="absolute right-14 top-12"
            animate={{ translateY: [0, 400, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
          />
          <motion.img
            src={dot13}
            className="absolute right-5 top-36"
            initial={{ filter: "grayscale(0)" }}
            animate={{ filter: "grayscale(1)" }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        </div>
        {OnlineCourseSectionData.map((data) => (
          <div
            key={data.id}
            className="grid sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-2 md:gap-5 w-full px-5 lg:px-8 xl:px-16 items-start"
          >
            {data.details.map((cardData) => (
              <div
                key={cardData.id}
                className="flex flex-col justify-between items-start gap-5 py-4 border bg-white border-[#E0E2E7] rounded-2xl"
              >
                <div className="flex justify-between items-center px-4 w-full">
                  <div className="flex justify-center items-center gap-2">
                    <h2 className="font-semibold text-[16px]">Part Time</h2>
                    <span className="font-semibold">/</span>
                    <p className="text-[16px]">{cardData.heading}</p>
                  </div>
                  <div>
                    <img src={dots} className="cursor-pointer w-8" alt="" />
                  </div>
                </div>
                <hr className="text-[#E0E2E7] w-full" />
                <div className="flex flex-col px-4 justify-between items-start gap-4">
                  <h1 className="flex justify-center items-center gap-1 lg:text-[17px] xl:text-[14px] px-1 py-[2px] bg-[#019900] text-white rounded-md">
                    <Rings
                      visible={true}
                      height="30"
                      width="30"
                      color="#fff"
                      ariaLabel="rings-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                    />
                    {cardData.label}
                  </h1>
                  <h1 className="lg:text-[17px] xl:text-[18px] font-semibold">
                    {cardData.title}
                  </h1>
                  <p className="text-[14.7px] text-[#313131]">
                    {cardData.description}
                  </p>
                </div>
                <div className="flex flex-col justify-between items-center gap-5 w-full mt-10">
                  {cardData.KHDA && <hr className="text-[#E0E2E7] w-full" />}
                  <div className="flex justify-between items-center px-4 w-full">
                    <div className="flex flex-col justify-start items-start gap-2">
                      {cardData.KHDA && (
                        <div className="flex justify-center items-center gap-2">
                          <img src={mark} className="w-4" alt="" />
                          <h1 className="text-[15px] font-semibold">
                            {cardData.KHDA}
                          </h1>
                          <p className="text-[15px]">Certificate</p>
                        </div>
                      )}

                      {cardData.hours && (
                        <div className="flex justify-center items-center gap-2">
                          <img src={time} className="w-4" alt="" />
                          <h1 className="text-[15px] font-semibold">
                            {cardData.hours}
                          </h1>
                          <p className="text-[15px]">Hours / Week</p>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2">
                      {cardData.level && (
                        <div className="flex justify-center items-center gap-2">
                          <img src={beg} className="w-4" alt="" />
                          <h1 className="text-[15px] font-semibold">
                            {cardData.level}
                          </h1>
                          <p className="text-[15px]">Level</p>
                        </div>
                      )}

                      {cardData.fee && (
                        <div className="flex justify-center items-center gap-2">
                          <img src={camera} className="w-4" alt="" />
                          <h1 className="text-[15px] font-semibold">
                            AFG {cardData.fee}
                          </h1>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-center items-center px-4 w-full">
                    <button className="bg-[#0099F4] text-white py-2 w-full rounded-lg cursor-pointer">
                      {cardData.btn}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseSection;
