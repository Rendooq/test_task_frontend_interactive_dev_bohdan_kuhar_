import React, { useEffect, useRef } from 'react';

const BackgroundVideo = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => console.error("Video play failed:", error));
    }
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
      {/* Cinematic Overlay: Darkens the video for readability */}
      <div className="absolute inset-0 bg-black/40 z-10" />
      
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        onError={(e) => console.error("Ошибка загрузки видео. Проверьте, что файл 'background.mp4' находится в папке 'public'.", e)}
      >

        {/* Video from public folder */}
        <source src="/background.mp4" type="video/mp4" />
      </video>
      
      {/* Fallback background (dark gray) if video fails to load */}
      <div className="absolute inset-0 bg-gray-900 -z-10" />
    </div>
  );
};

export default BackgroundVideo;