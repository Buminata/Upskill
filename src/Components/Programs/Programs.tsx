import { HiDotsHorizontal } from "react-icons/hi";
import { CgMediaLive } from "react-icons/cg";
import { SiGoogleclassroom } from "react-icons/si";
import { BiSolidRightArrow } from "react-icons/bi";
import { BiSolidLeftArrow } from "react-icons/bi";
import { motion } from "framer-motion";

import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { programs } from "./programsData";
import BulletsAnimation from "./BulletsAnimation";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./style.css";
const Programs = () => {
  return (
    <section className="relative bg-[#0E1223] text-white px-6 py-12 md:px-8 lg:px-16 xl:px-44 md:py-12 mt-8">
      <BulletsAnimation />
      <motion.div className="absolute bottom-[20%] right-[40%] h-0 w-0 rounded-full bg-[#a159ff] shadow-[0px_0px_400px_100px] shadow-[#a159ff]"></motion.div>
      <motion.div className="absolute top-[20%] right-[25%] h-0 w-0 rounded-full bg-[#0099F4] shadow-[0px_0px_400px_100px] shadow-[#0099F4]"></motion.div>
      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        onSwiper={(swiper) => console.log(swiper)}
        onSlideChange={() => console.log("slide change")}
        className=""
      >
        {programs.map((program, index) => (
          <SwiperSlide key={index} className="">
            <article className="md:flex pb-16 items-end gap-10 w-full">
              <header className="md:w-[50%] lg:w-[60%]">
                <h2 className="font-semibold  text-[#ffffff8d] ">
                  {program.title}
                </h2>

                <div>
                  <h3 className="text-4xl w-[90%] mt-3 text-[#F16522] leading-12 lg:text-5xl lg:leading-14">
                    <span className="text-white">
                      {program.description.split(" ").slice(0, 3).join(" ")}
                    </span>{" "}
                    <span>
                      {program.description.split(" ").slice(3).join(" ")}
                    </span>
                  </h3>
                </div>
                <ul className="mt-5 text-[18px] list-disc ml-2 pl-5 marker:text-[#0099F4] marker:text-[25px] leading-8 md:text-[18px] md:mt-10">
                  {program.skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-col items-center gap-4 md:items-start">
                  <button
                    className="bg-[#0099F4] text-[18px] w-full md:w-[260px] py-3 rounded-md cursor-pointer flex justify-center items-center gap-2"
                    aria-label="Enroll for On-Site Course"
                  >
                    <SiGoogleclassroom />
                    <span>Enroll for On-Site Course</span>
                  </button>
                  <button
                    className="bg-[#019900] text-[18px] w-full md:w-[260px] py-3 rounded-md cursor-pointer flex justify-center items-center gap-2"
                    aria-label="Enroll for Live Course"
                  >
                    <CgMediaLive />
                    <span>Enroll for Live Course</span>
                  </button>
                </div>
              </header>
              <section className="md:w-[50%] drop-shadow-xl lg:w-[40%] px-3 pt-8 pb-6  shadow-md bg-[#0e1223ce] rounded-xl">
                <h3 className="text-3xl leading-10 md:text-4xl w-[80%] lg:leading-12">
                  {program.careersHeading}
                </h3>
                {program.careers.map((carear, index) => (
                  <article
                    key={index}
                    className="bg-white text-black mt-7 rounded-2xl"
                  >
                    <div className="px-4 flex justify-between items-center border-b-1 border-gray-100">
                      <span className="text-sm font-bold text-[#444]">
                        {carear.title}
                      </span>
                      <HiDotsHorizontal className="text-gray-200 text-4xl" />
                    </div>
                    <div className="px-4 py-5">
                      <p className="text-xs leading-5 text-[#444] font-medium">
                        {carear.description}
                      </p>
                      <button
                        className="px-8 py-3 bg-[#0099F4] text-white mt-5 rounded-md text-sm"
                        aria-label="Apply Now"
                      >
                        Apply Now
                      </button>
                    </div>
                  </article>
                ))}
              </section>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Programs;
