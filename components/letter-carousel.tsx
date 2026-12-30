"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  letters: string[];
  title: string;
  description: string;
  backgroundImage: string;
  fit: "cover" | "contain";
}

const slides: CarouselSlide[] = [
  {
    letters: ["S", "K", "I", "L", "L"],
    title: "Skill Assessment",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    fit: "contain",
  },
  {
    letters: ["Q", "U", "I", "Z"],
    title: "Quiz Excellence",
    description: "Interactive quizzes designed by industry experts",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    fit: "contain",
  },
  {
    letters: ["L", "E", "A", "R", "N"],
    title: "Learning Journey",
    description: "Continuous improvement through personalized feedback",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    fit: "cover",
  },
  {
    letters: ["H", "I", "R", "E"],
    title: "Hiring Simplified",
    description: "The World's Largest Skill Assessment Library",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    fit: "contain",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <div
      className="relative w-full h-[calc(100vh-80px)] min-h-[460px] overflow-hidden bg-white shadow-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="SkillKwiz featured highlights"
    >
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        const isBefore = index < currentSlide;
        return (
          <div
            key={slide.backgroundImage}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full flex flex-col bg-white transition-all duration-700 ease-in-out ${
              isActive
                ? "opacity-100 translate-x-0 z-10"
                : isBefore
                ? "opacity-0 -translate-x-full z-0 pointer-events-none"
                : "opacity-0 translate-x-full z-0 pointer-events-none"
            }`}
          >
            {/* Full-screen edge-to-edge image area */}
            <div className="relative flex-1 min-h-0 w-full bg-white">
              <Image
                src={slide.backgroundImage}
                alt={`${slide.title} slide`}
                fill
                sizes="100vw"
                priority={index === 0}
                className={
                  slide.fit === "cover"
                    ? "object-cover object-center"
                    : "object-contain object-center"
                }
              />
            </div>

            {/* Compact centered bottom caption bar */}
            <div className="shrink-0 w-full bg-gradient-to-r from-[#041d46] via-[#00418d] to-[#041d46] px-12 sm:px-16 pt-3 pb-7 text-center">
              <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-1">
                {slide.letters.map((letter, letterIndex) => (
                  <span
                    key={letterIndex}
                    className="w-6 h-6 sm:w-8 sm:h-8 inline-flex items-center justify-center rounded-md bg-white/15 border border-white/30 text-white text-xs sm:text-sm font-bold"
                  >
                    {letter}
                  </span>
                ))}
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#48caed] via-white to-[#f6c648] bg-clip-text text-transparent">
                {slide.title}
              </h2>
              <p className="mt-0.5 max-w-2xl mx-auto text-xs sm:text-sm md:text-base text-white/95">
                {slide.description}
              </p>
            </div>
          </div>
        );
      })}

      {/* Navigation buttons */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white p-2.5 rounded-full shadow-lg border border-gray-200 z-20 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white p-2.5 rounded-full shadow-lg border border-gray-200 z-20 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-2.5 left-0 right-0 flex justify-center gap-2 z-20">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-[#f73c5c] w-7"
                : "bg-white/70 hover:bg-white w-2"
            }`}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            aria-current={index === currentSlide ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
