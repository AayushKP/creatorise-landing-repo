import React from "react";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import FeatureSection from "../components/FeatureSection";
import CtaSection from "../components/CtaSection";
import Testimonials from "../components/Testimonials";

const HomePage = () => {
  return (
    <>
      <Hero />
      <Marquee />
      <FeatureSection />
      <Testimonials />
      <CtaSection />
    </>
  );
};

export default HomePage;
