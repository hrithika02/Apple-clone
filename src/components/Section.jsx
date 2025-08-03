import React from "react";
import bg from "../assets/bg.jpg"; // example image
import bg2 from "../assets/bg2.jpg";   // another example

const heroContent = [
  {
    title: "iPhone",
    subtitle: "Meet the iPhone16 family",
    buttonText: "Shop Now",
    gradientText: "Built for Apple Intelligence.",
    image: bg
  },
  {
    title: "MacBook Pro",
    subtitle: "Power. Moves.",
    buttonText: "Buy Now",
    gradientText: "Built for creators and coders.",
    image: bg2
  }
];

export default function AppleNavbar() {
  return (
    <div className="top-5">
      {heroContent.map((item, index) => (
        <div
          key={index}
          className="relative w-full h-screen overflow-hidden"
        >
          {/* Background Image */}
          <img
            src={item.image}
            alt={`${item.title} background`}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          {/* Content over Image */}
          <div className="absolute inset-0 z-10 flex flex-col items-center top-20 text-black text-center p-4">
            <h1 className="text-4xl font-bold">{item.title}</h1>
            <h2 className="text-2xl mb-4">{item.subtitle}</h2>
            <button className="bg-blue-600 text-white rounded-full px-6 py-2 mb-4 shadow-md hover:bg-white hover:text-blue-600 transition">
              {item.buttonText}
            </button>
            <h1 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-red-500">
              {item.gradientText}
            </h1>
          </div>
        </div>
      ))}
    </div>
  );
}
