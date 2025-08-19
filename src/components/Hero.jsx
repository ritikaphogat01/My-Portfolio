
import React from "react";
import photo from "../assets/photo.jpg";

const Hero = () => {
  return (
    <section id="about" className="w-full py-16 bg-[#D5E3F3]">
      <div className="pt-[55px] max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12">

        {/* Left - Profile Image */}
        <div className="flex-1 flex justify-center">
          <div className="relative group">
            <img
              src={photo}
              alt="Profile"
              className="w-54 h-64 lg:w-80 lg:h-80 object-cover rounded-full shadow-lg transform transition-transform duration-500 group-hover:scale-105"
            />
            {/* Decorative background glow */}
            <div className="absolute -z-10 -top-4 -left-4 w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-tr from-[#6598D2] to-[#2F65A3] opacity-30 blur-2xl"></div>
          </div>
        </div>

        {/* Right - Text Content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Heading */}
      

          {/* Intro Line */}
          <p className="text-[22px] mt-6 text-lg text-[#183453] leading-relaxed animate-fadeIn">
            <span className="font-semibold text-[#2F65A3] text-[25px]">
              I’m Ritika Phogat,
            </span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2F65A3] to-[#6598D2] font-bold animate-pulse text-[26px]">
              Full-Stack Developer
            </span>
            <br />
            I create websites that are beautiful on the front and powerful at the back.
          </p>

          {/* Resume Button */}
          <div className="mt-8 flex justify-center lg:justify-start gap-4">
            <a
              href="/ritika_resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-[#2F65A3] to-[#6598D2] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300"
            >
              My Resume
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;


