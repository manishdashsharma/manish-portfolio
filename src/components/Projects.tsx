import { Link } from 'react-router-dom';
import { featuredProjects, projects } from '../data/projects';
import ProjectRow from './ProjectRow';

const Projects = () => (
  <section id="work" className="pt-4 pb-14 lg:pb-[72px] scroll-mt-6 page-gutter">
    <h2 className="section-title">Things I've built</h2>
    <p className="mt-3 max-w-[34em] text-base font-medium">
      My own products, and open-source tools you can install and run yourself.
    </p>
    <div className="mt-7 grid md:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-2 -mx-3">
      {featuredProjects.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
    <Link to="/work" className="btn bg-ink text-white mt-6">
      See all {projects.length} projects
    </Link>
  </section>
);

export default Projects;
