
import React, { useState } from "react";
import { motion } from "framer-motion";
import team from "../assets/team.jpg";
import certifi from "../assets/certif.jpg"


const skillsData = {
  frontend: [
    { name: "HTML", percentage: 80 },
    { name: "CSS", percentage: 79 },
    { name: "JavaScript", percentage: 74 },
    { name: "React JS", percentage: 70 },
    { name: "Tailwind CSS", percentage: 85 },
  ],
  backend: [
    { name: "Node JS", percentage: 60 },
    { name: "Express JS", percentage: 70 },
    { name: "MongoDB", percentage: 74 },
  ],
};

const SkillCard = ({ title, skills }) => {
  const [selectedSkill, setSelectedSkill] = useState(skills[0]);

  return (
    <div className="bg-white shadow-lg rounded-2xl p-5 flex flex-col items-center w-full sm:w-[300px]">
      <h2 className="text-xl font-bold mb-4 text-[#183453]">{title}</h2>
      <div className="flex flex-wrap gap-2 justify-center mb-5">
        {skills.map((skill) => (
          <button
            key={skill.name}
            className={`px-3 py-1 rounded-full text-sm transition-all duration-300 border 
              ${
                selectedSkill.name === skill.name
                  ? "bg-[#183453]  text-white "
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            onClick={() => setSelectedSkill(skill)}
          >
            {skill.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24">
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <path
              className="text-gray-200"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-[#183453] "
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={`${selectedSkill.percentage}, 100`}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
        </div>
        <h3 className="mt-2 text-lg font-semibold text-[#183453]">
          {selectedSkill.name}
        </h3>
      </div>
    </div>
  );
};

const StackedImages = () => {
  const [images, setImages] = useState([
  team,
    certifi,
   
  ]);

  const handleHover = () => {
    // Front image ko last me bhej do
    setImages((prev) => [...prev.slice(1), prev[0]]);
  };

  return (
    <div
      className="relative w-[280px] h-[340px] cursor-pointer"
      onMouseEnter={handleHover}
    >
      {images.map((src, index) => (
        <motion.img
          key={src}
          src={src}
          alt={`stacked-${index}`}
          className="absolute w-56 h-72 object-cover rounded-xl shadow-lg"
          style={{
            zIndex: images.length - index,
          }}
          initial={false}
          animate={{
            x: index * 30, // Horizontal offset (more visible)
            y: index * 22, // Vertical offset (more visible)
            scale: index === 0 ? 1 : 0.96, // Slight shrink for back images
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="w-full py-16 bg-[#D5E3F3] ">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-12"
      >
        {/* Left - Stacked Images */}
        <div className="flex-1 flex justify-center">
          <StackedImages />
        </div>

        {/* Right - About Text + Skills */}
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-bold text-[#183453] mb-6 relative inline-block"
          >
            About Me
            <span className="absolute left-0 -bottom-1 w-full h-1 bg-gradient-to-r from-[#2F65A3] to-[#6598D2] rounded-full"></span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-700 leading-relaxed mb-8 text-[22px]"
          >
            As a Full-Stack Developer, I specialize in building dynamic,
            responsive, and user-centric web applications. My core tech stack
            includes React.js for frontend, Node.js & Express.js for backend
            services, and MongoDB for database management. I’m passionate about
            writing clean, maintainable code and following best practices to
            deliver efficient, scalable, and high-performing web solutions.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <SkillCard title="Frontend" skills={skillsData.frontend} />
            <SkillCard title="Backend" skills={skillsData.backend} />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
