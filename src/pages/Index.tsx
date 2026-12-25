import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import ClaudeSkills from '../components/ClaudeSkills';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Index = () => (
  <div className="overflow-x-clip">
    <Helmet>
      <title>Manish Dash Sharma - Senior Software Engineer | GenAI & Full-Stack Developer</title>
    </Helmet>
    <main>
      <Hero />
      <Projects />
      <ClaudeSkills />
      <About />
      <Contact />
    </main>
    <Footer isAttached />
  </div>
);

export default Index;
