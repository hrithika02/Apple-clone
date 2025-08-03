import React from "react";
import ipad from "../assets/ipad.jpg";
import watch from "../assets/watch.jpg";
import airpods from "../assets/airpods.jpg";
import lap from "../assets/lap.jpg";

const Gadgets = () => {
  const cardData = [
    {
      title: "Mac for students",
      subtitle: "Powerful. Portable. Made for students",
      textColor: "text-white",
      bgColor: "bg-orange-900",
      image: lap, 
      buttons: true
    },
    {
      title: "WATCH",
      subtitle: "Thinstant classic.",
      series: "SERIES 10",
      textColor: "text-white",
      bgColor: "bg-gray-100",
      image: watch,
      buttons: true
    },
    {
      title: "iPad Pro",
      subtitle: "Unbelievably thin. Incredibly powerful.",
      textColor: "text-white",
      bgColor: "bg-black",
      image: ipad,
      buttons: true,
      smallText: "Built for Apple Intelligence.",
      smallTextColor: "text-gradient-to-r from-blue-500 via-pink-500 to-red-500"
    },
    {
      title: "AirPods 4",
      subtitle: "Iconic. Now supersonic.",
      textColor: "text-white",
      bgColor: "bg-gradient-to-br from-blue-900 to-pink-500",
      image: airpods, 
      buttons: true,
      smallText: "Available with Active Noise Cancellation.²"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-2 m-10">
      {cardData.map((item, index) => (
        <div key={index} className={`relative ${item.bgColor} h-[500px] w-full`}>
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/*<div className={`absolute inset-0 bg-black/30`}></div>*/}
          <div className={`absolute inset-0 flex flex-col justify-center items-center text-center px-4 ${item.textColor}`}>
            <h2 className="text-2xl font-semibold">
              {item.series && <span className="block text-xs">{item.series}</span>}
              {item.title}
            </h2>
            {item.subtitle && <p className="mt-1 text-sm">{item.subtitle}</p>}
            {item.smallText && (
              <p className={`mt-1 text-xs ${item.smallTextColor || "text-gray-400"}`}>
                {item.smallText}
              </p>
            )}
            {item.buttons && (
              <div className="mt-4 flex space-x-4">
                <button className="px-4 py-1 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700">
                  Learn more
                </button>
                <button className="px-4 py-1 border border-white text-white rounded-full text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600">
                  Buy
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gadgets;
