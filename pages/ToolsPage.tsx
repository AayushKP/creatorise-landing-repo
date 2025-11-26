import React, { ReactNode } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { PaintBrushIcon, CodeIcon, RocketIcon } from "../components/icons";

const tools = [
  {
    icon: <PaintBrushIcon className="w-10 h-10 text-[#1E1E1E]" />,
    title: "Raw Canvas",
    description:
      "Start with a blank slate. No rules, no rounded corners. Just pure, unadulterated creative freedom. Perfect for pixel-perfect designs.",
    color: "bg-white",
  },
  {
    icon: <CodeIcon className="w-10 h-10 text-[#1E1E1E]" />,
    title: "Brutal Blocks",
    description:
      "A library of stark, functional components that you can combine to build complex, beautiful structures without writing a single line of CSS.",
    color: "bg-[#FF6AC2]",
  },
  {
    icon: <RocketIcon className="w-10 h-10 text-[#1E1E1E]" />,
    title: "Instant Launch",
    description:
      "Go from idea to live in minutes. Our platform is optimized for speed, performance, and impact. One-click deployment to a global CDN.",
    color: "bg-[#F7F052]",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 text-[#1E1E1E]"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <path d="M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
      </svg>
    ),
    title: "Color Contraster",
    description:
      "Built-in accessibility tools to ensure your high-contrast designs are readable for everyone. Test color palettes on the fly.",
    color: "bg-white",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 text-[#1E1E1E]"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M15 21v-4a2 2 0 0 1 2 -2h4" />
        <path d="M16 11l5 -5" />
        <path d="M11 16l-5 -5" />
        <path d="M6 21v-4a2 2 0 0 0 -2 -2h-4" />
        <path d="M5 5l-1 .5l-1 .5" />
        <path d="M9 3l1 .5l1 .5" />
        <path d="M14 5l1 -.5l1 -.5" />
        <path d="M18 21l1 -.5l1 -.5" />
        <path d="M4 12v-2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2" />
      </svg>
    ),
    title: "Animation Engine",
    description:
      "A simple but powerful engine for creating stark, blocky, and effective animations. Add motion to your brutalist designs with ease.",
    color: "bg-[#FF6AC2]",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 text-[#1E1E1E]"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M10 12h-7" />
        <path d="M12 21h-9" />
        <path d="M6 16.5l-2 -2.5l2 -2.5" />
        <path d="M21 12h-7" />
        <path d="M17 16.5l4 -5.5" />
        <path d="M15 6.5l-2 2.5l2 2.5" />
        <path d="M12 3h9" />
      </svg>
    ),
    title: "Grid System",
    description:
      "A no-nonsense, hard-edged grid system that forces creativity through constraint. Perfect for creating asymmetrical and interesting layouts.",
    color: "bg-[#F7F052]",
  },
];

interface ToolCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
  delay: string;
}

// FIX: Changed ToolCard to a React.FC to correctly handle the 'key' prop.
const ToolCard: React.FC<ToolCardProps> = ({
  icon,
  title,
  description,
  color,
  delay,
}) => (
  <AnimatedSection delay={delay}>
    <div
      className={`p-8 border-4 border-[#1E1E1E] h-full ${color} shadow-[8px_8px_0px_#1E1E1E]`}
    >
      <div className="w-16 h-16 bg-white border-4 border-[#1E1E1E] flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-3xl font-extrabold mt-6">{title}</h3>
      <p className="text-lg mt-2">{description}</p>
    </div>
  </AnimatedSection>
);

const ToolsPage = () => {
  return (
    <div className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter !leading-tight">
              Powerful by <span className="text-[#FF6AC2]">Design.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
              Creatorise comes packed with everything you need to build brutally
              beautiful websites.
            </p>
          </div>
        </AnimatedSection>
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {tools.map((tool, i) => (
            <ToolCard key={tool.title} {...tool} delay={`delay-${i * 100}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ToolsPage;
