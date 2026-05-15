"use client";

export default function Innovation() {
  return (
    <section className="w-full flex justify-center py-16 bg-gray-100">
      <div className="w-[95%] container mx-auto grid lg:grid-cols-2 gap-10 items-center">
        {/* LEFT CONTENT */}
        <div data-aos="fade-left">
          <h2 className="text-2xl lg:text-[28px] font-semibold text-[#s000000] mb-4">
            Advancing Health Through Purposeful Innovation
          </h2>

          <p className="text-[#666666] text-base leading-relaxed mb-4">
            At Delphos, every step is taken with the certainty that we are
            contributing to the improvement of people's health and well-being.
            Our history is marked by determination, collaboration, and the
            relentless pursuit of quality. We are committed to making a
            difference and will continue to move forward with passion and
            responsibility, always focused on offering the best to our
            customers.
          </p>

          <p className="text-[#666666] text-base leading-relaxed mb-4">
            We provide top-quality products that meet the expectations of the
            market and distributors. For us, excellence is not just a goal, but
            a daily practice. We believe in the importance of continuous
            improvement, which drives us to innovate and ensure that our
            solutions are always aligned with industry demands.
          </p>

          <p className="text-[#059347] text-base font-medium  mb-6">
            “We will work collaboratively with healthcare professionals, always
            seeking feedback and inspiration to drive continuous innovation.”
          </p>

          <button className="bg-[#059347] hover:bg-green-700 text-[#FFFFFF] px-6 py-3 rounded-lg text-[18px] font-semibold transition">
            View All Products
          </button>
        </div>

        {/* RIGHT VIDEO CARD */}
        <div
          data-aos="fade-right"
          className="rounded-2xl overflow-hidden bg-gray-200 flex items-center justify-center aspect-video">
          {/* Replace this with actual video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover">
            <source src="/video.mp4" type="video/mp4" />
          </video>

          {/* Placeholder text (remove when video used) */}
          {/* <span className="absolute text-gray-600 text-lg font-medium">
            Video 01
          </span> */}
        </div>
      </div>
    </section>
  );
}
