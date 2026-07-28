import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { EditableSection } from './EditableSection';
import './OurWorkCarousel.css';

export interface WorkCardItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

const DEFAULT_WORK_ITEMS: WorkCardItem[] = [
  {
    id: '1',
    title: 'Pantaloons Mobile Advertising Van',
    category: 'Van Advertising',
    description: 'High-impact mobile van branding campaign featuring full side illuminations and promotional offers.',
    imageUrl: '/work-pantaloons-van.jpg',
  },
  {
    id: '2',
    title: 'Allen Ujjain Promotional Display',
    category: 'Promotional Vehicles',
    description: 'Custom mobile promotional vehicle activation for educational campaign announcements and regional outreach.',
    imageUrl: '/work-allen-promotion.jpg',
  },
  {
    id: '3',
    title: 'Samudra Pumps Outdoor Signboard',
    category: 'Flex & Vinyl Printing',
    description: 'High-durability flex and vinyl shopfront signage for retail dealership visibility and brand presence.',
    imageUrl: '/work-samudra-signboard.jpg',
  },
  {
    id: '4',
    title: 'Zolo Oswal Crop Protection Mobile Branding',
    category: 'Van Advertising',
    description: 'Full vehicle wrap campaign bringing agricultural product messaging directly to regional markets.',
    imageUrl: '/work-zolo-crop-protection.jpg',
  },
  {
    id: '5',
    title: 'Central Bank MoneyWise Awareness Vehicle',
    category: 'Mobile Awareness Campaign',
    description: 'Financial literacy mobile campaign van designed with custom printed side panels and public displays.',
    imageUrl: '/work-moneywise-campaign.jpg',
  },
  {
    id: '6',
    title: 'Muthoot Finance Standees & Entrance Branding',
    category: 'In-Shop & Retail Branding',
    description: 'High-visibility vertical standees and entrance branding displays building local presence and customer trust.',
    imageUrl: '/work-muthoot-finance-standee.jpg',
  },
  {
    id: '7',
    title: 'Custom Canopy Tent & Event Kiosk Ads',
    category: 'Canopy & Kiosk Advertising',
    description: 'Pop-up promotional canopy tents with feather flags, table wraps, and side wall branding for outdoor activations.',
    imageUrl: '/work-custom-canopy-tent.jpg',
  },
  {
    id: '8',
    title: 'Promotional Outdoor Umbrella Branding',
    category: 'Outdoor & Street Branding',
    description: 'Custom printed outdoor umbrellas and parasols for cafe terraces, beach kiosks, and high-footfall street branding.',
    imageUrl: '/work-umbrella-advertisement.jpg',
  },
];

