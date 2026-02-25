import React from "react";

const Subscribe: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted");
  };

  return (
    <div className="flex justify-center bg-[#0E1223] w-full h-[400px] items-center px-5 py-20">
      <div className="w-full max-w-4xl py-12 flex justify-center items-center bg-white rounded-2xl shadow-xl transform translate-y-20 relative z-10">
        <form className="w-full py-5 px-10" onSubmit={handleSubmit}>
          <label className="w-full">
            <h1 className="text-2xl sm:text-3xl md:text-4xl text-center font-bold text-gray-800 mb-8">
              Berlangganan <span className="text-[#0099F4]">Newsletter</span> Kami
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <input
                className="py-3 w-full rounded-lg border bg-gray-50 focus:ring-2 focus:ring-[#0099F4] focus:outline-none border-gray-300 px-4 text-gray-700"
                type="text"
                name="name"
                placeholder="Nama Lengkap"
                defaultValue="UpSkill"
              />
              <input
                className="py-3 w-full rounded-lg border bg-gray-50 focus:ring-2 focus:ring-[#0099F4] focus:outline-none border-gray-300 px-4 text-gray-700"
                type="email"
                name="email"
                placeholder="Email Anda"
                defaultValue="upskill@gmail.com"
              />
              <button
                className="py-3 w-full sm:w-auto px-10 bg-[#0099F4] text-base font-semibold rounded-lg cursor-pointer text-white hover:bg-blue-600 transition-all shadow-md"
                type="submit"
              >
                Berlangganan
              </button>
            </div>
          </label>
        </form>
      </div>
    </div>
  );
};

export default Subscribe;
