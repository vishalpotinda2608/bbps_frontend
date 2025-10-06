import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BHARAT_CONNECT,
  POWER_BY_NPST,
  PROFORMA_INVOICE,
  INVOICE,
  PAYMENT,
  SECURE_PAYMENT,
  GET_STARTED_1,
  GET_STARTED_2,
  GET_STARTED_3,
  GET_STARTED_4,
  POWERDBY_NPST_BLACK,
  BHARAT_CONNECT_1,
} from "@/constants/images";

const GetStarted = () => {
  const navigate = useNavigate();
  const slides = useMemo(
    () => [
      {
        title: "Quick onboarding\n& easy setup",
        description:
          "Get started instantly with quick onboarding and effortless setup.",
        image: GET_STARTED_1,
      },
      {
        title: "Smooth Buyer-Supplier\nconnection.",
        description:
          "Build stronger partnerships with a smooth and seamless buyer-supplier connection.",
        image: GET_STARTED_2,
      },
      {
        title: "Secure transactions &\nfaster payments.",
        description:
          "Experience secure transactions with the convenience of faster payments.",
        image: GET_STARTED_3,
      },
      {
        title: "Analytics & business\ngrowth insights.",
        description:
          "Gain valuable analytics and insights to drive smarter decisions and business growth.",
        image: GET_STARTED_4,
      },
    ],
    []
  );

  const navigateToOnboarding = () => {
    navigate("/dashboard");
  };

  const [index, setIndex] = useState(0);
  const total = slides.length;
  const isLast = index === total - 1;

  const handleSkip = () => navigateToOnboarding();
  const handleNext = () =>
    isLast ? handleSkip() : setIndex((i) => Math.min(i + 1, total - 1));
  // Add previous handler and touch swipe support
  const handlePrev = () => setIndex((i) => Math.max(i - 1, 0));

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const swipeThreshold = 50;

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchEndX(null);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEndX(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStartX !== null && touchEndX !== null) {
      const deltaX = touchEndX - touchStartX;
      if (deltaX <= -swipeThreshold) {
        handleNext();
      } else if (deltaX >= swipeThreshold) {
        handlePrev();
      }
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden ">
      <div className="absolute inset-0 " />
      <div
        className="relative px-4  pb-6 flex flex-col min-h-screen "
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div className="flex-1 flex items-center justify-center ">
          <div className="w-full max-w-md bg-[#fff] rounded-[16px] shadow-md p-4 ">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#22C55E] font-semibold">
                # {index + 1}/{total}
              </span>
              {!isLast && (
                <button className="text-[#0EA5E9]" onClick={handleSkip}>
                  Skip
                </button>
              )}
            </div>

            <h2 className="text-center text-xl font-semibold text-[#111827] whitespace-pre-line mt-2">
              {slides[index].title}
            </h2>

            <div className="flex items-center justify-center my-6">
              <img
                src={slides[index].image}
                alt="onboarding"
                className="h-52 w-auto object-contain"
              />
            </div>

            <p className="text-center text-sm text-[#6B7280] leading-snug mx-2">
              {slides[index].description}
            </p>

            <div className="flex items-center justify-center space-x-2 mt-5 mb-1">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === index ? "bg-[#0EA5E9]" : "bg-[#D1FAE5]"
                  }`}
                  onClick={() => setIndex(i)}
                  role="button"
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="px-2 fixed bottom-4 left-0 w-full">
          <button
            className="w-full bg-[#0E6E64] text-white rounded-[10px] py-3 text-base font-semibold"
            onClick={handleNext}
          >
            {isLast ? "Let's Go" : "Next"}
          </button>

          <div className="flex items-center justify-center mt-4 space-x-6 opacity-90">
            <img
              src={BHARAT_CONNECT_1}
              alt="Bharat Connect"
              className="h-7 w-auto"
            />
            <img src={POWERDBY_NPST_BLACK} alt="NPST" className="h-7 w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
