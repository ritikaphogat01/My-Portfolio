import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaHome, FaUser, FaProjectDiagram, FaEnvelope } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>

      {/* Desktop Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-[#183453] shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          {/* Logo */}
       <div
  className={`text-3xl font-bold tracking-wide   ${
    scrolled ? "text-transparent bg-clip-text bg-gradient-to-r from-[#D5E3F3] to-[#6598D2]" 
             : "text-transparent bg-clip-text bg-gradient-to-r from-[#2F65A3] to-[#6598D2]"
  } transition-all duration-500 cursor-pointer hover:scale-110`}
  style={{ fontFamily: "'Pacifico', cursive" }} 
>
  Ritika Phogat
</div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            {[, "about", "projects", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`text-[23px] font-semibold transition ${
                  scrolled
                    ? "text-[#D5E3F3] hover:text-[#6598D2]"
                    : "text-[#183453] hover:text-[#2F65A3]"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            {isOpen ? (
              <RxCross2
                className={`text-2xl cursor-pointer ${
                  scrolled ? "text-[#D5E3F3]" : "text-[#183453]"
                }`}
                onClick={() => setIsOpen(false)}
              />
            ) : (
              <GiHamburgerMenu
                className={`text-2xl cursor-pointer ${
                  scrolled ? "text-[#D5E3F3]" : "text-[#183453]"
                }`}
                onClick={() => setIsOpen(true)}
              />
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-[#183453] shadow-md">
            {[, "about", "projects", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="block px-4 py-2 text-[#D5E3F3] hover:bg-[#2F65A3] transition"
                onClick={() => setIsOpen(false)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Side Floating Social Icons */}
    

      <div className="fixed top-1/3 left-2 sm:left-4 flex flex-col items-center space-y-3 z-50">
  <a
    href="https://github.com/ritikaphogat01"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#183453] text-[#D5E3F3] p-2 sm:p-3 rounded-full shadow-md hover:bg-[#2F65A3] transition-transform transform hover:scale-110"
  >
    <FaGithub className="text-lg sm:text-xl" />
  </a>
  <a
    href="https://www.linkedin.com/in/ritika-phogat/"
    target="_blank"
    rel="noopener noreferrer"
    className="bg-[#2F65A3] text-white p-2 sm:p-3 rounded-full shadow-md hover:bg-[#6598D2] transition-transform transform hover:scale-110"
  >
    <FaLinkedin className="text-lg sm:text-xl" />
  </a>
</div>


      {/* Sticky Footer Nav (Mobile Only) */}
      <div className="fixed bottom-0 left-0 w-full bg-[#183453] text-[#D5E3F3] shadow-inner flex justify-around py-2 md:hidden z-50">
        {/* <a href="#home" className="text-[22px] flex flex-col items-center text-sm hover:text-[#6598D2] transition">
          <FaHome /> Home
        </a> */}
        <a href="#about" className="text-[22px] flex flex-col items-center text-sm hover:text-[#6598D2] transition">
          <FaUser /> About
        </a>
      
        <a href="#projects" className="text-[22px] flex flex-col items-center text-sm hover:text-[#6598D2] transition">
          <FaProjectDiagram /> Projects
        </a>
        <a href="#contact" className="text-[22px] flex flex-col items-center text-sm hover:text-[#6598D2] transition">
          <FaEnvelope /> Contact
        </a>

    
      </div>
    </>
  );
};

export default Navbar;
