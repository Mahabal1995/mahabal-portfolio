import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import FloatingButton from "./components/FloatingButton";

export default function App() {
  return (
    <div className="bg-gray-900">
      <Navbar />
      <Hero />
      <AboutMe />
      <Skills />
      <Projects/>
      {/* <Resume/> */}
      <Contact/>
      {/* <Blog/> */}
      <Footer/>
      <FloatingButton/>
    </div>
  );
}
