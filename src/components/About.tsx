import MixiStage from './MixiStage';

const tools = [
  'Gen AI',
  'Node.js',
  'Python/Django',
  'FastAPI',
  'React',
  'Next.js',
  'Docker',
  'Kubernetes',
  'Kafka',
  'WebSockets',
  'MongoDB',
  'Postgres',
  'Prisma ORM',
  'TypeScript',
  'JavaScript',
  'AWS',
  'Firebase',
  'Redis',
  'Git/GitHub',
];

const toolColors = ['#BFD4FF', '#FFE45C', '#7DEB9B', '#FFC58A', '#8FDBFF', '#A9F0DF'];
const toolTilts = [-2, 1.5, 0, 2, -1];

const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Rightsteps, UK (remote)',
    period: 'July 2025 to present',
    description:
      'Building scalable web applications, designing RESTful APIs that drive real-time interactions between users and our platform, and integrating AI-powered features into the product using GenAI models.',
  },
  {
    role: 'Technical Project Manager',
    company: 'DoWell UX Living Lab',
    period: 'Jan 2024 to July 2025',
    description:
      'Overseeing product and technology development, managing cross-functional teams, and driving strategic innovation.',
  },
  {
    role: 'Senior Software Manager',
    company: 'DoWell Research Singapore',
    period: 'May 2022 to Jan 2024',
    description:
      'Led technical projects, coordinated with international teams, and implemented best engineering practices.',
  },
  {
    role: 'Software Engineer',
    company: 'DoWell Research Singapore',
    period: 'Jan 2021 to May 2022',
    description:
      'Developed and maintained software applications, collaborated on architecture decisions, and implemented CI/CD pipelines.',
  },
];

const About = () => (
  <section id="about" className="section-gap page-gutter">
    <div className="about-panel">
      <MixiStage label="Mixi, waving and following your cursor" className="about-mixi" />
      <div className="pb-7 md:py-10 md:pr-10">
        <h2 className="text-[28px] lg:text-[44px] !leading-[1.05]">
          Clean code, thoughtful architecture, continuous learning.
        </h2>
        <p className="mt-3 max-w-[34em] text-base lg:text-lg leading-snug font-semibold">
          Earned by shipping real systems and fixing real edge cases, not patching around them.
        </p>
      </div>
    </div>

    <div className="mt-10 lg:mt-12 grid lg:grid-cols-2 gap-10 lg:gap-16">
      <div>
        <h3 className="text-[28px] mb-4">Where I've been</h3>
        <ol className="space-y-5">
          {experiences.map((experience) => (
            <li key={experience.period}>
              <h4 className="font-sans text-lg font-extrabold leading-tight">{experience.role}</h4>
              <p className="mt-0.5 mb-1.5 text-[15px] font-bold text-cobalt">
                {experience.company}, {experience.period}
              </p>
              <p className="max-w-[40em] text-[15px]">{experience.description}</p>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="text-[28px] mb-4">What's in my toolbox</h3>
        <ul className="flex flex-wrap gap-2">
          {tools.map((tool, index) => (
            <li
              key={tool}
              className="tool-chip"
              style={{
                backgroundColor: toolColors[(index * 5 + Math.floor(index / 4)) % toolColors.length],
                rotate: `${toolTilts[index % toolTilts.length]}deg`,
              }}
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
