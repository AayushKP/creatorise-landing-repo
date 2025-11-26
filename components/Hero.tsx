import React from "react";
import AnimatedSection from "./AnimatedSection";
import { ArrowRightIcon } from "./icons";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden border-b-4 border-[#1E1E1E] bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedSection>
            <div className="text-center md:text-left">
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter !leading-tight">
                Unleash Raw
                <span className="text-[#FF6AC2]"> Digital </span>
                Creativity.
              </h2>
              <p className="mt-6 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
                Creatorise is a neobrutalist playground for the modern digital
                artist. Break free from boring templates and build something
                beautifully raw and unapologetically you.
              </p>
              <div className="mt-8 flex justify-center md:justify-start">
                <button
                  onClick={() => navigate("/community")}
                  className="inline-flex items-center gap-2 text-xl font-bold border-4 border-[#1E1E1E] bg-[#F7F052] px-8 py-4 hover:bg-[#FF6AC2] transition-colors duration-200 shadow-[4px_4px_0px_#1E1E1E] hover:shadow-[6px_6px_0px_#1E1E1E] active:shadow-[2px_2px_0px_#1E1E1E] active:translate-x-1 active:translate-y-1"
                >
                  Start Building Now <ArrowRightIcon className="w-6 h-6" />
                </button>
              </div>
            </div>
          </AnimatedSection>

          <div className="relative h-64 md:h-full min-h-[20rem]">
            <AnimatedSection
              delay="delay-300"
              className="absolute -top-10 -right-10 md:top-0 md:right-0 w-48 h-48 bg-[#FF6AC2] border-4 border-[#1E1E1E] transform rotate-12"
            />
            <AnimatedSection
              delay="delay-500"
              className="absolute bottom-0 left-0 w-64 h-64 bg-[#F7F052] border-4 border-[#1E1E1E] transform -rotate-6"
            />
            <AnimatedSection
              delay="delay-700"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white border-4 border-[#1E1E1E] transform rotate-45"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
