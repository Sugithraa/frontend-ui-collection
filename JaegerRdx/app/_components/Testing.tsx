"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import DynamicVideoPlayer from "../_component/DynamicVideoPlayer";

export default function Testing() {
  return (
    <section className="w-full bg-[#F0FFF2] py-16">
      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-10 items-start">
        {/* LEFT SIDE */}
        <div data-aos="fade-up" className="lg:col-span-7 space-y-6">
          {/* Tag */}
          <span className="bg-[#3DAA4A2E] text-[#3DAA4A] text-base px-3 py-1 rounded-md">
            Pulmonary Function Testing
          </span>

          {/* Title */}
          <h2 className="text-3xl md:text-[38px] font-semibold text-[#1F242E] mt-6">
            Vyntus™ BODY Plethybaseograph
          </h2>

          {/* Description */}
          <p className="text-[#333333] text-base leading-relaxed">
            People come in all shapes and sizes, so we designed Vyntus™ BODY to
            accommodate most patients while maintaining a compact footprint.
            This state-of-the-art plethybaseograph integrates advanced
            technology and baseart innovations to ensure accuracy, ease of use,
            and patient comfort.
          </p>

          {/* VIDEO BOX */}
          <div
            data-aos="fade-up"
            className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center">
            <DynamicVideoPlayer
              type="360"
              className=" w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Bottom Text */}
          <p className="text-[#333333] text-base">
            Vyntus™ BODY is the ideal plethybaseograph for precise lung volume
            measurement, combining innovative technology with an intuitive,
            patient-friendly design.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div data-aos="fade-up" className="lg:col-span-5 flex flex-col gap-6">
          <div data-aos="fade-up" className="w-full h-80 relative">
            <Image
              src="/JaegerRdx/product-1.png"
              alt="Product 1"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          <div data-aos="fade-up" className="w-full h-80 relative">
            <Image
              src="/JaegerRdx/product-2.png"
              alt="Product 2"
              fill
              className="object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <button className="flex items-center bg-[#3DAA4A] text-[#FFFFFF] text-base font-medium px-5 py-2 rounded-md hover:bg-green-700 transition">
              Explore More <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
