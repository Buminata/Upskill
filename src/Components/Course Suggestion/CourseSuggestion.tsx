import suggestingBackground from "../../assets/images/home-page-programs-assets/suggesting-background.png.png";
const CourseSuggestion = () => {
  return (
    <section
      className="text-white px-6 py-8 flex flex-col items-center lg:flex-row lg:justify-between lg:px-16 xl:px-16 md:py-10"
      style={{
        backgroundImage: `url(${suggestingBackground})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        objectFit: "cover",
      }}
    >
      <div className="text-center flex flex-col items-center lg:items-start lg:text-left ">
        <h1 className="text-2xl w-80 md:w-full md:text-3xl xl:text-4xl">
          Have a course suggestion? Let us know!
        </h1>
        <p className="mt-3 text-sm text-white opacity-80 md:w-[600px] md:text-base">
          Each suggestion is carefully considered, whether for on-site, live, or
          recorded coding courses. Your input matters, and we ensure every
          request receives a response.
        </p>
      </div>
      <div>
        <a
          className=" inline-block mt-8  bg-[#0099F4]  py-3 px-9 rounded-md border hover:bg-[#0066C7] transition-all duration-100 lg:mt-0"
          href="https://wa.me/93788198073"
        >
          I want to suggest a course
        </a>
      </div>
    </section>
  );
};

export default CourseSuggestion;
