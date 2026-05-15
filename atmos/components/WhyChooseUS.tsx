import Image from "next/image";
import doctor from "@/public/png.png";
import icon1 from "@/public/brain.png";
import icon2 from "@/public/solutions.png";
import icon3 from "@/public/supply.png";

export default function WhyChooseUs() {
  return (
    <section className="bg-gray-100 pt-16 sm:pt-16 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div data-aos="zoom-in-left">
            <p className="text-sm text-gray-500 mb-2">Why choose us</p>

            <h2 className="text-2xl md:text-3xl font-bold text-[#006AB1] mb-4">
              We Think We Can Preserve More Lives
            </h2>

            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              ATMOS offers medical professionals all over the world not only
              first-class medical technology devices and products, but also
              complete service relating to procurement, modernization, and
              maintenance.
            </p>

            {/* FEATURES */}
            <div className="space-y-5">
              {/* ITEM 1 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex items-center justify-center">
                  <Image
                    src={icon1}
                    alt="icon"
                    className="object-contain w-full h-full p-1"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006AB1] ">
                    Innovative Medical Technology
                  </h4>
                  <p className="text-sm text-gray-600">
                    Advanced medical devices designed to improve clinical
                    precision and patient outcomes.
                  </p>
                </div>
              </div>

              {/* ITEM 2 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10  shrink-0 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex items-center justify-center">
                  <Image
                    src={icon2}
                    alt="icon"
                    className="object-contain w-full h-full p-1"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006AB1] ">
                    Complete Medical Solutions
                  </h4>
                  <p className="text-sm text-gray-600">
                    End-to-end services from procurement and installation to
                    modernization and maintenance.
                  </p>
                </div>
              </div>

              {/* ITEM 3 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10  shrink-0 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex items-center justify-center">
                  <Image
                    src={icon3}
                    alt="icon"
                    className="object-contain w-full h-full p-1"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-[#006AB1] ">
                    Complete Medical Supply
                  </h4>
                  <p className="text-sm text-gray-600">
                    Lorem ipsum or lipsum as it is sometimes known
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            data-aos="zoom-in-right"
            className="w-full h-100 bg-gray-200 rounded-lg overflow-hidden">
            <Image
              src={doctor}
              alt="doctor"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
