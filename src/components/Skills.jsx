import { FaHtml5, FaCss3, FaNodeJs, FaReact, FaDocker } from "react-icons/fa";
import { SiMongodb, SiTypescript, SiFastapi, SiTailwindcss, SiFirebase, SiAngular } from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={40} className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3 size={40} className="text-blue-500" /> },
    { name: "TypeScript", icon: <SiTypescript size={40} className="text-blue-600" /> },
    { name: "React", icon: <FaReact size={40} className="text-blue-400" /> },
    { name: "Angular", icon: <SiAngular size={40} className="text-red-600" /> },
    { name: "Tailwind", icon: <SiTailwindcss size={40} className="text-cyan-400" /> },
    { name: "Node.js", icon: <FaNodeJs size={40} className="text-green-500" /> },
    { name: "FastAPI", icon: <SiFastapi size={40} className="text-green-400" /> },
    { name: "MongoDB", icon: <SiMongodb size={40} className="text-green-700" /> },
    { name: "Firebase", icon: <SiFirebase size={40} className="text-yellow-400" /> },
    { name: "Docker", icon: <FaDocker size={40} className="text-blue-500" /> },
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-10 text-blue-400">Skills & Technologies</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-10">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-4 bg-gray-800 rounded-xl shadow-md hover:scale-105 hover:shadow-blue-500/50 transition duration-300"
          >
            {skill.icon}
            <p className="mt-3 text-gray-300 font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
