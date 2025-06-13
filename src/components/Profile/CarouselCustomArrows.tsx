import { useRef, useState } from "react";

export function MobileCarousel() {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Variables for touch events
  let startX = 0;
  let scrollLeft = 0;

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    startX = touch.clientX;
    scrollLeft = carouselRef.current.scrollLeft;
  };

  const handleTouchMove = (e) => {
    if (!startX) return;
    const touch = e.touches[0];
    const x = touch.clientX;
    const walk = (x - startX) * 1.5; // Reduced sensitivity for smoother swipes
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    // Update currentIndex based on scroll position
    const slideWidth = carouselRef.current.offsetWidth;
    const newIndex = Math.round(carouselRef.current.scrollLeft / slideWidth);
    setCurrentIndex(newIndex);
    startX = 0; // Reset touch start
  };

  // Image data
  const images = [
    {
      src: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2560&q=80",
      alt: "image 1",
    },
    {
      src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2940&q=80",
      alt: "image 2",
    },
    {
      src: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2762&q=80",
      alt: "image 3",
    },
  ];

  return (
    <div className="relative w-full h-[60vh] max-w-full mx-auto">
      {/* Carousel Container */}
      <div
        ref={carouselRef}
        className="flex overflow-x-scroll snap-x snap-mandatory scroll-smooth transition-all duration-300 ease-in-out no-scrollbar"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {images.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={`w-full h-full object-cover flex-shrink-0 snap-center transition-opacity duration-500 ease-in-out ${
              currentIndex === index ? "opacity-100" : "opacity-70"
            } animate-fadeIn`}
          />
        ))}
      </div>

      {/* Custom CSS for Animations */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}