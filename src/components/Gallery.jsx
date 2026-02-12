import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  "https://images.pexels.com/photos/1550564/pexels-photo-1550564.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/1670413/pexels-photo-1670413.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/3052725/pexels-photo-3052725.jpeg?auto=compress&cs=tinysrgb&w=800"
];

const Gallery = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col justify-center px-6 md:px-24 py-20">
      <h2 className="text-4xl md:text-6xl font-bold uppercase text-white mb-16 text-center tracking-tighter">
        Visual <span className="text-yellow-500">Chronicles</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {images.map((src, i) => (
          <div 
            key={i} 
            ref={el => cardsRef.current[i] = el}
            className="aspect-[3/4] overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 ease-out"
          >
            <img src={src} alt={`Gallery ${i}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;