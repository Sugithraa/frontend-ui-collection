"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);

  const menu = [
    { name: "Home", dropdown: ["Overview", "Updates"] },
    { name: "Products", dropdown: ["Microscopes", "Accessories"] },
    { name: "Services", dropdown: ["Support", "Training"] },
    { name: "Warranty", dropdown: ["Register", "Policy"] },
    { name: "About", dropdown: ["Company", "Team"] },
    { name: "Contact", dropdown: ["Email", "Locations"] },
  ];

  return (
    <header className="w-full bg-[#FFFFFF] shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* LEFT: Logo centered across both rows */}
        <div className="flex items-center h-22">
          <Image
            src="/seiler/logo.png"
            alt="Seiler Medical"
            width={140}
            height={40}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col items-end w-full">
          {/* TOP BAR */}
          <div className="flex items-center gap-6 text-base text-[#333333] py-2">
            <button>Schedule a Demo</button>
            <button>Corporate Site</button>

            <button
              className="group inline-flex items-center gap-3 bg-[#0475BC] hover:bg-[#035f98] text-[#FFFFFF] px-4 py-1.5
        rounded-full text-base font-semibold transition-all duration-300">
              <span>Search</span>

              <span className="w-7 h-7 bg-[#FFFFFF] rounded-full flex items-center justify-center transform transition duration-300 group-hover:scale-110">
                <ArrowRight className="text-[#0475BC]" size={14} />
              </span>
            </button>
          </div>

          {/* MAIN NAV */}
          <nav className="flex items-center gap-8 text-base font-medium text-[#333333] pb-3">
            {menu.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setOpen(item.name)}
                onMouseLeave={() => setOpen(null)}>
                {/* Menu Item */}
                <div className="flex items-center gap-1 cursor-pointer hover:text-blue-500">
                  {item.name}
                  <ChevronDown size={14} />
                </div>

                {/* Dropdown */}
                <div
                  className={`absolute top-full left-0 mt-2 w-44 bg-[#FFFFFF] shadow-lg rounded-lg py-2 transition-all duration-200 ${
                    open === item.name
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible translate-y-2"
                  }`}>
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub}
                      href="#"
                      className="block px-4 py-2 text-sm hover:bg-gray-100">
                      {sub}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
