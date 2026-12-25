
import React from 'react';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import Hero from '../components/Hero';
import FeaturedProduct from '../components/FeaturedProduct';
import ClaudeSkills from '../components/ClaudeSkills';
import Projects from '../components/Projects';
import About from '../components/About';
import Contact from '../components/Contact';

const Index: React.FC = () => {
  return (
    <MainLayout>
      <Helmet>
        <title>Manish Dash Sharma - Senior Software Engineer | GenAI & Full-Stack Developer</title>
      </Helmet>
      <Hero />
      <FeaturedProduct />
      <ClaudeSkills />
      <Projects />
      <About />
      <Contact />
    </MainLayout>
  );
};

export default Index;
