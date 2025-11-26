import React, { type ReactNode } from 'react';
import AnimatedSection from './AnimatedSection';
import { PaintBrushIcon, CodeIcon, RocketIcon } from './icons';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
  delay?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, color, delay }) => {
  return (
    <AnimatedSection delay={delay}>
      <div className={`p-8 border-4 border-[#1E1E1E] h-full ${color} shadow-[8px_8px_0px_#1E1E1E]`}>
        <div className="w-16 h-16 bg-white border-4 border-[#1E1E1E] flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-3xl font-extrabold mt-6">{title}</h3>
        <p className="text-lg mt-2">{description}</p>
      </div>
    </AnimatedSection>
  );
};

const FeatureSection = () => {
  const features = [
    {
      icon: <PaintBrushIcon className="w-10 h-10 text-[#1E1E1E]" />,
      title: 'Raw Canvas',
      description: 'Start with a blank slate. No rules, no rounded corners. Just pure, unadulterated creative freedom.',
      color: 'bg-white',
      delay: 'delay-0',
    },
    {
      icon: <CodeIcon className="w-10 h-10 text-[#1E1E1E]" />,
      title: 'Brutal Blocks',
      description: 'A library of stark, functional components that you can combine to build complex, beautiful structures.',
      color: 'bg-[#FF6AC2]',
      delay: 'delay-300',
    },
    {
      icon: <RocketIcon className="w-10 h-10 text-[#1E1E1E]" />,
      title: 'Instant Launch',
      description: 'Go from idea to live in minutes. Our platform is optimized for speed, performance, and impact.',
      color: 'bg-[#F7F052]',
      delay: 'delay-500',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#F7F052]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">Built for the Bold.</h2>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
              We provide the tools. You bring the vision. Together, we create magic.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
              delay={feature.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;