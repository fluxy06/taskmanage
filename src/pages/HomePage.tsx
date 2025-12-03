import type React from "react";
import './home-page.css';
import HeroSection from "../components/layout/heroSection/heroSection";

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
        <HeroSection />
    </div>
  );
};

export default HomePage;