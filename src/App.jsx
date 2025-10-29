import Navbar from './Component/Navbar';
import Hero from './Component/Hero';
import About from './Component/About';
import Projects from './Component/Projects';
import Contacts from './Component/Contacts'; 

function App() {
  return (
    <div>
      <Navbar />

      {/* Home Section */}
      <div id="Home">
        <Hero />
      </div>

      {/* About Section */}
      <div id="About">
        <About />
      </div>

      {/* Projects Section */}
      <div id="Projects">
        <Projects />
      </div>

      {/* Contact Section */}
      <div id="Contact">
        <Contacts />
      </div>
    </div>
  );
}

export default App;
