// components/CompanySection.tsx

import Image from "next/image";

import doctor from "@/public/hospital.png"; // main image
import world from "@/public/world.png";
import mission from "@/public/doctor-1.png";
import history from "@/public/mission.png";
import careers from "@/public/careers.png";

export default function Company() {
  const cards = [
    { title: "Group of Companies", image: world },
    { title: "Mission", image: mission },
    { title: "History", image: history },
    { title: "Careers", image: careers },
  ];

  return (
    <section className="bg-gray-100 pt-16 sm:pt-16 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Section */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Left Image */}
          <div data-aos="flip-up" className="relative py-3">
            <Image
              src={doctor}
              alt="doctor"
              className="rounded-lg object-cover"
            />

            {/* Blue Badge */}
            <div className="absolute -top-1 -left-3 md:-top-2 md:-left-6 bg-[#006AB1] text-center text-white shadow-xl w-35 h-20 md:w-45 md:h-30.5 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl flex flex-col justify-center px-6">
              <p className="text-sm md:text-lg  leading-tight font-bold">
                Together ahead.{" "}
              </p>
              {/* <p className="text-lg font-bold mt-1">ahead.</p> */}
              <p className="text-sm md:text-lg   font-bold mt-1">Since 1888.</p>
            </div>
          </div>

          {/* Right Content */}
          <div data-aos="flip-up">
            <p className="text-md text-gray-500 mb-2">Company</p>

            <h2 className="text-2xl md:text-3xl font-semibold text-[#006AB1] mb-4">
              ATMOS MedizinTechnik
            </h2>

            <p className="text-gray-600 mb-4 text-sm leading-relaxed text-justify">
              ATMOS offers medical professionals all over the world not only
              first-class medical technology devices and products, but also
              complete service relating to procurement, modernization, and
              maintenance.
            </p>

            <p className="text-gray-600 mb-6 text-sm leading-relaxed text-justify">
              The ATMOS Group employs over 300 people worldwide. Internationally
              positioned, it has 15 subsidiaries and  representative offices in
              India and Colombia as well as approximately 70 national agencies.
              Always keeping the demands and needs of users in mind, we develop
              application-oriented solutions that are safe and reliable. We
              supply manufacturers, distributors, hospitals, and doctors
              worldwide with medical suction systems as well as complete
              solutions for ENT, gynecology, and swallowing diagnostics.
            </p>

            <button className="bg-[#006AB1] text-white px-6 py-2 rounded-md hover:bg-[#166bbd] transition">
              Learn More About Us
            </button>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {cards.map((item, index) => (
            <div
              key={index}
              data-aos="flip-left"
              className="bg-white rounded-lg shadow-md overflow-hidden text-center hover:shadow-lg transition">
              {/* Image */}
              <div className="w-full h-40 relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>

                <button className="text-[#006AB1] text-sm font-medium hover:underline">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
