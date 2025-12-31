const projects = [
  {
    title: "TVS Accelerator",
    type: "Progressive Web App",
    description:
      "A PWA to manage customer enquiries across all digital lead platforms. Enables dealer partners to track enquiries efficiently from any device, anytime.",
    tech: ["MEAN", "Ionic"],
    points: [
      "Manage customer enquiries with digital lead integration",
      "Accessible from any location on any device",
      "User-friendly interface with minimal training required",
    ],
    github: "",
    live: "",
  },
  {
    title: "Sudinam",
    type: "Mobile App",
    description:
      "App to track daily spiritual routines like mantras, yoga, and readings.",
    tech: ["React Native", "Expo Router", "SQLite"],
    points: [
      "Mantra Japa tracker with daily count recording",
      "Home screen & authentication flow",
      "Plans for analytics & streak-based motivation",
    ],
    github: "",
    live: "",
  },
  {
    title: "Personal Finance Advisor (AI Integrated)",
    type: "Web App",
    description:
      "AI-powered tool for personal finance management and investment suggestions.",
    tech: ["React", "FastAPI", "AI APIs"],
    points: [
      "AI-driven insights for budgeting & investments",
      "Dynamic dashboards for financial overview",
      "Personalized advice based on user behavior",
    ],
    github: "",
    live: "",
  },
  {
    title: "Prosperity Travel Planner",
    type: "Web App",
    description:
      "Full-stack platform for building personalized travel itineraries with location-based activity suggestions.",
    tech: ["FastAPI", "React (Vite)", "TailwindCSS", "MongoDB"],
    points: [
      "User authentication & trip management dashboard",
      "Integrated location & itinerary builder",
      "Role-based access planned for future versions",
    ],
    github: "https://github.com/Mahabal1995",
    live: "",
  },
  {
    title: "CRM Project (Company Internal)",
    type: "Web App",
    description:
      "Internal CRM for managing leads, meetings, and customer interactions within the company.",
    tech: ["Angular", "Firebase", "TypeScript"],
    points: [
      "Role-based dashboards for different teams",
      "Meeting & lead management",
      "Unit-tested key modules and workflows",
    ],
    github: "",
    live: "",
  },
  {
    title: "Personal Portfolio",
    type: "Web App",
    description:
      "Showcase of personal projects, skills, and contact information in a modern, responsive portfolio.",
    tech: ["React", "TailwindCSS", "Vite"],
    points: [
      "Dark mode support and responsive design",
      "Floating resume download CTA",
      "Project showcase with GitHub integration",
    ],
    github: "https://github.com/Mahabal1995/mahabal-portfolio",
    live: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl p-6 bg-gradient-to-tr from-indigo-800 via-purple-800 to-pink-800 shadow-2xl hover:scale-[1.03] transition-transform duration-300"
            >
              <div className="absolute inset-0 bg-black opacity-30 blur-xl transition-opacity group-hover:opacity-20 rounded-3xl"></div>

              <h3 className="text-2xl font-semibold mb-2 relative z-10">
                {project.title}
              </h3>
              <p className="text-gray-300 italic mb-2 relative z-10">{project.type}</p>
              <p className="text-gray-200 mb-4 relative z-10">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-white/10 border border-white/30 px-3 py-1 text-sm rounded-full hover:bg-white/20 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="list-disc ml-5 text-gray-300 space-y-1 mb-4 relative z-10">
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="flex gap-4 relative z-10">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    className="text-green-400 hover:text-green-300 underline"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}






// import ProjectCard from "../components/ProjectCard";

// const Projects = () => {
//   return (
//     <section id="projects" className="py-20 bg-gray-900 text-white">
//       <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 px-5 md:px-20">
//         <ProjectCard
//           title="TVS Accelerator"
//           description="Progressive Web App to manage customer enquiries across digital lead platforms. Helps dealer partners transition to a robust, device-agnostic solution with a user-friendly interface."
//           tech="MEAN • Ionic"
//           status="Company Project"
//         />

//         <ProjectCard
//           title="Sudinam"
//           description="Mobile app to track daily spiritual routines like mantras, yoga, and readings. Features mantra count tracking and user-friendly dashboards."
//           tech="React Native • Expo Router • SQLite"
//           status="Personal Project"
//         />

//         <ProjectCard
//           title="Personal Finance Advisor (AI Integrated)"
//           description="AI-powered web app to manage personal finances and investment suggestions. Provides AI-driven insights and personalized advice."
//           tech="React • FastAPI • AI APIs"
//           status="Personal Project"
//         />

//         <ProjectCard
//           title="Prosperity Travel Planner"
//           description="Full-stack web app to build personalized travel itineraries with location-based activity suggestions. Includes user authentication and trip management."
//           tech="FastAPI • React (Vite) • TailwindCSS • MongoDB"
//           status="Personal Project"
//           github="https://github.com/Mahabal1995"
//         />

//         <ProjectCard
//           title="CRM Project (Internal)"
//           description="Internal CRM to manage leads, meetings, and customer interactions with role-based dashboards and unit-tested modules."
//           tech="Angular • Firebase • TypeScript"
//           status="Company Project"
//         />

//         <ProjectCard
//           title="Personal Portfolio"
//           description="Modern, responsive portfolio showcasing personal projects, skills, and contact information. Includes floating resume download CTA."
//           tech="React • TailwindCSS • Vite"
//           status="Personal Project"
//           github="https://github.com/Mahabal1995/mahabal-portfolio"
//         />

//         {/* Company Projects */}
//         <ProjectCard
//           title="CLF Meeting Management System"
//           description="Enterprise meeting workflow management app used by TVS Motor, including role-based access and Jasmine unit tests."
//           tech="Angular • Firebase • Jasmine • Git"
//           status="Confidential"
//           privateProject
//         />

//         <ProjectCard
//           title="Admin User Management"
//           description="User management module with CRUD operations, permissions, and modals."
//           tech="Ionic • Angular"
//           status="Confidential"
//           privateProject
//         />

//         <ProjectCard
//           title="Vehicle Finance Modal Feature"
//           description="Finance calculator modal with category-based UI logic for dealer types."
//           tech="Ionic • Angular"
//           status="Feature Module"
//           privateProject
//         />

//         {/* Personal Projects */}
//         <ProjectCard
//           title="Prosperity Travel Planner"
//           description="Full-stack travel planning app with itinerary builder and JWT auth."
//           tech="React • FastAPI • MongoDB"
//           status="In Development"
//           github="https://github.com/Mahabal1995/prosperity-travel-planner"
//         />

//         <ProjectCard
//           title="Sudinam Spiritual Routine Tracker"
//           description="Mobile app for tracking spiritual routines including yoga and mantra japa."
//           tech="React Native • Firebase • Expo Router"
//           status="Prototype"
//           github="https://github.com/Mahabal1995/sudinam-app"
//         />

//         <ProjectCard
//           title="Personal Portfolio"
//           description="You're on it right now! A React + Tailwind portfolio built from scratch."
//           tech="React • Vite • Tailwind • Framer Motion"
//           status="Live Soon"
//           github="https://github.com/Mahabal1995/mahabal-portfolio"
//         />
//       </div>
//     </section>
//   );
// };

// export default Projects;
