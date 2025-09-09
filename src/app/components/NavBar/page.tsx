
"use client"
import Link from "next/link";
import { useState } from "react";
import { useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo will go here */}
          <div className="text-2xl font-bold">
            <Link href="/">Armoni</Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-gray-300">Home</Link>
            <Link href="/projects" className="hover:text-gray-300">Projects</Link>
            <Link href="/contact" className="hover:text-gray-300">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? "✖️" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-700 px-4 pt-2 pb-4 space-y-2">
          <Link href="/" className="block hover:text-gray-300">Home</Link>
          <Link href="/projects" className="block hover:text-gray-300">Projects</Link>
          <Link href="/contact" className="block hover:text-gray-300">Contact</Link>
        </div>
      )}
    </nav>
  );
}
