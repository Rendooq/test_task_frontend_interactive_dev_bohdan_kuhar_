import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold uppercase tracking-widest text-white mb-4">Immersive UI</h3>
        <p className="text-white/40 text-sm font-light tracking-wider">
          © {new Date().getFullYear()} Cinematic Experience. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;