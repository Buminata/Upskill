import video from "../../assets/upskill.png";

function Hero() {
  return (
    <div className="w-full h-screen relative">
      <video
        src={video}
        autoPlay
        loop
        muted
        className="w-full h-full object-cover"
        poster="./upskill.png"
      ></video>
    </div>
  );
}

export default Hero;
