
import React, { useState } from "react";
import tiffin from "../../assets/tiffin.webp";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50
                    bg-gray-950 text-white shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4
                      flex items-center justify-between">

        {/* Logo */}
      <a href="/" className="flex items-center gap-2">
  <img
    src={tiffin}
    alt="Tiffin Dabba Logo"
    className="w-10 h-10 object-contain"
  />

  <span className="text-2xl font-bold text-white">
  Dabba
  </span>
</a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-indigo-400
                         transition duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

       
       <div>

<div className="hidden md:flex items-center gap-4 ">
    <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg transition">
      Login
    </button>
    <button className="bg-transparent hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition">
      Sign up
    </button>
</div>

       </div>

 
      </div>

     
     
    </nav>
  );
};

export default Navbar;
