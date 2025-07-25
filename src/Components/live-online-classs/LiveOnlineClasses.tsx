import React, { useState, useRef } from "react";

import liveClassVideo from "../../assets/upskill.png";
import { FaPause, FaPlay } from "react-icons/fa";
import PopularLiveCourses from "../popular-live-courses/PopularLiveCourses";
import { Rings } from "react-loader-spinner";

interface Step {
  step: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    step: "STEP 1",
    title: "Choose Your Course",
    description:
      "Select from a variety of courses designed to match your career goals. Whether you’re a beginner or an advanced learner, find the perfect fit to start your journey in tech.",
  },
  {
    step: "STEP 2",
    title: "Learn with Hands-On Practice",
    description:
      "Get immediate access to interactive lessons and practice tests. Learn by doing, and get real-time support from our expert instructors whenever you need it.",
  },
  {
    step: "STEP 3",
    title: "Build Your Project & Get Certified",
    description:
      "Apply your new skills in a final project using our interactive playground. Once completed, earn your TeachMeCode diploma, accredited by the Dubai government and recognized globally.",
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
  // Create a ref for the video element, with correct type annotation
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playVideo, setPlayVideo] = useState<boolean>(false);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setPlayVideo(false);
      } else {
        videoRef.current.pause();
        setPlayVideo(true);
      }
    }
  };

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
          <span>Online Classes</span>
        </p>
        <p className="[@media(max-width:992px)]:text-5xl text-6xl">
          Learn Anywhere!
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
            <video
              onClick={togglePlayPause}
              className="w-full h-full absolute object-cover"
              ref={videoRef}
              src={liveClassVideo}
              autoPlay
              muted
              loop
              poster="./upskill.png"
            />

            <span
              onClick={togglePlayPause}
              className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 rounded-full bg-[#0066C7] ${
                playVideo ? "block" : "hidden"
              }`}
              aria-hidden="true"
            >
              {playVideo ? (
                <FaPlay className="text-2xl text-white" />
              ) : (
                <FaPause className="text-2xl text-white" />
              )}
            </span>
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
              This certification not only validates your expertise but can also
              boost your earning prospects by up to 30%.
            </p>
          </div>
        </div>

        <PopularLiveCourses />
      </section>
    </>
  );
};

export default LiveOnlineClasses;
