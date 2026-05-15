"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import image1 from "@/public/a1.png";
import image2 from "@/public/a3.png";
import image3 from "@/public/a4.png";

export default function BannerSlider() {
  const slides = [image1, image2, image3];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src={slides[current]}
        className="w-full h-full object-cover"
        alt="slide"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div
        data-aos="fade-up"
        className="absolute inset-0 flex flex-col justify-end items-center text-center pb-16 text-white px-4">
        <h1 className="text-2xl md:text-4xl font-bold leading-tight">
          The Treatment Unit for <br />
          Functionality and Visualization
        </h1>

        {/* Dots */}
        <div className="flex gap-2 mt-6">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1 w-8 rounded-sm transition-all duration-300 ${
                i === current ? "bg-primary" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 md:left-10 lg:left-20 top-1/2 -translate-y-1/2 bg-white/40 p-2 rounded-full">
        <ChevronLeft />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 md:right-10 lg:right-20 top-1/2 -translate-y-1/2 bg-white/40 p-2 rounded-full">
        <ChevronRight />
      </button>
    </div>
  );
}
