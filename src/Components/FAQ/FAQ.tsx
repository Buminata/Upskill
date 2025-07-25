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
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
    {
      id: 2,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
    {
      id: 3,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
    {
      id: 4,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
  ];
  const menuItems2: MenuItem[] = [
    {
      id: 5,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
    {
      id: 6,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
    {
      id: 7,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
    {
      id: 8,
      title: "How long until we deliver your first blog post?",
      content:
        " Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush. Merits behind on afraid or warmly.",
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center font-medium gap-10 w-full">
      <h1 className="text-3xl text-center font-normal sm:text-5xl">
        {" "}
        Frequently Asked Questions{" "}
      </h1>

      <div className="flex-row md:flex items-start justify-center gap-5 px-5 md:px-16">
        <div className="w-full gap-10 flex flex-col">
          {menuItems2.map((data) => (
            <div key={data.id} className="">
              <div
                onClick={() => toggleSection(data.id)}
                className={`shadow-sm md:shadow-md rounded-md flex flex-col justify-center items-start px-10 gap-4 w-full overflow-hidden cursor-pointer`}
              >
                <div className="flex gap-4 items-center justify-center">
                  {/* Button Of Plus and minus */}
                  <div className="relative">
                    <div
                      className={`${
                        openSection === data.id ? "rotate-0" : "rotate-90"
                      } absolute top-0 w-5 h-[3px] bg-black duration-400`}
                    ></div>
                    <div className="w-5 h-[3px] bg-black"></div>
                  </div>
                  {/* Tittle */}
                  <h1 className="text-sm md:text-[16px] lg:text-[18px]">
                    {data.title}
                  </h1>
                </div>
                <div
                  className={` ${
                    openSection === data.id ? "h-auto " : "h-0"
                  } py-1`}
                >
                  <div className="text-[12px] md:text-[14px] lg:text-[15px] text-gray-700">
                    {data.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* <br /> */}
        </div>
        <div className="w-full gap-10 flex flex-col mt-5 sm:mt-0">
          {menuItems.map((data) => (
            <div key={data.id} className="">
              <div
                onClick={() => toggleSection(data.id)}
                className={`shadow-sm md:shadow-md rounded-md flex flex-col justify-center px-10 items-start  gap-4 w-full overflow-hidden cursor-pointer`}
              >
                <div className="flex gap-4 items-center justify-center">
                  {/* Button Of Plus and minus */}
                  <div className="relative">
                    <div
                      className={`${
                        openSection === data.id ? "rotate-0" : "rotate-90"
                      } absolute top-0 w-5 h-[3px] bg-black duration-400`}
                    ></div>
                    <div className="w-5 h-[3px] bg-black"></div>
                  </div>
                  {/* Tittle */}
                  <div className="text-sm md:text-[16px] lg:text-[18px] ">
                    {data.title}
                  </div>
                </div>
                <div
                  className={` ${
                    openSection === data.id ? "h-auto" : "h-0"
                  } py-1`}
                >
                  <div className="text-[12px] md:text-[14px] lg:text-[15px] text-gray-700">
                    {data.content}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* br padding not working  */}
          <br />
          <br />
        </div>
      </div>
    </div>
  );
};

export default FAQ;
