import React from "react";
import AnimatedSection from "../components/AnimatedSection";

const projects = [
  {
    img: "https://picsum.photos/seed/project1/600/400",
    title: "Cyberfunk",
    author: "by @glitchart",
  },
  {
    img: "https://picsum.photos/seed/project2/600/400",
    title: "Brutal Forms",
    author: "by @pixelpush",
  },
  {
    img: "https://picsum.photos/seed/project3/600/400",
    title: "Bauhaus Block",
    author: "by @typograph",
  },
  {
    img: "https://picsum.photos/seed/project4/600/400",
    title: "Acid Grid",
    author: "by @vectorvoid",
  },
  {
    img: "https://picsum.photos/seed/project5/600/400",
    title: "Raw Motion",
    author: "by @animator",
  },
  {
    img: "https://picsum.photos/seed/project6/600/400",
    title: "Concrete UI",
    author: "by @dev-jane",
  },
];

interface ShowcaseCardProps {
  img: string;
  title: string;
  author: string;
  delay: string;
}

// FIX: Changed ShowcaseCard to a React.FC to correctly handle the 'key' prop.
const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  img,
  title,
  author,
  delay,
}) => (
  <AnimatedSection delay={delay}>
    <div className="border-4 border-[#1E1E1E] bg-white p-4 shadow-[8px_8px_0px_#1E1E1E] group">
      <div className="overflow-hidden border-2 border-[#1E1E1E]">
        <img
          src={img}
          alt={title}
          className="w-full h-auto transform group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mt-4 flex justify-between items-center">
        <h3 className="text-2xl font-extrabold">{title}</h3>
        <p className="font-bold text-md">{author}</p>
      </div>
    </div>
  </AnimatedSection>
);

const ShowcasePage = () => {
  return (
    <div className="bg-white border-b-4 border-[#1E1E1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <AnimatedSection>
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter !leading-tight">
              Hall of <span className="text-[#FF6AC2]">Fame.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
              A curated collection of the most daring and creative projects
              built with Creatorise.
            </p>
          </div>
        </AnimatedSection>
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((p, i) => (
            <ShowcaseCard key={p.title} {...p} delay={`delay-${i * 150}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShowcasePage;
