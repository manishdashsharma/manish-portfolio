import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import ClaudeSkills from '../components/ClaudeSkills';
import ProjectRow from '../components/ProjectRow';
import { projects } from '../data/projects';

const title = 'Work | Manish Dash Sharma';
const description =
  'Products, Claude Code skills, client work and open-source projects by Manish Dash Sharma.';
const url = 'https://manishdashsharma.com/work';
const image = 'https://manishdashsharma.com/share-mixi.jpg';

const groups = [
  { id: 'product', title: 'My own products' },
  { id: 'client', title: 'Client work' },
  { id: 'open-source', title: 'Open source' },
];

const Work = () => (
  <MainLayout
    title="Everything I've built"
    intro={
      <p className="mt-4 max-w-[34em] text-base font-semibold">
        My own products, client work, open-source projects and skills for Claude Code, all in one
        place.
      </p>
    }
  >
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

    <div className="page-gutter pt-2 pb-14 lg:pb-[72px] space-y-10">
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`}>
          <h2 id={`group-${group.id}`} className="text-3xl">
            {group.title}
          </h2>
          <div className="mt-4 grid md:grid-cols-2 xl:grid-cols-3 items-start gap-x-5 gap-y-2 -mx-3">
            {projects
              .filter((project) => project.group === group.id)
              .map((project) => (
                <ProjectRow key={project.id} project={project} hasDetails />
              ))}
          </div>
        </section>
      ))}
    </div>
    <ClaudeSkills />
    <div className="h-10 lg:h-14" />
  </MainLayout>
);

export default Work;
