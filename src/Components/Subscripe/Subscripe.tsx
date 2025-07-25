import React from "react";

const Subscribe: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted");
  };

  return (
    <div className="flex justify-center bg-black w-full h-[300px] items-center px-5">
      <div className="w-full max-w-4xl py-6 flex justify-center items-center bg-white rounded-lg">
        <form className="w-full py-5 px-10" onSubmit={handleSubmit}>
          <label className="w-full">
            <h1 className="text-xl sm:text-2xl md:text-4xl text-start font-semibold text-gray-700 ">
              Subscribe To Our Newsletter
            </h1>
            <br />
            <div className="flex flex-col sm:flex-row gap-2 justify-around items-center">
              <input
                className="py-2 w-full rounded-[4px] border bg-gray-50 focus:outline-0 border-gray-400 active:bg-gray-200 px-2"
                type="text"
                name="name"
                placeholder="Full name"
                value="Hamid Karimi"
              />
              <input
                className="py-2 w-full rounded-[4px] border bg-gray-50 focus:outline-0 border-gray-400 px-2"
                type="email"
                name="email"
                placeholder="Email"
                value="hameedukarimi@gmail.com"
              />
              <a className="py-[11px] w-full" href="https://hkarimi.vercel.app/" target="_blank">
                <button
                className="py-[11px] w-full bg-blue-600 text-sm sm:text-[15px] font-medium rounded-[4px] cursor-pointer text-white hover:bg-blue-500"
                type="submit"
              >
                Subscribe Now
              </button>
              </a>
            </div>
          </label>
        </form>
      </div>
    </div>
  );
};

export default Subscribe;
