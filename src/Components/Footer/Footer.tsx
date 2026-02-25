import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import FImg1 from "../../assets/images/Footer/uiux.png";
import FImg2 from "../../assets/images/Footer/frontend.png";
import FImg3 from "../../assets/images/Footer/backend.png";
import FImg4 from "../../assets/images/Footer/data.png";
import FImg5 from "../../assets/images/Footer/artificial.png";

function Footer() {
  return (
    <>
      <div className="px-16 relative pt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-3 bg-[#1B2037] xl:h-[700px]">
        <div className="flex flex-col gap-y-5 items-start">
          <p className="text-3xl lg:text-4xl font-semibold text-white">
            UpSkill
          </p>
          <p className="text-2xl md:text-3xl lg:text-2xl font-semibold text-white leading-12">
            Mempersiapkan Talenta Teknologi Muda Indonesia
          </p>
          <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">
            <button className="text-[10px] text-center text-white md:text-[15px] lg:text-[10px] xl:text-[18px] bg-[#0066C7] rounded-lg flex items-center justify-center px-5 py-2 gap-4">
              <FaWhatsapp className="text-xl  md:text-2xl lg:text-xl xl:text-2xl " />
              Mau Website Seperti Ini? Hubungi Saya
            </button>
          </a>
          <ul className="flex flex-wrap justify-start items-start gap-2 pt-2 xl:text-[18.8px] text-white">
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Berita
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Tentang Kami
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Karir
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Kebijakan Privasi
              </a>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="h-[16px] border-l-3 border-[#0066C7]"></span>
              <a href="#" className="text-[15px]">
                Syarat & Ketentuan
              </a>
            </li>
          </ul>
          <div className="flex justify-start w-full gap-20 xl:gap-40 items-center">
            <div className="relative">
              <p className="text-[15px] 2xl:text-[15px] text-white absolute z-10 text-nowrap">
                © Dibuat oleh <a className="text-blue-400" href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">Buminata</a>
              </p>
            </div>
            <div>
              <ul className="flex gap-2 xl:gap-3 items-center h-6 absolute z-10 ml-24">
                <li>
                  <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin className="xl:text-[20px] text-white" />
                  </a>
                </li>
                <li>
                  <a href="https://www.facebook.com/buminata" target="_blank" rel="noopener noreferrer">
                    <FaFacebook className="xl:text-[20px] text-white" />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/buminata" target="_blank" rel="noopener noreferrer">
                    <FaGithub className="xl:text-[20px] text-white" />
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/6287765876684" target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp className="xl:text-[20px] text-white" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
          <div className="bg-[#0099F4] rounded-xl col-span-1 flex flex-col items-around justify-start px-4 gap-5 py-4 w-full">
            <button className="bg-[#0066C7] rounded-xl text-white p-2 px-26 lg:px-8 xl:px-16 xl:text-[15px]">
              Kelas Anak-anak
            </button>
            <ul className="items-start gap-3 flex flex-col text-white text-[15px]">
              <li>Bootcamp Developer Anak</li>
              <li>Bootcamp Game Anak</li>
              <li>Bootcamp Engineer Anak</li>
            </ul>
          </div>

          <div className="bg-[#0099F4] rounded-xl col-span-1 flex flex-col items-around justify-start px-4 gap-5 py-4 w-full">
            <button className="bg-[#0066C7] rounded-xl text-white p-2 px-26 lg:px-8 xl:px-16 xl:text-[15px]">
              Kelas Utama
            </button>
            <ul className="items-start gap-3 flex flex-col text-white text-[15px]">
              <li className="flex gap-3">
                <img src={FImg1} alt="" /> <p>Desain UI-UX</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg2} alt="" /> <p>Pengembangan Front-End</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg3} alt="" /> <p>Pengembangan Back-End</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg4} alt="" /> <p>Analitik Data</p>
              </li>
              <li className="flex gap-3">
                <img src={FImg5} alt="" /> <p>Kecerdasan Buatan (AI)</p>
              </li>
            </ul>
          </div>

          <div className="map md:col-span-3 z-[2] overflow-hidden rounded-xl border-4 border-[#0099F4]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.2417242278!2d106.774124!3d-6.229728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e390c58f0b%3A0xc023cdd2244249a2!2sJakarta!5e0!3m2!1sid!2sid!4v1708860000000!5m2!1sid!2sid"
              width="100%"
              height="320"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi UpSkill"
            ></iframe>
          </div>
        </div>
        <img
          src="./jakarta_it_hub.png"
          alt="Jakarta IT Hub"
          className="absolute bottom-0 left-0 w-full opacity-10 pointer-events-none z-[1]"
        />
      </div>
    </>
  );
}

export default Footer;
