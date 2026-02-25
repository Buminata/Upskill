import { motion } from "framer-motion";
import dot8 from "../../assets/images/courses/icon(8).png";
import dot9 from "../../assets/images/courses/icons(1).png";
import dot10 from "../../assets/images/courses/icons(2).png";
import dot11 from "../../assets/images/courses/icons(3).png";
import dot12 from "../../assets/images/courses/icons(4).png";
import dot13 from "../../assets/images/courses/icons(5).png";
import dot14 from "../../assets/images/courses/icons(6).png";
import dot15 from "../../assets/images/courses/icons(7).png";
import dot16 from "../../assets/images/courses/icons(8).png";
import dot17 from "../../assets/images/courses/icons(9).png";
import dot18 from "../../assets/images/courses/icons(10).png";
import dot19 from "../../assets/images/courses/icons(11).png";
import dot20 from "../../assets/images/courses/icons(12).png";
import dot21 from "../../assets/images/courses/icons(13).png";
import dot22 from "../../assets/images/courses/icons(14).png";

function Help() {
  return (
    <div className="bg-[#0E1223] text-white flex flex-col justify-center items-center gap-9 py-28 px-5 relative overflow-hidden mt-10">
      <div className="flex flex-col justify-center items-center gap-4 text-center">
        <h1
          className="text-[30px] sm:text-3xl md:text-[42px] w-full sm:w-[80%] md:w-[60%] lg:w-[50%] font-semibold"
          style={{ lineHeight: "55px" }}
        >
          Butuh Panduan? Kami Siap{" "}
          <span className="text-[#0099F4]">Membantu!</span>
        </h1>
        <p className="w-[95%] sm:w-[70%] md:w-[60%] text-[15px] sm:text-[18px] text-gray-300">
          Jadwalkan panggilan singkat dengan spesialis kami untuk mendapatkan panduan kursus, informasi lebih lanjut, atau konsultasi pribadi yang disesuaikan untuk Anda.
        </p>
      </div>
      <div>
        <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">
          <button className="bg-[#0099F4] hover:bg-blue-500 transition-colors px-12 py-3 rounded-lg cursor-pointer font-semibold text-white">
            Hubungi Kami
          </button>
        </a>
      </div>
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
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
      />

      <motion.img
        src={dot15}
        animate={{ translateY: 500 }}
        transition={{ duration: 4, delay: 5 }}
        className="absolute left-[360px] top-12"
      />
      <img
        src={dot16}
        className="absolute left-[300px] sm:left-[410px] top-14"
        alt=""
      />

      <motion.img
        src={dot17}
        animate={{ translateY: 400 }}
        transition={{ duration: 5, delay: 8 }}
        className="absolute left-[300px] sm:left-[460px] top-24"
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
        src={dot9}
        className="absolute right-96 top-44"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.img
        src={dot20}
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
        src={dot21}
        className="absolute right-80 top-36"
        initial={{ filter: "grayscale(0)" }}
        animate={{ filter: "grayscale(1)" }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.img
        src={dot22}
        className="absolute right-60 top-12"
        animate={{ translateY: 400 }}
        transition={{ duration: 7, delay: 8, repeat: 2 }}
      />
      <motion.img
        src={dot9}
        className="absolute right-14 top-12"
        animate={{ translateY: [0, 400, 0] }}
        transition={{ duration: 7 }}
      />
      <motion.img
        src={dot8}
        className="absolute right-5 top-36"
        initial={{ filter: "grayscale(0)" }}
        animate={{ filter: "grayscale(1)" }}
        transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
      />
    </div>
  );
}

export default Help;
