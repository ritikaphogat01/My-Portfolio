import React from "react";
import Holla from "../assets/Holla.png";
import Country  from "../assets/country.png";
import Online from "../assets/online.png";
import Tic from "../assets/tic.png";
import Food from "../assets/food.png";
import number from "../assets/number.png"




const projects = [
  {
    id: 1,
    title: "Holaa OTT",
    img: Holla,
    link: "https://ritikaphogat01.github.io/HolaaOTT/",
  },
  {
    id: 2,
    title: "Country Finder",
    img:Country ,
    link: "https://ritikaphogat01.github.io/Country/",
  },
  {
    id: 3,
    title: "Online Course",
    img: Online,
    link: "https://ritikaphogat01.github.io/OnlineCourse/",
  },
  {
    id: 4,
    title: "Guess The Number",
    img: number,
    link: "https://ritikaphogat01.github.io/Guess-The-Number-Game-/",
  },
  {
    id: 5,
    title: "Tic Tac Toe",
    img: Tic,
    link: "https://ritikaphogat01.github.io/Tic-Tac-Toe-Game/",
  },
  {
    id: 6,
    title: "Food App",
    img: Food,
    link: "https://food-ordering-app-sandy-xi.vercel.app/",
  //  link:" https://ai-voicee.onrender.com",
  },
];

const Projects = () => {
  return (
    <section className="py-16 bg-[#D5E3F3] text-white" id="projects">
      <div className="text-center mb-12">
        {/* <h2 className="text-3xl font-bold">My Projects</h2> */}
        <p className="text-[#183453] mt-2 font-semibold text-[22px]">Some of my recent work</p>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-[0_0_25px_#183453]  transition transform hover:scale-105"
          >
            {/* Image */}
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            {/* Text */}
            <div className="p-4">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="text-gray-400 text-sm">Click to view project</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
