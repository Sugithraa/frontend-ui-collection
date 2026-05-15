"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#FFFFFF] shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <img src="/JaegerRdx/logo.png" className="w-60 h-15 object-contain" />

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-6 text-[#333333] text-base font-medium">
          <Link href="#" className="font-bold underline">
            Home
          </Link>

          {/* PRODUCTS */}
          <div className="relative group">
            <div className="flex items-center gap-1 cursor-pointer">
              Products <ChevronDown size={16} className="text-[#3DAA4A]" />
            </div>
            <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-[#FFFFFF] shadow-lg rounded-md w-48 p-2">
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Product 1
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Product 2
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Product 3
              </Link>
            </div>
          </div>

          <Link href="#">Services</Link>
          <Link href="#">Infection Prevention</Link>

          {/* ABOUT */}
          <div className="relative group">
            <div className="flex items-center gap-1 cursor-pointer">
              About <ChevronDown size={16} className="text-[#3DAA4A]" />
            </div>
            <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-[#FFFFFF] shadow-lg rounded-md w-48 p-2">
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Company
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Leadership
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Careers
              </Link>
            </div>
          </div>

          {/* EDUCATION */}
          <div className="relative group">
            <div className="flex items-center gap-1 cursor-pointer">
              Education & Resources
              <ChevronDown size={16} className="text-[#3DAA4A]" />
            </div>
            <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-[#FFFFFF] shadow-lg rounded-md w-56 p-2">
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Articles
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Guides
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Downloads
              </Link>
            </div>
          </div>

          {/* NEWS */}
          <div className="relative group">
            <div className="flex items-center gap-1 cursor-pointer">
              News <ChevronDown size={16} className="text-[#3DAA4A]" />
            </div>
            <div className="absolute left-0 top-full mt-2 hidden group-hover:block bg-[#FFFFFF] shadow-lg rounded-md w-48 p-2">
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Latest News
              </Link>
              <Link href="#" className="block px-4 py-2 hover:bg-[#333333]">
                Events
              </Link>
            </div>
          </div>

          <Link href="#">Contact</Link>
        </nav>

        {/* Desktop Search */}
        <button className="hidden lg:flex items-center gap-4 bg-[#3DAA4A] text-[#FFFFFF] text-base font-medium px-6 py-2 rounded-md hover:bg-green-700 transition">
          Search
          <Search size={20} />
        </button>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-[#333333]"
          onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white px-6 pb-4 space-y-4 text-[#333333] font-medium">
          <Link href="#" className="block">
            Home
          </Link>
          <Link href="#" className="block">
            Products
          </Link>
          <Link href="#" className="block">
            Services
          </Link>
          <Link href="#" className="block">
            Infection Prevention
          </Link>
          <Link href="#" className="block">
            About
          </Link>
          <Link href="#" className="block">
            Education & Resources
          </Link>
          <Link href="#" className="block">
            News
          </Link>
          <Link href="#" className="block">
            Contact
          </Link>

          {/* Mobile Search */}
          <button className="w-full flex items-center justify-center gap-2 bg-[#3DAA4A] text-white py-2 rounded-md">
            Search <Search size={18} />
          </button>
        </div>
      )}
    </header>
  );
}
