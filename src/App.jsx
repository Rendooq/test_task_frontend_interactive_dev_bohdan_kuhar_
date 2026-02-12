import { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import Hero from './components/Hero';
import Story from './components/Story';
import './index.css';

function App() {
  const cursorRef = useRef(null);
  const lenisRef = useRef(null);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power2.out"
      });
    };
    window.addEventListener('mousemove', moveCursor);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to(".preloader-bar", {
        width: "100%",
        duration: 1.5,
        ease: "power2.inOut"
      })
      .to(".preloader", {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
          gsap.set(".preloader", { display: "none" });
        }
      });
    });

    const safetyTimer = setTimeout(() => {
      const preloader = document.querySelector('.preloader');
      if (preloader && preloader.style.display !== 'none') {
        preloader.style.display = 'none';
      }
    }, 3500);

    // эффект прокрутки
    const updateScrollEffect = (e) => {
      const v = e?.velocity || 0;
      const clampedV = Math.min(Math.abs(v), 50);
      
      document.body.style.setProperty('--rgb', `${clampedV * 0.5}px`);
    };

    const interval = setInterval(() => {
      if (lenisRef.current?.lenis) {
        lenisRef.current.lenis.on('scroll', updateScrollEffect);
        clearInterval(interval);
      }
    }, 100);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      clearInterval(interval);
      clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, []);

  const triggerGlitch = () => {
    setGlitch(true);
    setTimeout(() => setGlitch(false), 200);
  };

  return (
    // сгл. прокрутки
    <ReactLenis root ref={lenisRef}>
      <div className="app-wrapper" onClick={triggerGlitch}>
        <div ref={cursorRef} style={{
          position: 'fixed', top: 0, left: 0, width: '20px', height: '20px',
          background: '#d4af37', borderRadius: '50%', pointerEvents: 'none',
          zIndex: 9999, mixBlendMode: 'difference', transform: 'translate(-50%, -50%)'
        }} />

        <div className="preloader" style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: '#000', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div className="preloader-bar" style={{ width: '0%', height: '2px', background: '#d4af37' }} />
        </div>

        <div className="noise-overlay" />
        <div className="vignette" />
        
        <nav style={{ position: 'fixed', top: 40, left: 40, zIndex: 100 }}>
          <span style={{ 
            fontFamily: 'Oswald, sans-serif',
            fontSize: '1.2rem', 
            fontWeight: '700', 
            letterSpacing: '4px', 
            color: '#d4af37',
            textTransform: 'uppercase' 
          }}>
            ВАКАНДА НАЗАВЖДИ
          </span>
        </nav>

        {glitch && <div className="glitch-overlay" />}
        
        <div className="app-container">
          <Hero />
          <Story />
          <footer style={{ height: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to top, #000 20%, transparent)' }}>
            <h2 style={{ fontSize: '4rem', color: '#d4af37', fontFamily: 'Oswald', textTransform: 'uppercase', marginBottom: '20px' }}>НАЗАВЖДИ</h2>
            <p style={{ fontSize: '1rem', opacity: 0.5, letterSpacing: '2px' }}>DESIGNED & DEVELOPED BY BOHDAN KUKHAR</p>
          </footer>
        </div>
      </div>
    </ReactLenis>
  );
}

export default App;
