"use client";
import React, { useState } from "react";
import Image from "next/image";
import girl1 from "@/public/girl1.png";
import girl2 from "@/public/girl2.png";
import girl3 from "@/public/girl3.png";
import girl4 from "@/public/girl4.png";

const TestimonialSection = () => {
  const [startIndex, setStartIndex] = useState(0);
  const testimonials = [
    {
      name: "Evgeny Shabash",
      role: "Area Sales Manager",
      text: "I like what I do, because ultimately the world is getting better thanks to the distribution of our products and our innovations.",
      image: girl1, // Replace with your image
    },
    {
      name: "Britta-Andrea Jurecka",
      role: "Director HR & Legal",
      text: "At ATMOS, I can reach my full potential personally and professionally as part of a great, global team and make my concepts of good HR work and corporate culture come true.",
      image: girl2,
    },
    {
      name: "Sabrina Hogg",
      role: "Director Marketing & Communications",
      text: "Right from my first day at ATMOS, I had the freedom and trust to transform what had been a purely operational advertising department into strategic marketing.",
      image: girl3,
    },
    {
      name: "Ohannes Jaschke",
      role: "Industrial Mechanic and Trainer in the Metal Center Division",
      text: "When I do the programming for turned and milled parts, I contribute to the development of new products and thus to the best solution of the highest quality for doctors and medical professionals.",
      image: girl4,
    },
  ];

  return (
    <section className="bg-white py-20">
      {/* 1. Updated Container with your requested padding */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        {/* Header Content */}
        <div data-aos="fade-up" className="mb-8">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">
            Experienced professionals
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#006AB1] leading-tight">
            ATMOS as an employer for <br className="hidden md:block" />
            experienced professionals
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-350 mx-auto">
          {testimonials
            .slice(startIndex, startIndex + 3)
            .map((person, index) => (
              <div
                key={index}
                data-aos="fade-up"
                className="bg-[#f8fafd] border border-blue-200 rounded-[25px] p-8 flex flex-col items-start transition-shadow hover:shadow-md">
                {/* Unique Rounded Image: Top-left, top-right, and bottom-right are rounded, 
                but we match the screenshot's specific large rounded corner style */}
                <div className="relative w-50 md:w-35 aspect-4/3 mb-6 overflow-hidden rounded-tl-[10px] rounded-tr-[10px] rounded-bl-[10px] rounded-br-[10px]">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>

                {/* Name & Role */}
                <h3 className="text-[#006AB1] font-bold text-lg mb-4 leading-snug">
                  {person.name}, {person.role}
                </h3>

                {/* Testimonial Text */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {person.text}
                </p>
              </div>
            ))}
        </div>

        {/* Slider Indicators */}
        <div className="flex justify-center mt-10 gap-2">
          <div
            onClick={() => setStartIndex(0)}
            className={`w-12 h-1.5 rounded-full cursor-pointer ${
              startIndex === 0 ? "bg-[#006AB1]" : "bg-gray-200"
            }`}></div>

          <div
            onClick={() => setStartIndex(1)}
            className={`w-12 h-1.5 rounded-full cursor-pointer ${
              startIndex === 1 ? "bg-[#006AB1]" : "bg-gray-200"
            }`}></div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
