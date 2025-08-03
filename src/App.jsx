import React from "react";
import HeroSection from "./components/HeroSection";
import AnnouncementBar from "./components/AnnouncementBar";
import AppleNavbar from "./components/Applenavbar";
import Section from "./components/Section";
import Footer from "./components/Footer";
import Gadgets from "./components/gadgets";



function App() {
  return (
    <div>
      <AppleNavbar />
      <AnnouncementBar />
      <HeroSection />
      <Section />
      <Gadgets />
      <Footer />
    </div>
  );
}

export default App;
