import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import FeaturedProject from "./sections/FeaturedProject";
import Experience from "./sections/Experience";
import Contact from "./sections/TempContact";

function App() {
  return (
    <div className="overflow-x-hidden bg-[#030712] text-white">
      <Navbar />

      <main>
        <Hero />

        <About />

        <Skills />

        <FeaturedProject />

        <Experience />

        <Contact />
      </main>
    </div>
  );
}

export default App;