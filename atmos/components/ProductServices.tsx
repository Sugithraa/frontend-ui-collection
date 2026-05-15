// components/ProductServices.tsx

// import { Wrench, Truck, User } from "lucide-react";
import Image from "next/image";
import user from "@/public/wartung-1.png";
import truck from "@/public/retour-1.png";

export default function ProductServices() {
  const services = [
    {
      title: "Repairs & Maintenance",
      image: user,
    },
    {
      title: "Returns & Complaints",
      image: truck,
    },
    {
      title: "Repairs & Maintenance",
      image: user,
    },
  ];
  return (
    <section className="bg-gray-100 pt-16 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        {/* Heading */}
        <h2
          data-aos="fade-up"
          className="text-2xl md:text-3xl font-semibold text-[#006AB1]">
          Product-related services
        </h2>

        {/* Description */}
        <p
          data-aos="fade-up"
          className="mt-4 max-w-2xl mx-auto text-gray-600 text-sm md:text-base">
          ATMOS offers medical professionals all over the world not only
          first-class medical technology devices and products, but also complete
          service relating to procurement, modernization, and maintenance.
        </p>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              className="bg-[#006AB1] text-white rounded-xl py-10 px-6 flex flex-col items-center justify-center hover:scale-105 transition duration-300">
              {/* Image Box */}
              <div className="bg-white p-4 rounded-lg mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg">{item.title}</h3>
            </div>
          ))}
        </div>

        {/* Button */}
        <div data-aos="fade-up" className="mt-10">
          <button className="bg-[#006AB1] text-white px-6 py-2 rounded-md hover:bg-[#006AB1] transition">
            Technical Product Service
          </button>
        </div>
      </div>
    </section>
  );
}
