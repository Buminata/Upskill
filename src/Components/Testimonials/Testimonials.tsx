import { useEffect, useRef, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import goggleIcon from "../../assets/images/testim-images/google-icon.png";
import { FaStar } from "react-icons/fa";

import alumni1 from "../../assets/images/testim-images/alumni1.png";
import alumni2 from "../../assets/images/testim-images/alumni2.png";
import alumni3 from "../../assets/images/testim-images/alumni3.png";
import alumni4 from "../../assets/images/testim-images/alumni4.png";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

type Testimonial = {
  name: string;
  role: string;
  course: string;
  stars: number;
  feedback: string;
  avatar: string;
};

function Testimonials() {
  const swiperRef = useRef<SwiperType | null>(null); // <- Correct typing here

  const [isLoading, setIsLoading] = useState(true);
  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsLoading(false);
              observer.unobserve(entry.target);
            }, 900);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (observerRef.current) observer.observe(observerRef.current);
    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, []);

  const testimonials: Testimonial[] = [
    {
      name: "Rizky Pratama",
      role: "Frontend Engineer @ Gojek",
      course: "Bootcamp Frontend Development",
      stars: 5,
      feedback:
        "Program bootcamp di UpSkill bener-bener ngerubah hidup saya. Kurikulumnya sangat praktis dan mentornya aktif banget bantu kalau kita stuck. Sekarang saya udah kerja di salah satu tech giant Indonesia!",
      avatar: alumni1,
    },
    {
      name: "Siti Aminah",
      role: "UI/UX Designer @ Tokopedia",
      course: "Kursus Desain UI/UX",
      stars: 5,
      feedback:
        "Sebagai orang yang pindah jalur karir, UpSkill ngebantu banget memahami dasar desain sampe bikin portofolio yang matang. Fasilitas belajarnya juga nyaman dan sangat mendukung.",
      avatar: alumni2,
    },
    {
      name: "Bagus Setiawan",
      role: "Backend Developer @ Traveloka",
      course: "Bootcamp Backend Development",
      stars: 4,
      feedback:
        "Materi Node.js dan Database di sini mendalam banget. Nggak cuma diajarin coding, tapi juga arsitektur sistem yang bener. Sangat worth it buat yang mau jadi pro!",
      avatar: alumni3,
    },
    {
      name: "Larasati Putri",
      role: "Data Scientist @ Bukalapak",
      course: "Kursus Analitik Data",
      stars: 5,
      feedback:
        "Proses belajarnya 'Learning by Doing'. Kita langsung pegang data asli dan bikin visualisasi yang kepake di industri. Bener-bener berasa bedanya setelah lulus.",
      avatar: alumni4,
    },
  ];

  return (
    <div ref={observerRef} className="w-full bg-white py-20 px-5 md:px-16">
      <div>
        <div className="text-start mb-10">
          <h3 className="text-[#0099F4] text-lg font-semibold">Testimoni</h3>
          <h1 className="text-4xl font-bold">Dengar Langsung Dari Alumni Kami</h1>
        </div>

        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          spaceBetween={10}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.5 },
          }}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index} className="mb-48 2xl:mb-40 w-full">
              {isLoading ? (
                <div className="flex flex-col md:w-[100%] bg-neutral-100 lg:w-[350px] xl:w-[450px] h-[25em] animate-pulse rounded-xl p-4">
                  <div className="flex flex-col gap-2">
                    <div className="bg-neutral-300/50 mt-3 w-full h-4 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-4/5 h-4 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-full h-4 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-38 h-7 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-full h-56 mt-3 animate-pulse rounded-md"></div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-[21rem] border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-full px-3 h-12 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200">
                        <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <h4 className="text-[13px] leading-tight">
                          <span className="text-[#0099F4] font-bold">{item.name}</span>
                        </h4>
                        <p className="text-[10px] text-gray-500">{item.role}</p>
                      </div>
                    </div>
                    <BsThreeDots className="text-2xl text-gray-400 cursor-pointer" />
                  </div>

                  <p className="px-5 pt-5 text-base text-gray-700 h-24 overflow-hidden">{item.feedback}</p>

                  <div className="px-5 pt-3 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[11px] text-[#0066C7] font-medium">{item.course}</span>
                      <div className="flex gap-0.5 mt-0.5">
                        {[...Array(5)].map((_, i) => (
                          <FaStar key={i} className={`text-[12px] ${i < item.stars ? 'text-amber-400' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <button className="px-4 py-1.5 hover:bg-black duration-300 cursor-pointer hover:text-white border border-gray-300 text-[10px] rounded-md flex justify-center items-center gap-2">
                      <img src={goggleIcon} className="h-3" alt="Google Icon" />
                      Baca di Google
                    </button>
                  </div>

                  <div className="w-full h-[230px] border-t-4 border-[#0099F4] mt-5 bg-gray-100 relative">
                    <iframe
                      className="w-full h-full object-cover rounded-b-lg"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1&loop=1"
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Testimonials;
