import { BsThreeDots } from "react-icons/bs";
import { FaPause, FaPlay } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import goggleIcon from "../../assets/images/testim-images/google-icon.png";
// import vid from "../../assets/images/testim-images/Upskill proudly stands as Afghanistan's leading platform.mp4s";
import vid from "../../assets/upskill.png";
import camaIcon from "../../assets/images/testim-images/cama-icons.png";
// import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Type definition for testimonial data
type Testimonial = {
  name: string;
  role: string;
  feedback: string;
  video: string;
};
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Testimonials() {
  // State to track video play/pause
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const swiperRef = useRef<null>(null);

  // Function to toggle play/pause for videos
  const togglePlay = (index: number) => {
    const video = videoRefs.current[index];

    if (video && video.paused) {
      video.play();
      setPlayingVideo(index);
      // Stop Swiper autoplay when the video is playing
      if (swiperRef.current) {
        swiperRef.current.autoplay.stop();
      }
    }
  };
  const togglePause = (index: number) => {
    const video = videoRefs.current[index];

    if (video) {
      video.pause();
      setPlayingVideo(null);
      // Restart Swiper autoplay when the video is paused
      if (swiperRef.current) {
        swiperRef.current.autoplay.start();
      }
    }
  };
  // useEffect(() => {
  //   // window.scrollTo(() => {
  //   setTimeout(() => setIsLoading(false), 4000);
  //   // });
  // }, []);
  const [isLoading, setIsLoading] = useState(true);

  // Testimonials Data
  const testimonials: Testimonial[] = [
    {
      name: "Arhamh Alshamsi",
      role: "Web Developer",
      feedback:
        "Ms. Marwa is the best. The place is clean and smells nice. Beginner friendly, I recommend it.",
      video: vid,
    },
    {
      name: "John Doe",
      role: "Software Engineer",
      feedback:
        "The experience was amazing! The instructors are knowledgeable, and I learned a lot.",
      video: vid,
    },
    {
      name: "Jane Smith",
      role: "UI/UX Designer",
      feedback:
        "A wonderful learning environment with great resources. Highly recommended!",
      video: vid,
    },
    {
      name: "Jane Smith",
      role: "UI/UX Designer",
      feedback:
        "A wonderful learning environment with great resources. Highly recommended!",
      video: vid,
    },
  ];

  const observerRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsLoading(false); // Stop loading when component is in view
              observer.unobserve(entry.target); // Stop observing after it's loaded
            }, 900);
          }
        });
      },
      {
        threshold: 0.5, // Trigger when at least 50% of the component is visible
      }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    // Cleanup observer on component unmount
    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, []);

  return (
    <div ref={observerRef} className="w-full bg-white py-20 px-5 md:px-16">
      <div className="">
        {/* Section Header */}
        <div className="text-start mb-10">
          <h3 className="text-[#F16522] text-lg ">Testimonials</h3>
          <h1 className="text-4xl font-bold">Hear From Our Alumni</h1>
        </div>

        {/* Swiper Carousel */}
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
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)} // Store Swiper instance
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index} className="mb-48 2xl:mb-40 w-full">
              {isLoading ? (
                <div className="flex flex-col md:w-[100%] bg-neutral-100 lg:w-[350px] xl:w-[450px] h-[25em] animate-pulse rounded-xl p-4 ">
                  <div className="flex flex-col gap-2">
                    <div className="bg-neutral-300/50 mt-3 w-full h-4 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-4/5 h-4 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-full h-4 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-38 h-7 animate-pulse rounded-md"></div>
                    <div className="bg-neutral-300/50 w-full h-56 mt-3 animate-pulse rounded-md"></div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-[21rem] border border-gray-900 rounded-lg">
                  {/* Card Header */}
                  <div className="w-full px-3 h-12 border-b border-gray-300 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <img
                        src={camaIcon}
                        alt="User Avatar"
                        className="w-6 h-6"
                      />
                      <h4 className="text-sm">
                        <span className="text-[#F16522] font-bold">
                          {item.name}
                        </span>{" "}
                        - {item.role}
                      </h4>
                    </div>
                    <BsThreeDots className="text-2xl text-gray-900 cursor-pointer" />
                  </div>

                  {/* Card Body */}
                  <p className="px-5 pt-5 text-lg 2xl:text-lg">
                    {item.feedback}
                  </p>

                  {/* Card Button */}
                  <button className="px-8 py-2 hover:bg-black duration-300 cursor-pointer hover:text-white border mx-5 mt-3 text-sm rounded-md flex justify-center items-center gap-2">
                    <img src={goggleIcon} className="h-5" alt="Google Icon" />
                    Read On Google
                  </button>

                  {/* Card Video */}
                  <div className="w-full h-[253px] border-t-4 border-[#0066C7] mt-5 bg-gray-300 relative">
                    <video
                      ref={(el) => (videoRefs.current[index] = el)}
                      src={item.video}
                      onMouseOver={() => togglePlay(index)}
                      onMouseLeave={() => togglePause(index)}
                      loop
                      className="w-full cursor-pointer h-full object-cover rounded-b-lg"
                      poster="./upskill.png"
                    />
                    <span
                      className={`w-14 h-14 flex justify-center items-center rounded-full absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-70`}
                    >
                      <button onMouseOver={() => togglePlay(index)}>
                        {playingVideo === index ? (
                          // <FaPause className="text-blue-400 h-7 w-10" />
                          <button className="relative">
                            <FaPlay className="text-5xl text-[#0099F4]" />
                            <FaPause className="absolute text-[16px] text-white top-0 left-1/2 transform -translate-x-[80%] translate-y-[100%] transition duration-300" />
                          </button>
                        ) : (
                          // <FaPlay className="text-blue-400 h-7 w-10" />
                          <button className="relative">
                            <FaPlay className="text-5xl text-[#0099F4]" />
                            <FaPlay className="absolute text-2xl text-white top-0 left-1/2 transform -translate-x-[60%] translate-y-[50%] transition duration-300" />
                          </button>
                        )}
                      </button>
                    </span>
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
