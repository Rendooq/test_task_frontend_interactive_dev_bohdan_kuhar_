import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const content = [
  {
    title: "ВІБРАНІУМ",
    desc: "Найміцніший метал на Землі, вплетений у тканину нашої нації. Він захищає, наділяє силою та живе вічно."
  },
  {
    title: "ТРАДИЦІЇ",
    desc: "Давні звичаї поєднуються з інноваціями майбутнього. Ми шануємо предків, будуючи нове завтра."
  },
  {
    title: "СИЛА",
    desc: "Не лише у м'язах, а й у дусі. Чорна Пантера — це символ нашої незламної стійкості."
  },
  {
    title: "НАЗАВЖДИ",
    desc: "Королі можуть піти, але спадщина Ваканди залишається вічною. Yibambe!"
  }
];

const scrambleText = (element, text) => {
  if (!element) return;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
  let iterations = 0;
  
  if (element.dataset.scrambleInterval) {
    clearInterval(Number(element.dataset.scrambleInterval));
  }

  const interval = setInterval(() => {
    if (!element.isConnected) return clearInterval(interval);
    element.textContent = text.split("").map((letter, index) => {
      if(index < iterations) return letter;
      return chars[Math.floor(Math.random() * chars.length)];
    }).join("");
    
    if(iterations >= text.length) clearInterval(interval);
    iterations += 1 / 2;
  }, 30);
  
  element.dataset.scrambleInterval = String(interval);
  
  return () => clearInterval(interval);
};

const Story = () => {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = wrapperRef.current;
      const blocks = gsap.utils.toArray('.story-block');

      // гориз. Скрол
      const scrollTween = gsap.to(wrapper, {
        x: () => -(wrapper.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 1,
          end: () => "+=" + wrapper.scrollWidth,
          invalidateOnRefresh: true,
        }
      });

      blocks.forEach((block) => {
        gsap.fromTo(block, 
          { opacity: 0.3, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              containerAnimation: scrollTween,
              start: "left center",
              end: "right center",
              scrub: true,
              onEnter: () => {
                const title = block.querySelector('h2 span.title-text');
                // анимка текста
                if (title && title.getAttribute('data-text')) {
                  scrambleText(title, title.getAttribute('data-text'));
                }
              }
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ position: 'relative', overflow: 'hidden' }}>
      <div ref={triggerRef}>
        <div 
          ref={wrapperRef}
          style={{ 
            display: 'flex', 
            width: '400vw',
            height: '100vh',
            willChange: 'transform'
          }}
        >
          {content.map((item, index) => (
            <div 
              key={index} 
              className="story-block"
              style={{ 
                width: '100vw', 
                height: '100%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '0 5vw',
                boxSizing: 'border-box'
              }}
            >
              <h2 style={{ fontSize: '5rem', maxWidth: '80%', lineHeight: 1, textTransform: 'uppercase', color: '#fff' }}>
                <span style={{ color: '#d4af37', display: 'block', fontSize: '1.5rem', letterSpacing: '5px', marginBottom: '10px' }}>0{index + 1}.</span>
                <span className="title-text" data-text={item.title}>{item.title}</span> <br />
                <span style={{ fontSize: '1.5rem', fontWeight: '300', textTransform: 'none', opacity: 0.8, display: 'block', marginTop: '20px', lineHeight: 1.5, borderLeft: '4px solid #d4af37', paddingLeft: '30px' }}>
                  {item.desc}
                </span>
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Story;
