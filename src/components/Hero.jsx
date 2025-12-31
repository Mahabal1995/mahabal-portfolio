import { Typewriter } from "react-simple-typewriter";
// import profilePic from "./assets/profile.jpg";
import ProfilePic from "../assets/profile-pic/mahabal-pic.jpg";

import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6 md:px-20 relative">

      {/* Profile Picture */}
      <img
        src={ProfilePic}
        alt="Mahabal"
        className="w-80 h-80 rounded-full border-4 border-blue-500 mb-6 object-cover"
      />

      {/* Name */}
      <h1 className="text-5xl font-bold mb-4 text-center">Hi, I’m Mahabal</h1>

      {/* Typewriter Animation */}
      <h2 className="text-xl text-gray-300 mb-6 text-center">
        <Typewriter
          words={[
            "Full-Stack Developer 💻",
            "React & Node.js Enthusiast ⚡",
            "Building Modern Web Apps 🌐",
          ]}
          loop={0}  // 0 = infinite loop
          cursor
          cursorStyle="_"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
      </h2>

      {/* Social Icons */}
      <div className="flex gap-6 mb-12">
        <a href="https://linkedin.com/in/yourprofile" target="_blank" className="hover:text-blue-500 transition">
          <FaLinkedin size={30} />
        </a>
        <a href="https://github.com/yourprofile" target="_blank" className="hover:text-gray-400 transition">
          <FaGithub size={30} />
        </a>
        <a href="https://twitter.com/yourprofile" target="_blank" className="hover:text-blue-400 transition">
          <FaTwitter size={30} />
        </a>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 animate-bounce">
        <span className="text-gray-400">▼ Scroll Down</span>
      </div>
    </section>
  );
}
