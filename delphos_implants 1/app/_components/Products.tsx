"use client";

import Image from "next/image";
import { useState } from "react";

const products = {
  face: {
    title: "D2 FACE",
    desc: "Our extensive portfolio of plates and screws allows us to meet all our customers' needs, guaranteeing excellent results. We are always looking for ways to improve our products..",
    img: "/face.png",
  },
  hand: {
    title: "D2 HAND",
    desc: "Complete system of plates and screws for the treatment of fractures of the finger and hand bones. All plates offer the possibility of screws with fixation in the plate itself (locking screws).",
    img: "/hand.png",
  },
  extremities: {
    title: "D2 EXTREMITIES",
    desc: "Delphos offers two types of innovative screws, specially developed for hand and foot surgeries: the Conical Headless line and the Hurricane line.",
    img: "/extremities.png",
  },
};

export default function ProductsSection() {
  const [active, setActive] = useState<keyof typeof products>("face");

  return (
    <section className="w-full flex justify-center py-16 bg-[#FFFFFF]">
      <div className="w-[95%] container mx-auto bg-linear-to-r from-[#0F8F43] to-[#7CC242] rounded-3xl p-8 md:p-12">
        {/* TITLE */}
        <h2
          data-aos="fade-up"
          className="text-center text-[#FFFFFF] text-xl md:text-[28px] font-semibold mb-10">
          Our Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {/* LEFT TABS */}
          <div className="flex flex-col gap-4">
            <button
              data-aos="fade-up"
              onClick={() => setActive("face")}
              className={`px-6 py-6 rounded-xl text-2xl text-center font-medium transition ${
                active === "face"
                  ? "bg-[#8BC541] text-[#FFFFFF] shadow-md"
                  : "bg-[#FFFFFF] text-[#333333]"
              }`}>
              D2 Face
            </button>

            <button
              data-aos="fade-up"
              onClick={() => setActive("hand")}
              className={`px-6 py-6 rounded-xl text-2xl text-center font-medium transition ${
                active === "hand"
                  ? "bg-[#8BC541] text-[#FFFFFF] shadow-md"
                  : "bg-[#FFFFFF] text-[#333333]"
              }`}>
              D2 Hand
            </button>

            <button
              data-aos="fade-up"
              onClick={() => setActive("extremities")}
              className={`px-6 py-6 rounded-xl text-2xl text-center font-medium transition ${
                active === "extremities"
                  ? "bg-[#8BC541] text-[#FFFFFF] shadow-md"
                  : "bg-[#FFFFFF] text-gray-700"
              }`}>
              D2 Extremities
            </button>

            <button
              data-aos="fade-up"
              className="mt-4 mx-25 w-60 border border-[#FFFFFF] text-[#FFFFFF] px-5 py-2 rounded-lg text-[18px] font-semibold hover:bg-[#FFFFFF] hover:text-green-700 transition">
              View All Products
            </button>
          </div>

          {/* RIGHT CARD */}
          <div
            data-aos="fade-up"
            className="md:col-span-2 bg-[#FFFFFF] rounded-2xl p-6 lg:p-8 flex flex-col lg:flex-row gap-2 items-center">
            {/* IMAGE */}
            <div className="w-full md:w-1/2">
              <Image
                src={products[active].img}
                alt={products[active].title}
                width={400}
                height={400}
                className="rounded-xl object-cover"
              />
            </div>

            {/* TEXT */}
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl font-semibold text-[#333333] mb-3">
                {products[active].title}
              </h3>

              <p className="text-[#666666] text-[18px] font-medium mb-6">
                {products[active].desc}
              </p>

              <button className="bg-[#059347] hover:bg-green-700 text-[#FFFFFF] px-5 py-2 rounded-lg text-[18px] font-semibold transition">
                View Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
