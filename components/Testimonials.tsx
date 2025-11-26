import React from 'react';
import AnimatedSection from './AnimatedSection';

const testimonials = [
    {
        quote: "Creatorise finally gave me the freedom to build a site that actually looks like me. No more cookie-cutter templates. This is the real deal.",
        name: "Jina Doe",
        title: "Digital Artist",
        avatar: "https://i.pravatar.cc/150?img=1",
        color: 'bg-white',
        delay: 'delay-0',
    },
    {
        quote: "The brutalist components are a game-changer. My workflow is faster, and the end results are so much more impactful. I'm never going back.",
        name: "Alex Smith",
        title: "Frontend Developer",
        avatar: "https://i.pravatar.cc/150?img=2",
        color: 'bg-[#FF6AC2]',
        delay: 'delay-300',
    },
    {
        quote: "I was intimidated by 'neobrutalism' at first, but Creatorise makes it so accessible. My portfolio has never looked better. Highly recommend!",
        name: "Sam Rivera",
        title: "UX Designer",
        avatar: "https://i.pravatar.cc/150?img=3",
        color: 'bg-[#F7F052]',
        delay: 'delay-500',
    }
];

const TestimonialCard: React.FC<typeof testimonials[0]> = ({ quote, name, title, avatar, color, delay }) => (
    <AnimatedSection delay={delay}>
        <div className={`p-8 border-4 border-[#1E1E1E] h-full ${color} shadow-[8px_8px_0px_#1E1E1E] flex flex-col`}>
            <p className="text-lg flex-grow">"{quote}"</p>
            <div className="flex items-center mt-6 pt-6 border-t-2 border-[#1E1E1E]">
                <img src={avatar} alt={name} className="w-16 h-16 border-2 border-[#1E1E1E]" />
                <div className="ml-4">
                    <p className="font-extrabold text-lg">{name}</p>
                    <p className="font-medium">{title}</p>
                </div>
            </div>
        </div>
    </AnimatedSection>
);

const Testimonials = () => {
    return (
        <section className="py-20 md:py-32 bg-white border-b-4 border-[#1E1E1E]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center">
                        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter">Loved by Creators.</h2>
                        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                            Don't just take our word for it. Here's what people are saying.
                        </p>
                    </div>
                </AnimatedSection>
                <div className="mt-16 grid lg:grid-cols-3 gap-12">
                    {testimonials.map(t => <TestimonialCard key={t.name} {...t} />)}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
