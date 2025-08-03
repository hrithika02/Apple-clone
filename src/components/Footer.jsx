import React from "react";

const footerData = [
  {
    title: "Shop and Learn",
    links: [
      "Store", "Mac", "iPad", "iPhone", "Watch", "AirPods",
      "TV & Home", "AirTag", "Accessories", "Gift Cards"
    ],
    subSections: [
      {
        title: "Apple Wallet",
        links: ["Wallet"]
      }
    ]
  },
  {
    title: "Account",
    links: [
      "Manage Your Apple Account",
      "Apple Store Account",
      "iCloud.com"
    ],
    subSections: [
      {
        title: "Entertainment",
        links: [
          "Apple One", "Apple TV+", "Apple Music", "Apple Arcade",
          "Apple Podcasts", "Apple Books", "App Store"
        ]
      }
    ]
  },
  {
    title: "Apple Store",
    links: [
      "Find a Store", "Genius Bar", "Today at Apple", "Group Reservations",
      "Apple Camp", "Apple Trade In", "Ways to Buy",
      "Recycling Programme", "Order Status", "Shopping Help"
    ]
  },
  {
    title: "For Business",
    links: ["Apple and Business", "Shop for Business"],
    subSections: [
      {
        title: "For Education",
        links: ["Apple and Education", "Shop for Education", "Shop for University"]
      },
      {
        title: "For Healthcare",
        links: ["Apple in Healthcare", "Mac in Healthcare", "Health on Apple Watch"]
      }
    ]
  },
  {
    title: "Apple Values",
    links: [
      "Accessibility", "Education", "Environment", "Privacy", "Supply Chain Innovation"
    ],
    subSections: [
      {
        title: "About Apple",
        links: [
          "Newsroom", "Apple Leadership", "Career Opportunities", "Investors",
          "Ethics & Compliance", "Events", "Contact Apple"
        ]
      }
    ]
  }
];

export default function AppleNavbar() {
  return (
    <footer className="bg-gray-50 text-sm text-gray-700 border-t border-gray-200">
      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {footerData.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-2">{section.title}</h3>
              <ul className="space-y-1">
                {section.links.map((link, i) => (
                  <li key={i}>{link}</li>
                ))}
              </ul>

              {section.subSections && section.subSections.map((sub, subIndex) => (
                <div key={subIndex}>
                  <h3 className="font-semibold mt-4 mb-2">{sub.title}</h3>
                  <ul className="space-y-1">
                    {sub.links.map((link, liIndex) => (
                      <li key={liIndex}>{link}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 text-xs text-gray-500 border-t border-gray-200 pt-4">
          <p>
            More ways to shop: <a href="#" className="text-blue-500 hover:underline">Find an Apple Store</a> or <a href="#" className="text-blue-500 hover:underline">other retailer</a> near you. Or call <a href="#" className="text-blue-500 hover:underline">000800 040 1966</a>.
          </p>
          <div className="flex flex-wrap justify-between mt-4">
            <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
            <div className="flex space-x-4">
              {["Privacy Policy", "Terms of Use", "Sales Policy", "Legal", "Site Map"].map((item, index) => (
                <a href="#" key={index}>{item}</a>
              ))}
            </div>
            <p>India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
