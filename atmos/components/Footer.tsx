import React from "react";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Twitter,
} from "lucide-react";
import logo from "@/public/atmos_logo.png";

export default function Footer() {
  return (
    <footer className="bg-white pt-10 pb-5 border-t border-blue-100">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 lg:gap-16">
          {/* Column 1 */}
          <div data-aos="fade-up-left">
            <div className="mb-1">
              <Image
                src={logo}
                alt="ATMOS MedizinTechnik"
                width={80}
                height={75}
              />
            </div>

            <div className="relative flex items-center max-w-55 h-10">
              <input
                type="email"
                placeholder="Email address"
                className="w-full h-full bg-[#006AB1] text-white placeholder-blue-100 px-3 rounded-l-md outline-none text-xs"
              />

              <button className="h-full flex items-center justify-center bg-white border-3 border-[#006AB1] border-l-0 px-3 rounded-r-md group">
                <span className="text-[#006AB1] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* Column 2 */}
          <div data-aos="fade-up">
            <h4 className="font-semibold text-gray-900 mb-4 text-md">About</h4>
            <ul className="space-y-2 text-[#58a1d4] text-md">
              <li>
                <a href="#" className="hover:text-[#006AB1]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#006AB1]">
                  Imprint
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#006AB1]">
                  News Articles
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#006AB1]">
                  General Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#006AB1]">
                  Purchase Terms
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div data-aos="fade-up">
            <h4 className="font-semibold text-gray-900 mb-4 text-md">
              Marketing
            </h4>
            <ul className="space-y-2 text-[#006AB1] text-md">
              <li>
                <a href="#">Medical Suction</a>
              </li>
              <li>
                <a href="#">ENT</a>
              </li>
              <li>
                <a href="#">Gynecology</a>
              </li>
              <li>
                <a href="#">Diagnostics</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div data-aos="fade-up">
            <h4 className="font-semibold text-gray-900 mb-4 text-md">
              Quick Links
            </h4>
            <ul className="space-y-2 text-[#58a1d4] text-md">
              <li>
                <a href="#">Mission</a>
              </li>
              <li>
                <a href="#">Company Group</a>
              </li>
              <li>
                <a href="#">History</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Downloads</a>
              </li>
            </ul>
          </div>

          {/* Column 5 */}
          <div data-aos="fade-up-right">
            <h4 className="font-semibold text-gray-900 mb-4 text-md">
              Contacts
            </h4>

            <div className="space-y-3 text-[#58a1d4] text-md">
              <div className="flex items-start gap-2">
                <Phone size={16} className="mt-1 shrink-0" />
                <a href="tel:888-738-9757">888-738-9757</a>
              </div>

              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 shrink-0" />
                <span className="leading-tight">
                  4095 E. La Palma Ave., Suite N, Anaheim, CA
                </span>
              </div>
            </div>

            {/* Social */}
            <div className="flex flex-wrap gap-2 mt-5">
              {[Linkedin, Facebook, Instagram, Youtube, Mail, Twitter].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-7 h-7 rounded-full border border-blue-200 flex items-center justify-center text-[#006AB1] hover:bg-blue-50">
                    <Icon size={13} />
                  </a>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-5 border-t border-blue-100 text-center">
          <p className="text-gray-700 text-xs">
            © 2026 ATMOS MedizinTechnik GmbH – All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
