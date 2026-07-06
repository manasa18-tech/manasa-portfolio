import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Education from "./components/Education/Education";
import Leadership from "./components/Leadership/Leadership";
import Certifications from "./components/Certifications/Certifications";
import SoftSkills from "./components/SoftSkills/SoftSkills";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import SplashScreen from "./components/SplashScreen";
import { useState, useEffect } from "react";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Leadership />
      <Certifications />
      <SoftSkills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;