import './styles/App.css';

import Header from './components/Header';
import Footer from './components/Footer';
import Certifications from './sections/Certifications';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import FeaturedProject from './sections/FeaturedProject';
import Skills from './sections/Skills';

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Hero />
        <Projects />
        <FeaturedProject />
        <Skills />
        <Certifications />
      </main>

      <Footer />
    </div>
  );
}

export default App;
