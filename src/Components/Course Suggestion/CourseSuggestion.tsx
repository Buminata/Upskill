import suggestingBackground from "../../assets/images/home-page-programs-assets/suggesting-background.png.png";

const CourseSuggestion = () => {
  return (
    <section
      className="text-white px-6 py-12 flex flex-col items-center lg:flex-row lg:justify-between lg:px-16 xl:px-16 md:py-16"
      style={{
        backgroundImage: `url(${suggestingBackground})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="text-center flex flex-col items-center lg:items-start lg:text-left ">
        <h1 className="text-2xl w-full md:text-3xl xl:text-4xl font-semibold leading-tight">
          Punya saran kursus? Beri tahu kami!
        </h1>
        <p className="mt-4 text-sm text-white opacity-90 md:w-[600px] md:text-base leading-relaxed">
          Setiap saran akan kami pertimbangkan dengan cermat, baik untuk kursus tatap muka, live online, maupun rekaman. Masukan Anda sangat berarti untuk membantu kami berkembang.
        </p>
      </div>
      <div>
        <a
          className="inline-block mt-8 bg-[#0099F4] text-white font-bold py-4 px-10 rounded-lg hover:bg-[#0077C7] transition-all duration-300 lg:mt-0 shadow-lg"
          href="https://wa.me/6287765876684"
          target="_blank"
          rel="noopener noreferrer"
        >
          Saran Kursus Baru
        </a>
      </div>
    </section>
  );
};

export default CourseSuggestion;
