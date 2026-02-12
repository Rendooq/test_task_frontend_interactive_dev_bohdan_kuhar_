import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ContentSection = ({ title, text, align = 'left', index }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 25%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`min-h-[80vh] flex items-center px-6 md:px-24 py-20 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
      <div ref={contentRef} className="max-w-xl">
        <span className="text-yellow-500 tracking-[0.3em] text-xs font-bold uppercase mb-4 block">
          Chapter 0{index}
        </span>
        <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tighter text-white leading-none">
          {title}
        </h2>
        <p className="text-lg md:text-xl leading-relaxed text-gray-300 font-light">
          {text}
        </p>
      </div>
    </section>
  );
};

export default ContentSection;