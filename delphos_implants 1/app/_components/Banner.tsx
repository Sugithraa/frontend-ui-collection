"use client";

export default function Banner() {
  return (
    <section className="w-full flex justify-center mt-6">
      {/* OUTER */}
      <div className="w-[95%] rounded-3xl overflow-hidden relative h-screen">
        {/* 🎥 Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover">
          <source src="/video.mp4" type="video/mp4" />
        </video>

        {/* INNER CONTENT (constrained) */}
        <div className="relative z-10 container mx-auto h-full flex mt-150 px-6 ">
          <div className="max-w-3xl text-white">
            <h1
              data-aos="fade-up"
              className="text-3xl md:text-4xl font-bold leading-snug mb-6">
              To restore people's quality of life
              <br />
              through cutting-edge technologies.
            </h1>

            <button
              data-aos="fade-up"
              className="border border-white px-5 py-2 rounded-lg hover:bg-white hover:text-[#059347] transition text-[18px] font-semibold">
              Who We Are
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
