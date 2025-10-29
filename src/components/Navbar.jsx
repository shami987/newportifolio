import React from 'react';
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="flex justify-between items-center p-6 fixed top-0 left-0 w-full bg-[#0b0b16] text-white z-50 shadow-md">
    <h1 className="text-2xl font-bold">
    <span className="text-white">Port</span>
    <span className="text-purple-500">folio</span>

    </h1>
    <ul className="hidden md:flex space-x-8 text-gray-300">
    <li><a href="#home" className="hover:text-purple-400">Home</a></li>
    <li><a href="#about" className="hover:text-purple-400">About</a></li>
    <li><a href="#skills" className="hover:text-purple-400">Skills</a></li>
    <li><a href="#projects" className="hover:text-purple-400">My projects</a></li>

    </ul>
<div className="hidden md:block">
  <button>
    <a
      href="#contact"
      className="border border-white rounded-full px-4 py-1 text-sm md:text-base hover:bg-purple-500 hover:border-purple-500 transition"
    >
      Contact
    </a>
  </button>
</div>
{/* Mobile Menu Icon */}
<div
  className="md:hidden text-2xl text-purple-400 cursor-pointer"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? <FaTimes /> : <FaBars />}
</div>

{/* Mobile Dropdown */}
{menuOpen && (
  <ul className="absolute top-20 left-0 w-full bg-[#111122] flex flex-col items-center space-y-6 py-8 md:hidden">
    <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
    <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
    <li><a href="#projects" onClick={() => setMenuOpen(false)}>My Projects</a></li>
    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
  </ul>
)}



    </nav>
  )
}
export default Navbar;