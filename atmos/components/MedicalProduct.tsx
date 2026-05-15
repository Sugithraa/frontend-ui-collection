"use client";
import React, { useState } from "react";
import Image from "next/image";
import suction from "@/public/suction.png";
import ent from "@/public/ent.png";
import gynecology from "@/public/gynecology.png";
import swallowing from "@/public/swallowing.png";

import { ArrowRight } from "lucide-react"; // Optional: for a cleaner link style

const MedicalProduct = () => {
  const [startIndex, setStartIndex] = useState(0);
  const cards = [
    {
      title: "Medical Suction Systems",
      description:
        "Together with our customers in hospitals and the homecare sector, we have been developing medical suction systems for daily use on patients for over 130 years.",
      image: suction, // Replace with your image paths
    },
    {
      title: "ENT",
      description:
        "We develop our solutions based on the application and together with medical professionals. Intuitive operation, safety, infection control, and efficiency are top priorities.",
      image: ent,
    },
    {
      title: "Gynecology",
      description:
        "More than 130 years of expertise in the development of medical technology devices, products, and solutions along with the worldwide.",
      image: gynecology,
    },
    {
      title: "Swallowing Diagonistics",
      description:
        "Our FEES systems for the diagnosis of dysphagia provide an excellent mobile solution for flexible endoscopy as well as customized software for easy and direct documentation of findings.",
      image: swallowing,
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        <div data-aos="fade-up" className="mb-8">
          <p className="text-gray-600 text-sm font-medium mb-2">
            Medical Technology from the Black Forest
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#006AB1] leading-tight">
            Medical suction systems and products blue-600
            <br className="hidden md:block" />
            for ENT & GYN – Safe and Reliable
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto text-start">
          {cards.slice(startIndex, startIndex + 3).map((card, index) => (
            <div
              key={index}
              data-aos="fade-up"
              className="flex flex-col rounded-2xl overflow-hidden border-10 border-[#006AB1]  shadow-sm">
              {/* Image Container */}
              <div className="relative h-64 w-full">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Content Container */}
              <div className="bg-[#006AB1] p-6 grow flex flex-col text-white">
                <h3 className="text-2xl font-semibold font-size-[18px] mb-4">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6 grow opacity-90">
                  {card.description}
                </p>

                <a
                  href="#"
                  className="inline-flex items-center text-sm font-semibold border-b border-white/40 w-fit pb-1 hover:border-white transition-colors">
                  View All Product Category
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Pagination Indicator */}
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

export default MedicalProduct;
