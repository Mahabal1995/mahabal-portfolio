// src/About.jsx
import {
  FaUserGraduate,
  FaLaptopCode,
  FaGlobeAsia,
  FaBuilding,
} from "react-icons/fa";
// import profilePic from "./assets/profile.jpg";
import ProfilePic from "../assets/profile-pic/maha.jpg";

export default function AboutME() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-16 bg-gray-800 text-white"
    >
      {/* <section className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6 md:px-20 relative"> */}

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Profile Image */}
        <img
          src={ProfilePic}
          alt="Mahabal Profile"
          className="rounded-2xl shadow-lg w-80 object-cover justify-self-center border-4 border-blue-500"
        />

        {/* Right: About Text */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-gray-100">About Me</h2>

          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I'm <strong className="text-blue-600 text-lg">Mahabal</strong>, a
            passionate <b>Full-Stack Web Developer</b> from India 🇮🇳. I love
            building scalable, user-friendly applications using{" "}
            <b>React, Angular, Node.js, JAVA Spring Boot and MongoDB</b>.
          </p>

          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-gray-500  text-lg">
              <FaUserGraduate className="text-blue-500" /> Bachelor of Computer
              Applications(B.C.A.) Graduate
            </li>
            <li className="flex items-center gap-3 text-gray-500  text-lg">
              <FaLaptopCode className="text-blue-500" /> Full-Stack Developer
              (React/Angular + Node)
            </li>
            <li className="flex items-center gap-3 text-gray-500  text-lg">
              <FaBuilding className="text-blue-500" /> 4+ years in building
              production apps
            </li>
            <li className="flex items-center gap-3 text-gray-500  text-lg">
              <FaGlobeAsia className="text-blue-500" /> Looking for{" "}
              <b>Remote & Freelancing Opportunities</b>
            </li>
          </ul>

          <a
            href="#projects"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-md transition-all"
          >
            View My Work
          </a>
        </div>
      </div>
    </section>
  );
}

// import ProfilePic from "../assets/profile-pic/mahabal-pic.jpg";

// export default function AboutMe() {
//   return (
//     <section
//       id="about"
//       className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-16 bg-gray-800 text-white"
//     >
//       {/* Left: Image */}
//       <div className="md:w-1/3 mb-8 md:mb-0">
//         <img
//           src={ProfilePic}
//           alt="Mahabal"
//           className="rounded-full border-4 border-blue-600 shadow-lg"
//         />
//       </div>

//       {/* Right: Text */}
//       <div className="md:w-2/3 md:pl-12">
//         <h2 className="text-4xl font-bold mb-4">About Me</h2>
//         <p className="text-gray-300 mb-4">
//           I’m Mahabal, a passionate Full-Stack Developer with experience in building modern web applications using React, Tailwind CSS, and Node.js. I love creating intuitive, user-friendly interfaces and scalable backend systems.
//         </p>
//         <p className="text-gray-300">
//           My focus is on writing clean, maintainable code and constantly learning new technologies to enhance my skills.
//         </p>
//       </div>
//     </section>
//   );
// }
