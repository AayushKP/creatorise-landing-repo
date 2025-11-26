import React from "react";
import AnimatedSection from "../components/AnimatedSection";
import { ArrowRightIcon } from "../components/icons";

const CommunityPage = () => {
  return (
    <div className="bg-white border-b-4 border-[#1E1E1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <AnimatedSection>
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter !leading-tight">
              Join the <span className="text-[#FF6AC2]">Uprising.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
              Creatorise is more than a tool—it's a movement. Connect with
              fellow creators, share your work, and push the boundaries of
              digital design together.
            </p>
            <div className="mt-10">
              <a
                href="#"
                className="inline-flex items-center gap-2 text-xl font-bold border-4 border-[#1E1E1E] bg-[#F7F052] px-8 py-4 hover:bg-[#FF6AC2] transition-colors duration-200 shadow-[4px_4px_0px_#1E1E1E] hover:shadow-[6px_6px_0px_#1E1E1E] active:shadow-[2px_2px_0px_#1E1E1E] active:translate-x-1 active:translate-y-1"
              >
                Enter the Discord <ArrowRightIcon className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="mt-20 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className={`p-2 border-2 border-black ${
                  i % 3 === 0 ? "bg-[#FF6AC2]" : "bg-white"
                }`}
              >
                <img
                  src={`https://i.pravatar.cc/150?img=${i + 10}`}
                  alt={`Community member ${i}`}
                  className="w-full h-auto border-2 border-black"
                />
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default CommunityPage;
