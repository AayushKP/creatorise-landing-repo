import React from "react";
import AnimatedSection from "./AnimatedSection";
import { ArrowRightIcon } from "./icons";
import { useNavigate } from "react-router-dom";

const CtaSection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-white border-y-4 border-[#1E1E1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <AnimatedSection>
          <div className="bg-[#FF6AC2] border-4 border-[#1E1E1E] p-8 md:p-16 text-center shadow-[8px_8px_0px_#1E1E1E]">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">
              Ready to break the mold?
            </h2>

            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
              Join a community of fearless creators. Start your first project on
              Creatorise today. It's free to get started.
            </p>

            <div className="mt-10">
              <button
                onClick={() => navigate("/community")}
                className="inline-flex items-center gap-2 text-xl font-bold border-4 border-[#1E1E1E] bg-[#F7F052] px-8 py-4 hover:bg-white transition-colors duration-200 shadow-[4px_4px_0px_#1E1E1E] hover:shadow-[6px_6px_0px_#1E1E1E] active:shadow-[2px_2px_0px_#1E1E1E] active:translate-x-1 active:translate-y-1"
              >
                Claim Your Canvas <ArrowRightIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CtaSection;
