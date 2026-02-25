import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">
      {/* Background Image */}
      <img
        src="./jakarta_it_hub.png"
        className="w-full h-full object-cover opacity-60 scale-105"
        alt="UpSkill Hero"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1223] via-transparent to-black/40"></div>

      {/* Hero Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
            Masa Depan Teknologi <br />
            Dimulai di <span className="text-[#0099F4]">UpSkill</span>
          </h1>

          <div className="text-xl sm:text-2xl md:text-3xl text-gray-200 font-medium h-12">
            <TypeAnimation
              sequence={[
                "Belajar Desain UI/UX",
                2000,
                "Belajar Frontend Development",
                2000,
                "Belajar Backend Development",
                2000,
                "Belajar Coding untuk Anak",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-gray-300 text-lg md:text-xl max-w-2xl"
        >
          Akselerasi karir IT Anda bersama mentor industri ahli.
          Dari titik nol hingga siap kerja.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <button className="bg-[#0099F4] hover:bg-blue-600 transition-all text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg">
            Mulai Belajar Sekarang
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all text-white border border-white/30 px-10 py-4 rounded-xl font-bold text-lg">
            Lihat Kurikulum
          </button>
        </motion.div>
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-10 left-10 hidden md:flex items-center gap-3 bg-white/10 backdrop-blur-lg p-3 rounded-2xl border border-white/10">
        <div className="w-12 h-12 bg-[#0099F4] rounded-xl flex items-center justify-center text-white font-bold text-xl">
          B
        </div>
        <div className="text-white">
          <p className="text-xs opacity-70">Pusat Belajar IT</p>
          <p className="font-bold">Jakarta, Indonesia</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
