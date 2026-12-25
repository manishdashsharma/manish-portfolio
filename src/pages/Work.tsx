import React from 'react';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import FeaturedProduct from '../components/FeaturedProduct';
import ClaudeSkills from '../components/ClaudeSkills';
import Projects from '../components/Projects';

const title = 'Work | Manish Dash Sharma';
const description =
  'Products, Claude Code skills, client work and open-source projects by Manish Dash Sharma.';
const url = 'https://manishdashsharma.com/work';
const image = 'https://manishdashsharma.com/manish.jpeg';

const Work: React.FC = () => {
  return (
    <MainLayout>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Helmet>

      <div className="grid-texture pt-28">
        <div className="container mx-auto container-padding max-w-6xl py-16">
          <p className="text-xs font-mono font-bold text-coral tracking-widest uppercase mb-3">
            /01 — Work
          </p>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight mb-6">
            Everything I've Built
          </h1>
          <p className="max-w-2xl text-ink/70 leading-relaxed text-lg">
            My own products, skills for Claude Code, client work and open-source projects, all in
            one place.
          </p>
        </div>
      </div>

      <FeaturedProduct />
      <ClaudeSkills />
      <Projects showAll />
    </MainLayout>
  );
};

export default Work;
