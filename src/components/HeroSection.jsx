import React from "react";
import lap from "../assets/macbook.png";
import tab from "../assets/tab.png";
import smile from "../assets/smile.png";
import herobg from "../assets/herobg.png";

export default function HeroSection() {
  return (
    <div className="relative w-full bg-gray-50 py-16 flex flex-col items-center justify-center overflow-hidden h-screen">
      {/* Decorative background images */}
      <div
        className="absolute inset-0 bg-center bg-cover opacity-80"
        style={{
          backgroundImage: `url(${herobg})`,
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col flex-wrap items-center gap-4 px-4 text-center ">
        <div>
        <div className="bg-blue-600 text-white text-2xl sm:text-4xl font-semibold rounded-3xl px-6 py-4 max-w-[300px]">
          Buy Mac or iPad for college
        </div>
        <div>
            <img src={lap} alt="MacBook" className="w-30 h-auto mt-4 absolute -top-20 -right-8 z-50" />
            <img src={tab} alt="iPad" className="w-18 h-auto mt-4 absolute -top-2 -right-5" />
        </div>
        </div>
        <div className="bg-blue-600 text-white text-base md:text-lg font-medium rounded-full px-4 py-2">
          with education savings*
        </div>
        <div className="relative flex flex-col items-center">
        <div className="bg-blue-600 text-white text-2xl sm:text-4xl font-semibold rounded-3xl px-6 py-4 max-w-[300px]">
          Choose AirPods or an eligible accessory
          <sup className="text-sm align-super">1</sup>
        </div>
        <img src={smile} alt="smile img" className="w-10 h-auto mt-4 absolute -top-7 -left-5" />
        </div>
        <button className="mt-4 border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition rounded-full px-5 py-2 text-base font-medium">
          Shop
        </button>
      </div>
    </div>
  );
}
