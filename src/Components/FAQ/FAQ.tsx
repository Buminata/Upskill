import React, { useState } from "react";

interface MenuItem {
  id: number;
  title: string;
  content: string;
}

const FAQ: React.FC = () => {
  const [openSection, setOpenSection] = useState<number | null>(5);

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  const menuItems: MenuItem[] = [
    {
      id: 1,
      title: "Di mana lokasi kursus tatap muka?",
      content:
        "Kursus tatap muka kami berlokasi di Jakarta, Indonesia. Kami menyediakan fasilitas belajar yang nyaman dan modern untuk mendukung proses pembelajaran Anda.",
    },
    {
      id: 2,
      title: "Apakah ada sertifikat setelah lulus?",
      content:
        "Ya, setiap peserta yang menyelesaikan kursus dan proyek akhir dengan sukses akan menerima sertifikat resmi dari UpSkill yang diakui oleh mitra industri kami.",
    },
    {
      id: 3,
      title: "Apakah ada bantuan penyaluran kerja?",
      content:
        "Kami memberikan bimbingan karir intensif, mulai dari pembuatan resume hingga persiapan portofolio. Kami juga menghubungkan lulusan terbaik kami dengan jaringan mitra perusahaan kami.",
    },
    {
      id: 4,
      title: "Berapa biaya kursusnya?",
      content:
        "Biaya kursus bervariasi tergantung pada program yang Anda pilih. Kami juga sering mengadakan promo khusus dan cicilan pendidikan. Silakan hubungi admin WhatsApp kami untuk detailnya.",
    },
  ];
  const menuItems2: MenuItem[] = [
    {
      id: 5,
      title: "Apa saja kursus yang tersedia?",
      content:
        "Kami menawarkan berbagai kursus mulai dari Desain UI/UX, Pengembangan Frontend (React, Next.js), Backend (Node.js), Python, hingga kelas khusus Coding untuk Anak-anak.",
    },
    {
      id: 6,
      title: "Apakah kursus ini cocok untuk pemula?",
      content:
        "Sangat cocok! Sebagian besar kurikulum kami dirancang mulai dari tingkat dasar (pemula) sehingga siapa pun bisa mulai belajar teknologi meskipun tanpa latar belakang IT.",
    },
    {
      id: 7,
      title: "Kapan kelas terbaru dimulai?",
      content:
        "Pendaftaran dibuka setiap bulan. Kami memiliki jadwal kelas hari kerja (Senin-Jumat) dan kelas khusus akhir pekan (Sabtu-Minggu) untuk profesional yang sibuk.",
    },
    {
      id: 8,
      title: "Bagaimana sistem pembelajarannya?",
      content:
        "Kami menggunakan metode 'Learning by Doing'. Anda tidak hanya belajar teori, tetapi langsung mempraktikkannya melalui proyek dunia nyata yang bisa menjadi portofolio Anda.",
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center font-medium gap-10 w-full py-20">
      <h1 className="text-3xl text-center font-normal sm:text-5xl">
        {" "}
        Pertanyaan yang Sering Diajukan{" "}
      </h1>

      <div className="flex-row md:flex items-start justify-center gap-5 px-5 md:px-16 w-full">
        <div className="w-full gap-10 flex flex-col">
          {menuItems2.map((data) => (
            <div key={data.id} className="">
              <div
                onClick={() => toggleSection(data.id)}
                className={`shadow-sm md:shadow-md rounded-md flex flex-col justify-center items-start px-10 py-6 gap-4 w-full overflow-hidden cursor-pointer bg-white transition-all`}
              >
                <div className="flex gap-4 items-center justify-start w-full">
                  {/* Button Of Plus and minus */}
                  <div className="relative flex-shrink-0">
                    <div
                      className={`${openSection === data.id ? "rotate-0" : "rotate-90"
                        } absolute top-0 w-5 h-[3px] bg-[#0066C7] duration-400 Transition-all`}
                    ></div>
                    <div className="w-5 h-[3px] bg-[#0066C7]"></div>
                  </div>
                  {/* Tittle */}
                  <h1 className="text-sm md:text-[16px] lg:text-[18px] font-semibold text-left">
                    {data.title}
                  </h1>
                </div>
                <div
                  className={`duration-500 Transition-all overflow-hidden ${openSection === data.id ? "max-h-[500px] opacity-100 mt-2" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="text-[12px] md:text-[14px] lg:text-[15px] text-gray-700 leading-relaxed">
                    {data.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full gap-10 flex flex-col mt-10 md:mt-0">
          {menuItems.map((data) => (
            <div key={data.id} className="">
              <div
                onClick={() => toggleSection(data.id)}
                className={`shadow-sm md:shadow-md rounded-md flex flex-col justify-center items-start px-10 py-6 gap-4 w-full overflow-hidden cursor-pointer bg-white transition-all`}
              >
                <div className="flex gap-4 items-center justify-start w-full">
                  {/* Button Of Plus and minus */}
                  <div className="relative flex-shrink-0">
                    <div
                      className={`${openSection === data.id ? "rotate-0" : "rotate-90"
                        } absolute top-0 w-5 h-[3px] bg-[#0066C7] duration-400 Transition-all`}
                    ></div>
                    <div className="w-5 h-[3px] bg-[#0066C7]"></div>
                  </div>
                  {/* Tittle */}
                  <div className="text-sm md:text-[16px] lg:text-[18px] font-semibold text-left">
                    {data.title}
                  </div>
                </div>
                <div
                  className={`duration-500 Transition-all overflow-hidden ${openSection === data.id ? "max-h-[500px] opacity-100 mt-2" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="text-[12px] md:text-[14px] lg:text-[15px] text-gray-700 leading-relaxed">
                    {data.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
