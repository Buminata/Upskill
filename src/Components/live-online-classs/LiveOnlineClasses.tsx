import React from "react";
import PopularLiveCourses from "../popular-live-courses/PopularLiveCourses";
import { Rings } from "react-loader-spinner";

interface Step {
  step: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    step: "LANGKAH 1",
    title: "Pilih Kursus Anda",
    description:
      "Pilih dari berbagai kursus yang dirancang untuk sesuai dengan tujuan karir Anda. Baik Anda pemula atau pembelajar tingkat lanjut, temukan yang paling cocok untuk memulai perjalanan Anda di bidang teknologi.",
  },
  {
    step: "LANGKAH 2",
    title: "Belajar dengan Praktik Langsung",
    description:
      "Dapatkan akses langsung ke pelajaran interaktif dan tes praktik. Belajar sambil melakukan, dan dapatkan dukungan waktu nyata dari instruktur ahli kami kapan pun Anda membutuhkannya.",
  },
  {
    step: "LANGKAH 3",
    title: "Bangun Proyek Anda & Dapatkan Sertifikat",
    description:
      "Terapkan keterampilan baru Anda dalam proyek akhir menggunakan fasilitas interaktif kami. Setelah selesai, dapatkan sertifikat UpSkill yang diakui secara global.",
  },
];

interface StepCardProps {
  step: string;
  title: string;
  description: string;
}

const StepCard: React.FC<StepCardProps> = ({ step, title, description }) => (
  <div className="mb-10">
    <span className="bg-[#0066C7] text-white py-1 px-3 rounded-full">
      {step}
    </span>
    <p className="[@media(min-width:992px)]:w-auto text-sm md:text-[14px] leading-8 mt-3">
      <strong>
        {title} <br />
      </strong>
      {description}
    </p>
  </div>
);

const LiveOnlineClasses: React.FC = () => {

  return (
    <>
      <section className="px-8 md:px-16">
        <p className="text-[#7A6AF4] text-2xl mb-3 flex items-center justify-start">
          <span>Live</span>
          <span className="mt-1">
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
          <span>Kelas Online</span>
        </p>
        <p className="[@media(max-width:992px)]:text-5xl text-6xl">
          Belajar di Mana Saja!
        </p>

        <div className="mt-12 flex gap-12 [@media(max-width:992px)]:block h-auto">
          {/* Video Section */}
          <div
            className="
              [@media(max-width:992px)]:w-full
              [@media(max-width:1285px)]:w-[440px]
              [@media(max-width:1300px)]:w-[475px]
              [@media(min-width:1300px)]:w-[475px]
              flex-shrink-0 aspect-[10/9]
              bg-[#0066C7]
              rounded-3xl  
              object-cover
              overflow-hidden
              relative
            "
          >
            <iframe
              className="w-full h-full absolute object-cover"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&playlist=dQw4w9WgXcQ"
              title="Live Class Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>


          </div>

          {/* Steps Section */}
          <div
            className="
              [@media(max-width:992px)]:px-5 
              [@media(max-width:992px)]:mt-14   
              w-full 
              [@media(max-width:1027px)]:w-full 
              [@media(min-width:1027px)]:w-[600px]
            "
          >
            {steps.map((item, index) => (
              <StepCard
                key={index}
                step={item.step}
                title={item.title}
                description={item.description}
              />
            ))}

            <p className="text-lg -mt-5 font-semibold">
              Sertifikasi ini tidak hanya memvalidasi keahlian Anda tetapi juga dapat meningkatkan prospek penghasilan Anda hingga 30%.
            </p>
          </div>
        </div>

        <PopularLiveCourses />
      </section>
    </>
  );
};

export default LiveOnlineClasses;
