import React from "react";
import Header from "../../components/Header";

const Index = () => {
  return (
    <>
      {/* body */}
      <div
        className="flex flex-col items-center text-center h-screen "
        style={{ backgroundImage: "url('/bgimg.jpg')" }}
      >
<Header />

        <div className="absolute inset-0 bg-black opacity-70 z-0  "></div>
        <div className="flex flex-col w-full z-50  h-screen text-white justify-center items-center text-center space-y-5 ">
          <h1 className="text-4xl md:text-6xl font-bold">
            Unlimited movies, <br />
            shows, and more
          </h1>
          <h3 className="text-md md:text-2xl font-bold">
            Starts at ₹149. Cancel at any time.
          </h3>
          <p>
            Ready to watch? Enter your email to create or restart your
            membership.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center mt-5 gap-5">
            <input
              type="text"
              placeholder="Email address"
              className="p-4 bg-black ring rounded-md  ring-[#808080] w-xs md:w-sm"
            />
            <button className="flex flex-row gap-2 bg-red-500 text-white text-xl rounded-md font-bold px-6 py-4 cursor-pointer whitespace-nowrap">
              {" "}
              Get Started
              <svg
                className="w-6 h-6 text-white "
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="m9 5 7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* curve */}
      <div className="relative overflow-hidden bg-black h-20 z-50">
        <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-l from-red-300 via-red-500 to-black rounded-t-[100%]">
          {" "}
        </div>
        <div className="pt-7 pl-20 px-6 text-white">
          <p className="font-bold text-2xl">Trending Now</p>
        </div>
      </div>
    </>
  );
};

export default Index;
