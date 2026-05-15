"use client";

import { useState, useEffect } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { Menu, X } from "lucide-react";

import Link from "next/link";
import Image from "next/image";
import logo from "@/public/atmos_logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShow(true); // show navbar
      } else {
        setShow(false); // hide navbar
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header
      className={`w-full shadow-sm fixed top-0 left-0 z-50 transition-all duration-300 ${
        show ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}>
      {/* Top Bar */}
      <div className="bg-[#006AB1] text-white text-sm px-6 py-2 flex justify-between items-center">
        <div className="flex gap-4">
          <FaFacebookF className="cursor-pointer hover:opacity-80" />
          <FaInstagram className="cursor-pointer hover:opacity-80" />
          <FaLinkedinIn className="cursor-pointer hover:opacity-80" />
          <FaYoutube className="cursor-pointer hover:opacity-80" />
        </div>

        <div>
          <select className="bg-[#006AB1] border border-white rounded px-2 py-1 text-sm">
            <option>EN</option>
            <option>OB</option>
          </select>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="bg-white px-6 md:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="w-12 h-12 flex items-center justify-center rounded-md overflow-hidden">
          <Image
            src={logo}
            alt="logo"
            className="object-contain w-full h-full"
          />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link href="/" className="hover:text-[#006AB1]">
            Home
          </Link>
          <Link href="/company" className="hover:text-[#006AB1]">
            Company
          </Link>
          <Link href="/products" className="hover:text-[#006AB1]">
            Products & Solutions
          </Link>
          <Link href="/downloads" className="hover:text-[#006AB1]">
            Downloads
          </Link>
          <Link href="/careers" className="hover:text-[#006AB1]">
            Careers
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Contact Button (desktop only) */}
          <button className="hidden md:block bg-[#006AB1] text-white px-5 py-2 rounded-md">
            Contact
          </button>

          {/* Hamburger (mobile only) */}
          <button className="md:hidden" onClick={() => setOpen(true)}>
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 transition ${
          open ? "visible" : "invisible"
        }`}>
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 h-full w-65 bg-white shadow-lg p-6 transform transition-transform ${
            open ? "translate-x-0" : "translate-x-full"
          }`}>
          {/* Close Button */}
          <div className="flex justify-end mb-6">
            <button onClick={() => setOpen(false)}>
              <X size={24} />
            </button>
          </div>

          {/* Mobile Menu */}
          <nav className="flex flex-col gap-5 text-gray-700 font-medium">
            <Link href="/" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="/company" onClick={() => setOpen(false)}>
              Company
            </Link>
            <Link href="/products" onClick={() => setOpen(false)}>
              Products & Solutions
            </Link>
            <Link href="/downloads" onClick={() => setOpen(false)}>
              Downloads
            </Link>
            <Link href="/careers" onClick={() => setOpen(false)}>
              Careers
            </Link>
          </nav>

          {/* Contact Button */}
          <button className="mt-6 w-full bg-[#006AB1] text-white py-2 rounded-md">
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
