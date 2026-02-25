import { TypeAnimation } from "react-type-animation";
import { FaBars, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { useEffect, useState } from "react";
import { LiaLinkedin } from "react-icons/lia";
import { Rings } from "react-loader-spinner";
import record from "../../assets/images/Navbar-Hero/record.png";
import kids from "../../assets/images/Navbar-Hero/kids.png";
import call from "../../assets/images/Navbar-Hero/call.png";
import figma from "../../assets/images/Navbar-Hero/figma.png";
import light from "../../assets/images/Navbar-Hero/brainpad.png";
import dog from "../../assets/images/Navbar-Hero/dog.png";
import exp from "../../assets/images/Navbar-Hero/express.png";
import html from "../../assets/images/Navbar-Hero/html.png";
import java from "../../assets/images/Navbar-Hero/laravel.png";
import laravel from "../../assets/images/Navbar-Hero/java.png";
import pands from "../../assets/images/Navbar-Hero/pandas.png";
import pythonimg from "../../assets/images/Navbar-Hero/python.png";
import scratch from "../../assets/images/Navbar-Hero/scratch.png";
import dots from "../../assets/images/Navbar-Hero/dots.png";
import { GoArrowUpRight } from "react-icons/go";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  // const phoneNumber = "+6287765876684";

  // message for whatsapp
  //   const message = `Hello Upskill Team!

  // I came across your website and I'm interested in your online courses and physical classes. Could you please provide more details?

  // Thank you!`;

  // const handleWhatsappChat = () => {
  //   const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
  //     message
  //   )}`;
  //   window.open(url, "_blank");
  // };
  // End of Whatsapp Chat

  // sm and md screen menu state
  const [menuState, setMenuState] = useState<boolean>(true);

  // Courses use state
  const [courses, setCourses] = useState<boolean>(false);

  useEffect(() => {
    setCourses(false);
    window.scrollTo(0, 0);
  }, [location]);

  // ui/ux state
  const [uiUx, setUiUx] = useState<boolean>(false);
  const [frontend, setFrontend] = useState<boolean>(false);
  const [backend, setBackend] = useState<boolean>(false);
  const [python, setPython] = useState<boolean>(false);
  const [mobile, setMobile] = useState<boolean>(false);
  const [fullstack, setFullstack] = useState<boolean>(false);
  const [pytfand, setPytfand] = useState<boolean>(false);
  const [JuniorDeveloper, setJuniorDeveloper] = useState<boolean>(false);
  const [JuniorGamer, setJuniorGamer] = useState<boolean>(false);
  const [JunoirEngineer, setJunoirEngineer] = useState<boolean>(false);

  let timeoutId: number | undefined = undefined;

  const handleMouseEnter = () => {
    clearTimeout(timeoutId); // Prevent hiding if mouse returns
    setCourses(true);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => {
      setCourses(false);
    }, 100); // Wait 2 seconds before hiding
  };
  return (
    <>
      {/* main section start */}
      <main className="w-full relative">
        {/* Navbar start */}
        <div className="w-full h-auto fixed top-0 left-0 flex justify-center items-center mt-4 z-50">
          <nav className="bg-white w-[93%] xl:w-[90%] p-4 h-auto shadow-lg rounded-lg relative">
            <div
              className={`${menuState ? "h-[25px] lg:h-[45px]" : "h-[500px]"
                } duration-500 overflow-hidden `}
            >
              {/* logo and menu btn div start */}
              <div className="flex justify-between items-center w-full h-auto">
                {/* upskill logog text start */}
                <NavLink to="/Home">
                  <div>
                    <TypeAnimation
                      sequence={[`<UpSkill/>`, 1000]}
                      speed={50}
                      repeat={Infinity}
                      className="text-[1rem] lg:text-[1.2rem] font-bold text-[#0099F4]"
                    />
                  </div>
                </NavLink>

                {/* upskill logog text end */}
                {/* ul start */}

                <ul className="lg:flex items-center justify-center gap-3 text-gray-500 lg:text-sm hidden">
                  <li
                    className="hover:bg-gray-100 font-semibold text-[16px] hover:text-black duration-300 p-2 rounded-md cursor-default"
                    onMouseOver={handleMouseEnter}
                    onMouseOut={handleMouseLeave}
                  >
                    <NavLink
                      to="/AllCourses"
                      className={({ isActive }) =>
                        isActive ? "bg-gray-100" : ""
                      }
                    >
                      <p>Kursus</p>
                    </NavLink>

                    {/* {courses && ( */}
                    <div
                      className={`
                        ${courses ? "h-[490px]" : "h-[0px]"}
                        absolute top-[75px] duration-700 overflow-hidden left-0 w-full bg-gray-100 rounded-md`}
                    >
                      {/* main container start */}
                      {/* main container start */}
                      <div className="grid grid-cols-3 w-full h-full ">
                        <div className=" h-full col-span-2 grid grid-cols-1 ">
                          <div className="flex p-1">
                            <div className="flex-grow  p-2">
                              <h1 className="text-black font-medium text-lg ms-3">
                                Kursus Paruh Waktu
                              </h1>
                              {/* menu card start */}
                              <div className="flex flex-col gap-2 mt-2 ">
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setUiUx(true)}
                                  onMouseOut={() => setUiUx(false)}
                                >
                                  <img src={figma} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <h1 className="text-black  text-sm ">
                                        Web Design in figma
                                      </h1>
                                      <p className="text-black font-medium mt-1">
                                        Desain UI/UX
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setFrontend(true)}
                                  onMouseOut={() => setFrontend(false)}
                                >
                                  <img src={html} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <h1 className="text-black  text-sm ">
                                        HTMl , CSS , & JavaScrip
                                      </h1>
                                      <p className="text-black font-medium mt-1">
                                        Pengembangan Front-End
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setBackend(true)}
                                  onMouseOut={() => setBackend(false)}
                                >
                                  <img src={laravel} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <h1 className="text-black  text-sm ">
                                        PHP , MySQL & Laravel
                                      </h1>
                                      <p className="text-black font-medium mt-1">
                                        Pengembangan Back-End
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setPython(true)}
                                  onMouseOut={() => setPython(false)}
                                >
                                  <img
                                    src={pythonimg}
                                    alt=""
                                    className="w-10"
                                  />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <h1 className="text-black  text-sm ">
                                        Data Analytics & web Development
                                      </h1>
                                      <p className="text-black font-medium mt-1">
                                        Dasar-dasar Python
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setMobile(true)}
                                  onMouseOut={() => setMobile(false)}
                                >
                                  <img src={java} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <h1 className="text-black  text-sm ">
                                        Java & Android Studio
                                      </h1>
                                      <p className="text-black font-medium mt-1">
                                        Pengembangan Mobile
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                              </div>
                              {/* menu card end */}
                            </div>
                            <div className="flex-grow  p-2  border-l-2">
                              <h1 className="text-black font-medium text-lg ms-3">
                                Bootcamp Intensif
                              </h1>
                              {/* menu card start */}
                              <div className="flex flex-col gap-3 mt-3 ">
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setFullstack(true)}
                                  onMouseOut={() => setFullstack(false)}
                                >
                                  <img src={exp} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <p className="text-black font-medium mt-1 text-md">
                                        Pengembangan Full-Stack
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setPytfand(true)}
                                  onMouseOut={() => setPytfand(false)}
                                >
                                  <img src={pands} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <p className="text-black font-medium mt-1 text-md">
                                        Dasar-dasar Python
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setJuniorDeveloper(true)}
                                  onMouseOut={() => setJuniorDeveloper(false)}
                                >
                                  <img src={light} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <p className="text-black font-medium mt-1 text-md">
                                        Junior Developer
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setJunoirEngineer(true)}
                                  onMouseOut={() => setJunoirEngineer(false)}
                                >
                                  <img src={dog} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <p className="text-black font-medium mt-1 text-md">
                                        Junior Engineer
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                                <div
                                  className="flex items-center gap-3 hover:bg-gray-200 duration-300 p-2 rounded-md group cursor-pointer"
                                  onMouseOver={() => setJuniorGamer(true)}
                                  onMouseOut={() => setJuniorGamer(false)}
                                >
                                  <img src={scratch} alt="" className="w-10" />
                                  <div className="flex items-center justify-between relative w-full">
                                    <div>
                                      <p className="text-black font-medium mt-1 text-md">
                                        Junior Gamer
                                      </p>
                                    </div>
                                    <GoArrowUpRight className="absolute right-0 bottom-0 text-2xl group-hover:-translate-y-1 group-hover:translate-x-1 duration-500" />
                                  </div>
                                </div>
                              </div>
                              {/* menu card end */}
                            </div>
                          </div>
                          <div className="w-full h-auto p-2">
                            <NavLink to="/AllCourses">
                              <button className="bg-[#0066C7] relative hover:bg-[#0099F4] duration-300 group overflow-hidden w-full h-auto p-3 rounded-md text-white text-1xl font-medium font-sans">
                                Lihat Semua Kursus
                                <MdOutlineKeyboardArrowRight className="absolute right-0 top-3 text-2xl translate-x-5 group-hover:-translate-x-0 duration-300" />
                              </button>
                            </NavLink>
                          </div>
                        </div>
                        <div className=" h-full p-2">
                          <div className="w-full h-full p-3 bg-[#0066C7] rounded-md">
                            <div className="w-full h-full bg-white rounded-md">
                              <div>
                                <div className="flex items-center justify-between p-2 border-b-[1.5px]">
                                  <p>
                                    Part Time{" "}
                                    <span className="text-black font-medium">
                                      Kids
                                    </span>{" "}
                                    /{" "}
                                    <span className="text-black font-medium">
                                      24
                                    </span>{" "}
                                    Hours
                                  </p>
                                  <img src={dots} alt="" />
                                </div>
                                <div className="flex flex-col items-start gap-2 p-4 border-b-[1.5px]">
                                  <p className="p-2 bg-[#0066C7] rounded-lg text-white text-xs">
                                    PEMBELAJARAN TATAP MUKA
                                  </p>
                                  <h1 className="text-black text-lg font-medium">
                                    {uiUx
                                      ? "UI/UX Design"
                                      : frontend
                                        ? "Front-End Development"
                                        : backend
                                          ? "Back-End Development"
                                          : python
                                            ? "Python Fundamentals"
                                            : mobile
                                              ? "Moblie Development"
                                              : fullstack
                                                ? "Full-Stack Development"
                                                : pytfand
                                                  ? "Python Fundamentals"
                                                  : JuniorDeveloper
                                                    ? "Junoir Developer"
                                                    : JuniorGamer
                                                      ? "Junoir Gamer"
                                                      : JunoirEngineer
                                                        ? "Junoir Engineer"
                                                        : "UI/UX Design"}
                                  </h1>
                                  <p>
                                    {uiUx
                                      ? "Explore the features of Figma and learn how to create exceptional web and"
                                      : frontend
                                        ? " Have the skills to create their own websites, transforming into a coding"
                                        : backend
                                          ? " Have the skills to create their own websites, transforming into a coding"
                                          : python
                                            ? " Have the skills to create their own websites, transforming into a coding"
                                            : mobile
                                              ? " Have the skills to create their own websites, transforming into a coding"
                                              : fullstack
                                                ? " Have the skills to create their own websites, transforming into a coding"
                                                : pytfand
                                                  ? " Have the skills to create their own websites, transforming into a coding"
                                                  : JuniorDeveloper
                                                    ? " Have the skills to create their own websites, transforming into a coding"
                                                    : JuniorGamer
                                                      ? " Have the skills to create their own websites, transforming into a coding"
                                                      : JunoirEngineer
                                                        ? " Have the skills to create their own websites, transforming into a coding"
                                                        : " Have the skills to create their own websites, transforming into a coding"}
                                    Have the skills to create their own
                                    websites, transforming into a coding
                                  </p>
                                </div>
                                <div className="flex flex-col items-start gap-2 p-4 border-b-[1.5px]">
                                  <h1>
                                    <span className="text-black font-medium">
                                      Ramah
                                    </span>{" "}
                                    Pemula{" "}
                                  </h1>
                                  <p className="flex gap-2 text-black text-sm">
                                    Harga Mulai{" "}
                                    <span className="text-[#0066C7] font-medium">
                                      IDR 1.500.000
                                    </span>
                                  </p>
                                </div>
                                <div className="flex flex-col items-start gap-3 p-4 ">
                                  <h2 className="text-xl font-medium text-[#0066C7] capitalize">
                                    IDR 75.000/Jam{" "}
                                    <span className="text-gray-300">saja</span>
                                  </h2>
                                  <div className="flex justify-center items-center w-full h-auto">
                                    <button className="bg-[#0066C7] w-full h-auto p-3 rounded-md text-white text-lg  font-medium hover:bg-[#0099F4] duration-300">
                                      Jelajahi Kursus
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* main container end */}
                      {/* main container end */}
                    </div>
                    {/* )} */}
                  </li>
                  <li className="hover:bg-gray-100 font-semibold xl:text-[16px] hover:text-black duration-300 p-2 rounded-md cursor-pointer">
                    Tentang Kami
                  </li>
                  <li className="hover:bg-gray-100 font-semibold xl:text-[16px] hover:text-black  duration-300 p-2  rounded-md cursor-pointer flex items-center ">
                    <div>
                      <Rings
                        visible={true}
                        height="30"
                        width="30"
                        color="#0066C7"
                        ariaLabel="rings-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                      />
                    </div>
                    <p>Kursus Live</p>
                  </li>
                  <li className="hover:bg-gray-100 font-semibold xl:text-[16px] hover:text-black  duration-300 p-2  rounded-md cursor-pointer flex items-center gap-3">
                    <img src={record} alt="" className="w-4" />
                    Kursus Rekaman
                  </li>
                  <li className="hover:bg-gray-100 font-semibold xl:text-[16px] hover:text-black  duration-300 p-2  rounded-md cursor-pointer flex items-center gap-3">
                    <img src={kids} alt="" className="w-4" />
                    Untuk Anak-anak
                  </li>
                </ul>
                {/* ul end */}
                <div className="hidden lg:flex">
                  <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">
                    <button className="border-[1.5px] text-sm border-green-500  hover:text-white duration-300 px-2 py-[10px] rounded-lg">
                      <img src={call} alt="" />
                    </button>
                  </a>
                  <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">
                    <button className="ms-2 text-sm bg-[#0066C7] hover:bg-[#0099F4] text-white duration-300 px-2 py-3 rounded-lg">
                      Masuk
                    </button>
                  </a>
                </div>
                {/* menu button start */}
                <button
                  className="cursor-pointer  lg:hidden"
                  onClick={() => setMenuState(!menuState)}
                >
                  <FaBars className="text-lg" />
                </button>
                {/* menu button end */}
              </div>
              {/* logo and menu btn div end */}

              {/* all menus in sm and md screen start */}
              <div className="mt-6  flex flex-col gap-8 ">
                {/* ul start */}
                <ul className="flex flex-col gap-3 text-gray-500 ">
                  <li className="hover:bg-gray-100 hover:text-black  duration-300 p-2 rounded-md cursor-pointer ">
                    Kursus
                  </li>
                  <li className="hover:bg-gray-100 hover:text-black  duration-300 p-2 rounded-md cursor-pointer ">
                    Tentang Kami
                  </li>
                  <li className="hover:bg-gray-100 hover:text-black  duration-300 p-2 rounded-md cursor-pointer flex items-center ">
                    <div>
                      <Rings
                        visible={true}
                        height="32"
                        width="32"
                        color="#0066C7"
                        ariaLabel="rings-loading"
                        wrapperStyle={{}}
                        wrapperClass=""
                      />
                    </div>
                    <p>Kursus Live</p>
                  </li>
                  <li className="hover:bg-gray-100 hover:text-black  duration-300 p-2 rounded-md cursor-pointer flex items-center gap-3">
                    <img src={record} alt="" className="w-4" />
                    Kursus Rekaman
                  </li>
                  <li className="hover:bg-gray-100 hover:text-black  duration-300 p-2 rounded-md cursor-pointer flex items-center gap-3">
                    <img src={kids} alt="" className="w-4" />
                    Untuk Anak-anak
                  </li>
                </ul>
                {/* ul end */}
                {/* btns start */}
                <div>
                  <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">
                    <button className="border-[1.5px] border-green-500 hover:bg-green-500 hover:text-white duration-300 p-2 rounded-lg">
                      Hubungi Kami
                    </button>
                  </a>
                  <a href="https://www.linkedin.com/in/mohammad-satria-arya-/" target="_blank">
                    <button className="ms-2 bg-[#0066C7] hover:bg-[#0099F4] text-white duration-300 p-2 rounded-lg">
                      Masuk
                    </button>
                  </a>
                </div>
                {/* btns end */}

                {/* media icons start */}
                <div className="flex gap-5">
                  <FaFacebookF className="cursor-pointer text-[#0066C7] hover:-translate-y-1 duration-300" />
                  <LiaLinkedin className="cursor-pointer text-[#0099F4] hover:-translate-y-1 duration-300" />
                  <FaInstagram className="cursor-pointer text-[#ff00006f] hover:-translate-y-1 duration-300" />
                  <FaYoutube className="cursor-pointer text-[red] hover:-translate-y-1 duration-300" />
                </div>
                {/* media icons end */}

                {/* copy start */}
                <p className="text-sm ">
                  <a href="" className="inline font-medium text-[#0066C7] ">
                    UpSkillBootcamp
                  </a>{" "}
                  Institute 2025
                </p>
                {/* copy end */}
              </div>
              {/* all menus in sm and md screen end */}
            </div>
          </nav>
        </div>
        {/* Navbar end */}
        {/* hero section video start */}
        {/* git cannot store video becouse of size issue */}

        {/* hero section video end */}
      </main>
      {/* main section end */}

      {/* Whatsapp fixed logo start */}
      {/* <div className="relative">
        <IoLogoWhatsapp
          onClick={handleWhatsappChat}
          className="fixed bottom-5 right-5 text-6xl z-50 text-green-500 animate-plse cursor-pointer"
        />
        <Rings
          visible={true}
          height="150"
          width="150"
          color="#0066C7"
          ariaLabel="rings-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div> */}
      {/* <div className="fixed bottom-4 right-2"> */}
      <a href="https://wa.me/6287765876684" target="_blank">
        <IoLogoWhatsapp

          className="fixed loader bottom-10 right-10 z-50 text-green-500 cursor-pointer"
        />
      </a>

      {/* </div> */}

      {/* Whatsapp fixed logo end */}
    </>
  );
}

export default Navbar;
