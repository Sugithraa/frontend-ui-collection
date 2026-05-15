"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full flex justify-center mt-4">
      {/* OUTER (full width design) */}
      <div
        className={`w-[95%] mt-4 bg-[#059347] px-6 py-3 shadow-lg transition-all duration-300 ${
          open ? "rounded-2xl" : "rounded-full"
        }`}>
        {/* INNER (content constraint) */}
        <div className="container mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="logo" width={180} height={180} />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex gap-6 text-[#FFFFFF] text-base font-bold">
            <Link href="#">Home</Link>
            <Link href="#">Enterprise</Link>
            <Link href="#">Products</Link>
            <Link href="#">Documents</Link>
            <Link href="#">Contact</Link>
          </nav>

          {/* Mobile Icon */}
          <div className="lg:hidden text-[#FFFFFF]">
            {open ? (
              <X
                size={28}
                onClick={() => setOpen(false)}
                className="cursor-pointer"
              />
            ) : (
              <Menu
                size={28}
                onClick={() => setOpen(true)}
                className="cursor-pointer"
              />
            )}
          </div>
        </div>

        {/* Mobile Menu (also constrained) */}
        {open && (
          <div className="lg:hidden mt-4 max-w-7xl mx-auto flex flex-col gap-4 text-[#FFFFFF] text-base font-bold px-2">
            <Link href="#" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="#" onClick={() => setOpen(false)}>
              Enterprise
            </Link>
            <Link href="#" onClick={() => setOpen(false)}>
              Products
            </Link>
            <Link href="#" onClick={() => setOpen(false)}>
              Documents
            </Link>
            <Link href="#" onClick={() => setOpen(false)}>
              Contact
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
