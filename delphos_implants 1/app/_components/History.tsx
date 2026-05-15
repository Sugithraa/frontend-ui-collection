import React from "react";

export default function History() {
  return (
    <section className="w-full flex justify-center pt-6 bg-gray-100">
      <div className="w-[95%] container mx-auto space-y-10">
        <div className="bg-[#F5F5F5] border border-[#F5F5F5] shadow-md rounded-2xl">
          {/* TOP SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center p-4 lg:p-8">
            {/* LEFT VIDEO (8 cols) */}
            <div
              data-aos="fade-left"
              className="col-span-12 lg:col-span-7 rounded-2xl overflow-hidden bg-[#F5F5F5] h-55 sm:h-70 lg:h-auto">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover">
                <source src="/video.mp4" type="video/mp4" />
              </video>
            </div>

            {/* RIGHT CONTENT (4 cols) */}
            <div data-aos="fade-right" className="col-span-12 lg:col-span-5">
              <p className="text-[#333333] text-[18px] font-medium">
                Our History
              </p>

              <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold text-[#333333] mb-2">
                Delphos was born from the union of visionaries.
              </h3>

              <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold text-[#006938] mb-4">
                with over 25 years of experience
              </h3>

              <p className="text-[#666666] text-base leading-relaxed mb-4">
                This expertise was fundamental in establishing a successful
                formula that combines an understanding of the sector's needs
                with an unwavering commitment to quality.
              </p>

              <p className="text-[#666666] text-base leading-relaxed mb-4">
                With this robust infrastructure, we are able to offer customized
                and innovative solutions that meet the demands of healthcare
                professionals and provide significant benefits to patients. Our
                mission is to continuously improve the quality of life of those
                who need surgical implants, through the creation of increasingly
                advanced and safe products. Thus, we are committed to making a
                difference in people's health and well-being, always with a
                spirit of overcoming challenges and achieving excellence in
                everything we do.
              </p>

              <button className="bg-[#059347] hover:bg-[#047a3a] text-white px-4 sm:px-5 py-2 rounded-lg text-[16px] sm:text-[18px] font-semibold transition w-fit">
                Know About Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
