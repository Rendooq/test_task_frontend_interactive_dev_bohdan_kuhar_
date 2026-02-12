import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scrambleText = (element, text, duration = 2000) => {
  if (!element) return;
  
  if (element.dataset.scrambleInterval) {
    clearInterval(Number(element.dataset.scrambleInterval));
  }

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
  let iterations = 0;
  const interval = setInterval(() => {
    if (!element.isConnected) return clearInterval(interval);
    element.textContent = text.split("").map((letter, index) => {
      if(index < iterations) return letter;
      return chars[Math.floor(Math.random() * chars.length)];
    }).join("");
    
    if(iterations >= text.length) clearInterval(interval);
    iterations += text.length / (duration / 30);
  }, 30);
  element.dataset.scrambleInterval = String(interval);
  return () => clearInterval(interval);
};

const Hero = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let cleanupScramble;
    const ctx = gsap.context(() => {
      // паралакс
      gsap.to(videoRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 100,
        opacity: 0.2,
        scale: 1.1
      });

      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: -200,
        opacity: 0,
      });

      if (textRef.current) {
        const title = textRef.current.querySelector('h1');
        if (title) cleanupScramble = scrambleText(title, "СПАДЩИНА");
      }
    }, containerRef);

    return () => {
      ctx.revert();
      if (cleanupScramble) cleanupScramble();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      style={{ 
        height: '100vh', 
        position: 'relative', 
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div 
        ref={videoRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0
        }}
      >
        {/* видео (задний фон) */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          poster="https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          src="/background.mp4"
        />
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(circle, transparent 40%, #0a0a0a 90%)'
        }} />
      </div>

      <div ref={textRef} style={{ zIndex: 1, textAlign: 'center' }}>
        <h1 style={{ fontSize: '6rem', textTransform: 'uppercase', letterSpacing: '15px', color: '#fff', textShadow: '0 0 20px rgba(212, 175, 55, 0.5)' }}>
          СПАДЩИНА
        </h1>
        <p style={{ fontSize: '1.5rem', marginTop: '20px', color: '#d4af37', letterSpacing: '5px', textTransform: 'uppercase' }}>
          КОРОЛЬ ЖИВЕ ВІЧНО
        </p>
      </div>

      <div className="scroll-down" style={{
        position: 'absolute',
        bottom: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        color: '#fff',
        opacity: 0.7,
        fontSize: '0.8rem',
        letterSpacing: '2px',
        textTransform: 'uppercase'
      }}>
        ГОРТАЙТЕ ВНИЗ
      </div>
    </section>
  );
};

export default Hero;
