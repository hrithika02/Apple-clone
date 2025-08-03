import React from "react";
import apple from "../assets/apple.png"; 

export default function AppleNavbar() {
  return (
    <nav className="w-full">
      <div className="bg-gray-100 text-sm text-gray-600 flex items-center px-4 py-1">
        <div>Education Store Home</div>
        <div>|</div>
        <div>Exit</div>
      </div>

      <div className="flex justify-center items-center gap-10 py-2 opacity-60 bg-white shadow-md sticky top-0 z-50">
        <button>
          <img src={apple} alt="Apple Logo" className="w-4 h-4" />
        </button>
        <div className=" hidden sm:flex items-center gap-7">
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              Store                                             
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              Mac
            </a>    
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              iPad  
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              iPhone        
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              Watch
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              AirPods
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              TV & Home
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              Entertainment
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              Accessories
            </a>
            <a href="#" className="text-sm text-gray-800 hover:text-black">
              Support
            </a>
            </div>
        <button>
          <svg
            className="w-5 h-5 stroke-current text-gray-800"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
        </button>
        <button>
          <svg
            className="w-5 h-5 stroke-current text-gray-800"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 8h14l-1 12H6L5 8zm2-4h10l1 4H6l1-4z"/>
          </svg>
        </button>
      </div>
    </nav>
  );
}