export const OurWorkCarousel: React.FC = () => {
  const items = DEFAULT_WORK_ITEMS;
  const numItems = items.length;
  const angleStep = 360 / numItems;

  const [currentAngle, setCurrentAngle] = useState<number>(0);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [radius, setRadius] = useState<number>(420);

  const angleRef = useRef<number>(0);
  const targetAngleRef = useRef<number>(0);
  const previousRotationBeforeFocus = useRef<number>(0);
  const isPausedRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const dragAngleStartRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);

  // Responsive radius calculation - well-balanced spacing
  const updateDimensions = useCallback(() => {
    const width = window.innerWidth;
    if (width < 640) {
      setRadius(260);
    } else if (width < 1024) {
      setRadius(370);
    } else if (width < 1440) {
      setRadius(460);
    } else {
      setRadius(540);
    }
  }, []);

  useEffect(() => {
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [updateDimensions]);

  // Main animation frame loop for continuous rotation & smooth target lerping
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      if (focusedIndex !== null) {
        const diff = targetAngleRef.current - angleRef.current;
        angleRef.current += diff * 0.35;
      } else if (!isPausedRef.current && !isDraggingRef.current && !prefersReducedMotion) {
        angleRef.current += 0.08;
      }

      setCurrentAngle(angleRef.current);
      animFrameIdRef.current = requestAnimationFrame(animate);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [focusedIndex]);

  const getTargetAngleForIndex = useCallback((index: number) => {
    const desiredCardBaseAngle = index * angleStep;
    const baseTarget = -desiredCardBaseAngle;

    const currentRotations = Math.round(angleRef.current / 360);
    let candidate = baseTarget + currentRotations * 360;

    if (candidate - angleRef.current > 180) {
      candidate -= 360;
    } else if (candidate - angleRef.current < -180) {
      candidate += 360;
    }

    return candidate;
  }, [angleStep]);

  const handleCardMouseEnter = (index: number) => {
    if (isDraggingRef.current) return;

    if (focusedIndex === null) {
      previousRotationBeforeFocus.current = angleRef.current;
    }

    isPausedRef.current = true;
    setFocusedIndex(index);
    targetAngleRef.current = getTargetAngleForIndex(index);
  };

  const handleCardMouseLeave = () => {
    if (isDraggingRef.current) return;

    setFocusedIndex(null);
    isPausedRef.current = false;
  };

  const handleCardClick = (index: number) => {
    if (focusedIndex === index) {
      setFocusedIndex(null);
      isPausedRef.current = false;
    } else {
      isPausedRef.current = true;
      setFocusedIndex(index);
      targetAngleRef.current = getTargetAngleForIndex(index);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    dragAngleStartRef.current = angleRef.current;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - startXRef.current;
    angleRef.current = dragAngleStartRef.current + deltaX * 0.45;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <EditableSection id="our-work" rgbColor="255, 247, 237" className="my-0 text-slate-900 font-['DM_Sans',sans-serif]">

      {/* Section Header */}
      <div className="our-work-header max-w-3xl mx-auto text-center px-4">
        <div className="inline-block mb-3 px-4 py-2 rounded-full border border-amber-400/80 bg-white shadow-[0_0_20px_rgba(245,158,11,0.35)] backdrop-blur-md">
          <span className="text-amber-950 text-xs font-black uppercase tracking-widest">
            Portfolio &amp; Campaign Showcase
          </span>
        </div>
        <h2 className="our-work-title text-3xl sm:text-5xl font-extrabold text-slate-900">
          Our Recent Advertising Campaigns
        </h2>
        <p className="text-amber-800 text-base font-semibold my-2">
          Brands We Have Brought to Life
        </p>
        <p className="our-work-subtitle max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
          Every project reflects our commitment to quality, creativity, and effective brand communication. From moving vehicle advertisements to large outdoor displays, we create campaigns that help brands get noticed.
        </p>
      </div>

      {/* 3D Circular Carousel Viewport */}
      <div
        className="carousel-viewport"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="carousel-stage">
          {items.map((item, index) => {
            const cardBaseAngle = index * angleStep;
            const itemAngle = (cardBaseAngle + currentAngle) % 360;
            const normAngle = ((itemAngle + 540) % 360) - 180;
            const rad = (normAngle * Math.PI) / 180;

            const translateX = Math.sin(rad) * radius;
            const translateZ = Math.cos(rad) * radius - radius;
            const rotateY = normAngle;

            const isFocused = focusedIndex === index;
            const isAnyFocused = focusedIndex !== null;
            const isDimmed = isAnyFocused && !isFocused;

            let zIndex = Math.round(translateZ + 1000);
            if (isFocused) {
              zIndex = 9999;
            }

            let transformStyle = `translate3d(${translateX.toFixed(2)}px, 0px, ${translateZ.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg)`;
            if (isFocused) {
              transformStyle = `translate3d(${translateX.toFixed(2)}px, 0px, ${(translateZ + 80).toFixed(2)}px) rotateY(0deg) scale(1.15)`;
            }

            return (
              <div
                key={item.id}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
                className={`carousel-card ${isFocused ? 'is-focused' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                style={{
                  transform: transformStyle,
                  zIndex,
                }}
                onMouseEnter={() => handleCardMouseEnter(index)}
                onPointerEnter={() => handleCardMouseEnter(index)}
                onMouseLeave={handleCardMouseLeave}
                onPointerLeave={handleCardMouseLeave}
                onFocus={() => handleCardMouseEnter(index)}
                onBlur={handleCardMouseLeave}
                onClick={() => handleCardClick(index)}
              >
                <div className="carousel-card-inner">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="carousel-card-img"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="carousel-card-info">
                    <span className="carousel-card-tag text-xs sm:text-sm font-black uppercase text-white tracking-widest">{item.category}</span>
                    <h3 className="carousel-card-title text-lg sm:text-2xl font-black text-white leading-tight drop-shadow-xl">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-white/90 font-medium line-clamp-2 mt-1 drop-shadow-md">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </EditableSection>
  );
};
