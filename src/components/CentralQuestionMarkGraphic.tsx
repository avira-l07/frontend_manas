import React, { useState, useRef, useEffect } from 'react';

export const CentralQuestionMarkGraphic: React.FC = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>('/question-mark-hand-new.png');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Process image dynamically to remove white background seamlessly for black background integration
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/question-mark-hand-new.png';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            
            // Remove bright white / light background pixels
            if (r > 200 && g > 200 && b > 200) {
              const avg = (r + g + b) / 3;
              const alpha = Math.max(0, 255 - (avg - 200) * 4.6);
              data[i + 3] = Math.min(data[i + 3], alpha);
            }
          }
          ctx.putImageData(imgData, 0, 0);
          setImgSrc(canvas.toDataURL('image/png'));
        }
      } catch {
        // Fallback to original image if canvas processing is restricted
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    // Subtle 3D tilt max 2.5 degrees
    const rotateX = (-mouseY / (rect.height / 2)) * 2.5;
    const rotateY = (mouseX / (rect.width / 2)) * 2.5;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative z-0 flex items-center justify-center cursor-pointer select-none group my-auto"
    >
      {/* Controlled Deep Purple & Neon Pink Glow Aura Behind Image */}
      <div
        className={`absolute z-0 w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] rounded-full bg-gradient-to-r from-purple-600/40 via-purple-500/30 to-pink-500/30 blur-2xl pointer-events-none transition-all duration-700 ease-out ${
          isHovered ? 'scale-110 opacity-95 blur-3xl' : 'scale-100 opacity-70'
        }`}
      />

      {/* Outer Floating Animation */}
      <div className="relative animate-[float_4s_ease-in-out_infinite]">
        {/* Container with 3D Tilt */}
        <div
          style={{
            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) ${
              isHovered ? 'translateY(-4px) scale(1.06)' : 'translateY(0px) scale(1)'
            }`,
          }}
          className="relative w-[320px] h-[320px] sm:w-[390px] sm:h-[390px] lg:w-[450px] lg:h-[450px] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          <img
            src={imgSrc}
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/question-mark-hand.jpg';
            }}
            alt="3D Wireframe Question Mark on Hand"
            className={`w-full h-full object-contain transition-all duration-500 ${
              isHovered
                ? 'drop-shadow-[0_0_55px_rgba(192,132,252,0.95)] filter brightness-115 scale-[1.04]'
                : 'drop-shadow-[0_0_35px_rgba(168,85,247,0.65)] filter brightness-105'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
