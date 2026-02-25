
import { FaFacebook, FaLinkedin, FaTelegram, FaTiktok, FaYoutube } from "react-icons/fa";
import FImg1 from "../../assets/Footer/uiux.png";
import FImg2 from "../../assets/Footer/frontend.png";
import FImg3 from "../../assets/Footer/backend.png";
import FImg4 from "../../assets/Footer/data.png";
import FImg5 from "../../assets/Footer/artificial.png";
// import FImg6 from "../../assets/Footer/SVG.png";
import FImg7 from "../../assets/Footer/darlaman2.png";
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY'; // Replace with a valid API key

function Footer() {
  const center = { lat: -6.2088, lng: 106.8456 };

  return (
    <>
      <div className="px-12 relative pt-20 grid grid-cols-1 lg:grid-cols-2 gap-3 bg-[#1B2037] xl:h-[800px]">
        <div className="flex flex-col gap-y-5 items-start">
          <p className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white">Upskill</p>
          <p className="text-2xl md:text-3xl lg:text-3xl xl:text-4xl font-bold text-white leading-12">Preparing Young Tech Talent Of Indonesia</p>
          <button className="text-[10px] pt-2 text-center md: py-1 px-8 text-white md:text-[15px] lg:text-[10px] xl:text-[20px] bg-[#0066C7] rounded-lg flex gap-4">
            <FaTelegram className="text-xl  md:text-2xl lg:text-xl xl:text-3xl " /> Explore Our Development-Focused Telegram Group
          </button>
          <ul className="flex flex-wrap justify-start items-start gap-2 pt-2 xl:text-[18.8px] text-white">
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]">
              </span><a href="#" className="text-[16]">News</a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]">
              </span><a href="#" className="text-[16]">Discover Us</a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]">
              </span><a href="#" className="text-[16]">Careers</a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]">
              </span><a href="#" className="text-[16]">Privacy Policy</a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]">
              </span><a href="#" className="text-[16]">Terms & Conditions</a>
            </li>
          </ul>
          <div className="flex flex-col-2 gap-18 md:gap-60 lg:gap-20 xl:gap-60 items-center">
            <div><p className="text-[16px] xl:text-[19px] text-white ">© Upskill Institute 2025</p></div>
            <div>
              <ul className="flex gap-2 xl:gap-3 items-center h-6">
                <li><a href="https://www.facebook.com/buminata" target="_blank" rel="noopener noreferrer"><FaFacebook className="xl:text-[22px] text-white" /></a></li>
                <li><a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank" rel="noopener noreferrer"><FaLinkedin className="xl:text-[22px] text-white" /></a></li>
                <li><a href=""><FaYoutube className="xl:text-[22px] text-white" /></a></li>
                <li><a href=""><FaTiktok className="xl:text-[22px] text-white" /></a></li>
              </ul>
            </div>
          </div>
        </div>
        {/* cards  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2  ">
          <div className="Kids bg-[#0099F4] rounded-xl col-span-1 flex flex-col items-center p-4  ">
            <button className="bg-[#0066C7] rounded-xl text-white p-3 px-26 lg:px-8 xl:px-24 xl:text-[18px]">Kids Classes</button>
            <ul className="space-y-2 items-center text-white pt-3 pr-22 lg:pr-1 lg:p-0 lg:pt-4 xl:pr-10 xl:text-[18px]">
              <li>Kids Developer Bootcamp</li>
              <li>Kids Game Bootcamp</li>
              <li>Kids Engineer Bootcamp</li>
            </ul>
          </div>

          <div className="life bg-[#0099F4] rounded-xl md:col-span-2 flex flex-col items-center pt-4 pb-3 z-[2]">
            <button className="bg-[#0066C7] rounded-xl text-white p-3 px-28 lg:px-20 xl:px-28 xl:text-[18px]"> Life Classes</button>
            <ul className="space-y-4 gap-5 text-white pr-18 pt-5 lg:pr-12 lg:p-2 lg:pt-4 xl:pr-12 xl:text-[18px]">
              <li className="flex gap-3"><img src={FImg1} alt="" /> <p>UI-UX Design</p></li>
              <li className="flex gap-3"><img src={FImg2} alt="" /> <p>Front-End Development</p></li>
              <li className="flex gap-3"><img src={FImg3} alt="" /> <p>Back-End Development</p></li>
              <li className="flex gap-3"><img src={FImg4} alt="" /> <p>Data Analytics</p></li>
              <li className="flex gap-3"><img src={FImg5} alt="" /> <p>Artificial Intelligence (AI)</p></li>
            </ul>
          </div>

          <div className="map md:col-span-3 z-[2]">
            <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
              <div className="h-80 w-full">
                <Map
                  center={center}
                  zoom={15}
                >
                  <Marker position={center} />
                </Map>
              </div>
            </APIProvider>
          </div>
        </div>
        {/* <img src={FImg6} alt="" className="absolute bottom-0 left-32 w-80 md:w-[83%] lg:w-[85%] xl:w-[50%] z-[1]"/> */}
        <img src={FImg7} alt="" className="absolute bottom-0 left-32 w-74 hidden md:block md:w-[83%] lg:w-[90%] lg:left-5  xl:w-[80%] z-[1]" />

      </div>
    </>
  );
}

export default Footer;
