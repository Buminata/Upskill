import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaTelegram,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import FImg1 from "../../assets/images/Footer/uiux.png";
import FImg2 from "../../assets/images/Footer/frontend.png";
import FImg3 from "../../assets/images/Footer/backend.png";
import FImg4 from "../../assets/images/Footer/data.png";
import FImg5 from "../../assets/images/Footer/artificial.png";
// import FImg6 from "../../assets/Footer/SVG.png";
import FImg7 from "../../assets/images/Footer/darlaman2.png";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";

const GOOGLE_MAPS_API_KEY = "YOUR_GOOGLE_MAPS_API_KEY"; // Replace with a valid API key

function Footer() {
  const center = { lat: 34.5165, lng: 69.1653 };

  return (
    <>
      <div className="px-16 relative pt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-3 bg-[#1B2037] xl:h-[700px]">
        <div className="flex flex-col gap-y-5 items-start">
          <p className="text-3xl lg:text-4xl font-semibold text-white">
            Upskill
          </p>
          <p className="text-2xl md:text-3xl lg:text-2xl font-semibold text-white leading-12">
            Preparing Young Tech Talent Of Afghanistan
          </p>
          <a href="https://hkarimi.vercel.app/" target="_blank">
            <button className="text-[10px] text-center text-white md:text-[15px] lg:text-[10px] xl:text-[18px] bg-[#0066C7] rounded-lg flex items-center justify-center px-5 py-2 gap-4">
            <FaWhatsapp className="text-xl  md:text-2xl lg:text-xl xl:text-2xl " />
            Want a Website Like This? Contact me
          </button>
          </a>
          <ul className="flex flex-wrap justify-start items-start gap-2 pt-2 xl:text-[18.8px] text-white">
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                News
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Discover Us
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Careers
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Privacy Policy
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Terms & Conditions
              </a>
            </li>
          </ul>
          <div className="flex justify-start w-full gap-20 xl:gap-40 items-center">
            <div className="relative ">
              <p className="text-[15px] 2xl:text-[15px] text-white absolute z-10 text-nowrap ">
                © Made by <a className="text-blue-400" href="https://www.linkedin.com/in/hamid-karimi-0479a72b2/" target="_blank">Hamid Karimi</a>
              </p>
            </div>
            <div>
              <ul className="flex gap-2 xl:gap-3 items-center h-6 absolute z-10 ml-24">
  <li>
    <a href="https://www.linkedin.com/in/hamid-karimi-0479a72b2" target="_blank" rel="noopener noreferrer">
      <FaLinkedin className="xl:text-[20px] text-white" />
    </a>
  </li>
  <li>
    <a href="https://www.facebook.com/people/Hamid-Karimi/100090254793971/?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer">
      <FaFacebook className="xl:text-[20px] text-white" />
    </a>
  </li>
  <li>
    <a href="https://github.com/hamidukarimi" target="_blank" rel="noopener noreferrer">
      <FaGithub className="xl:text-[20px] text-white" />
    </a>
  </li>
  <li>
    <a href="https://wa.me/93788198073" target="_blank" rel="noopener noreferrer">
      <FaWhatsapp className="xl:text-[20px] text-white" />
    </a>
  </li>
</ul>

            </div>
          </div>
        </div>
        {/* cards  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
          <div className="bg-[#0099F4] rounded-xl col-span-1 flex flex-col items-around justify-start px-4 gap-5 py-4 w-full">
            <button className="bg-[#0066C7] rounded-xl text-white p-2 px-26 lg:px-8 xl:px-16 xl:text-[15px]">
              Kids Classes
            </button>
            <ul className="items-start gap-3 flex flex-col text-white text-[15px]">
              <li>Kids Developer Bootcamp</li>
              <li>Kids Game Bootcamp</li>
              <li>Kids Engineer Bootcamp</li>
            </ul>
          </div>

          <div className=" bg-[#0099F4] rounded-xl col-span-1 flex flex-col items-around justify-start px-4 gap-5 py-4 w-full">
            <button className="bg-[#0066C7] rounded-xl text-white p-2 px-26 lg:px-8 xl:px-16 xl:text-[15px]">
              Life Classes
            </button>
            <ul className="items-start gap-3 flex flex-col text-white text-[15px]">
              <li className="flex gap-3">
                <img src={FImg1} alt="" /> <p>UI-UX Design</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg2} alt="" /> <p>Front-End Development</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg3} alt="" /> <p>Back-End Development</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg4} alt="" /> <p>Data Analytics</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg5} alt="" /> <p>Artificial Intelligence (AI)</p>
              </li>
            </ul>
          </div>

          <div className="map md:col-span-3 z-[2]">
            <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
              <div className="h-80 w-full">
                <Map center={center} zoom={15}>
                  <Marker position={center} />
                </Map>
              </div>
            </APIProvider>
          </div>
        </div>
        {/* <img src={FImg6} alt="" className="absolute bottom-0 left-32 w-80 md:w-[83%] lg:w-[85%] xl:w-[50%] z-[1]"/> */}
        <img
          src={FImg7}
          alt=""
          className="absolute bottom-0 left-32 w-74 hidden md:block md:w-[83%] lg:w-[90%] lg:left-5  xl:w-[80%] z-[1]"
        />
      </div>
    </>
  );
}

export default Footer;
