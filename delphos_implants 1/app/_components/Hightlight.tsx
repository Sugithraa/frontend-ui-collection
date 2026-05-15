"use client";

import { Check, SendHorizontal } from "lucide-react";
import Image from "next/image";

export default function Highlight() {
  return (
    <section className="w-full flex justify-center py-6 bg-[#FFFFFF]">
      <div className="w-[95%] container mx-auto space-y-10">
        {/* TOP SECTION */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT VIDEO */}
          <div
            data-aos="fade-left"
            className="rounded-2xl overflow-hidden bg-[#FFFFFF] min-h-70 flex items-center justify-center">
            {/* Replace with actual video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover">
              <source src="/video.mp4" type="video/mp4" />
            </video>
          </div>

          {/* RIGHT CONTENT */}
          <div data-aos="fade-right">
            <h3 className="text-[24px] font-semibold text-[#000000] mb-4">
              D2 Face
            </h3>

            <p className="text-[#666666] text-base leading-relaxed mb-4">
              Delphos plates and screws are manufactured in titanium. All plates
              come with engraved DELPHOS logo, thus preventing possible
              forgeries. All of our plates also have their Lot Number and
              Reference engraved, providing traceability as required. We are
              able to meet all customer requirements because all of our
              manufacturing process and controls are performed in-house.
            </p>

            {/* BULLETS */}
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-base text-[#666666]">
                <Image
                  src="/send.png"
                  alt="send"
                  width={16}
                  height={16}
                  className="mt-1"
                />
                ES plates are designed for precision and stability in surgical
                applications.
              </li>

              <li className="flex items-start gap-2 text-base text-[#666666]">
                <Image
                  src="/send.png"
                  alt="send"
                  width={16}
                  height={16}
                  className="mt-1"
                />
                L plates provide reliable support for angular fixation needs.
              </li>

              <li className="flex items-start gap-2 text-base text-[#666666]">
                <Image
                  src="/send.png"
                  alt="send"
                  width={16}
                  height={16}
                  className="mt-1"
                />
                Z plates offer versatile positioning for complex bone
                structures.
              </li>

              <li className="flex items-start gap-2 text-base text-[#666666]">
                <Image
                  src="/send.png"
                  alt="send"
                  width={16}
                  height={16}
                  className="mt-1"
                />
                1.2 mm screws ensure secure fixation in delicate areas.
              </li>
            </ul>

            <button className="bg-[#059347] hover:bg-green-700 text-[#FFFFFF] px-5 py-2 rounded-lg text-[18px] font-semibold transition">
              View Products
            </button>
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div
          data-aos="fade-up"
          className="rounded-3xl bg-linear-to-r from-[#0F8F43] to-[#7CC242] text-[#FFFFFF] text-center py-10 px-6">
          <h3 className="text-xl md:text-3xl lg:text-[34px] font-medium mb-6 max-w-7xl mx-auto">
            Our focus is to be recognized as a partner company for our
            distributors and customers, building solid and lasting partnerships.
          </h3>

          <button className="border border-[#FFFFFF] px-6 py-2 rounded-lg text-[18px] font-semibold hover:bg-[#FFFFFF] hover:text-green-700 transition">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
}
