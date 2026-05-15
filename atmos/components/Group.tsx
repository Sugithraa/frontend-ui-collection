import React from "react";
import Image from "next/image";
import group from "@/public/Group 40.png";
import blank from "@/public/png.png";

const GroupSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* 1. Top Background Image Section */}
      <div className="relative h-80 md:h-100 w-full">
        <Image
          src={group} // Replace with your actual image path
          alt="ATMOS Team"
          fill
          className="object-cover"
          priority
        />
        {/* Subtle dark overlay to make text pop if needed */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* 2. Content Container - Positioned to overlap */}
      <div
        data-aos="fade-left"
        className="max-w-350 mx-auto px-6 md:px-10 lg:px-30 relative -mt-20 md:-mt-28 lg:-mt-40 pt-6 md:pt-10 ">
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-12 items-end ">
          {/* Left Side: Floating Rounded Box (The transparent/checkered area in your image) */}
          <div className="relative aspect-square h-65 md:h-105 lg:h-105 w-full bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
            {/* This represents the image/content inside the white rounded box */}
            <div className="w-full h-full bg-slate-50 flex items-center justify-center">
              <Image
                src={blank} // Replace with your actual image path
                alt="ATMOS Team"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Side: Text Content */}
          <div
            data-aos="fade-right"
            className="flex flex-col justify-end pt-6 md:pt-10 lg:pt-0 pb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#006AB1] mb-6">
              Skilled professionals and managers
            </h2>
            <p className="text-gray-600 text-[15px] leading-relaxed max-w-xl">
              The ATMOS Group employs over 300 people worldwide. Internationally
              positioned, it has 15 subsidiaries and representative offices in
              India and Colombia as well as approximately 70 national agencies.
              Always keeping the demands and needs of users in mind, we develop
              application-oriented solutions that are safe and reliable. We
              supply manufacturers, distributors, hospitals, and doctors
              worldwide with medical suction systems as well as complete
              solutions for ENT, gynecology, and swallowing diagnostics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GroupSection;
