import robot from "../assets/robot.jpg";
import { FaVuejs, FaReact, FaLaravel } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

function Skills() {
  const skills = [
    {
      name: "Vue js",
      icon: <FaVuejs size={50} className="text-green-400" />,
      bg: "bg-[#1b1b2b]",
    },
    {
      name: "React js",
      icon: <FaReact size={50} className="text-blue-400" />,
      bg: "bg-[#1b1b2b]",
    },
    {
      name: "Tailwindcss",
      icon: <SiTailwindcss size={50} className="text-cyan-400" />,
      bg: "bg-[#1b1b2b]",
    },
    {
      name: "Laravel",
      icon: <FaLaravel size={50} className="text-red-500" />,
      bg: "bg-purple-700",
    },
  ];

  return (
    <section
      id="skills"
      className="text-center py-16 px-8 md:px-20 relative"
    >
      {/* Robots on sides */}
      <img
        src={robot}
        alt="robot"
        className="absolute left-4 top-10 w-16 md:w-20 animate-bounce"
      />
      <img
        src={robot}
        alt="robot"
        className="absolute right-4 top-10 w-16 md:w-20 animate-bounce delay-200"
      />

      {/* Title */}
      <h2 className="text-4xl font-bold mb-3">
        My <span className="text-purple-400">Expertise</span> and{" "}
        <span className="text-purple-400">Skills</span>
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-10">
        
      </p>

      {/* Skill cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 cursor-pointer">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`${skill.bg} p-8 rounded-xl flex flex-col items-center justify-center shadow-lg hover:scale-105 transition`}
          >
            {skill.icon}
            <h3 className="mt-4 text-xl font-semibold">{skill.name}</h3>
            <p className="text-gray-400 text-sm mt-2">
              
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
