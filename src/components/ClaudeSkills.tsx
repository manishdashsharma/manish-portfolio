const linkProps = { target: '_blank', rel: 'noopener noreferrer' };

const ClaudeSkills = () => (
  <section id="skills" className="mx-2 sm:mx-4 bg-sky panel px-5 sm:px-7 pt-9 lg:pt-12 pb-5 sm:pb-7">
    <div className="grid md:grid-cols-[3fr_2fr] gap-5 items-center">
      <div className="lg:px-3">
        <h2 className="section-title">Claude skills</h2>
        <p className="mt-3 mb-6 max-w-[34em] text-base font-medium">
          Plugins I built for Claude Code, so it builds products the way I do. Free and open on
          GitHub.
        </p>
        <h3 className="text-3xl">Shipyard</h3>
        <p className="mt-2 mb-1.5 text-lg font-bold">One prompt. The whole product.</p>
        <p className="mb-2.5 max-w-[38em] text-[15px]">
          Plans a product with you, then builds the server, web app, mobile app, marketing site, docs
          and deployment as one monorepo. It carries the two plugins below on board, and installs
          both for you.
        </p>
        <p className="mb-4 text-[15px] font-bold">Express 5, React 19, Expo, Next.js 16, Docker</p>
        <a
          href="https://github.com/manishdashsharma/shipyard"
          {...linkProps}
          className="btn bg-ink text-white"
        >
          View Shipyard on GitHub
        </a>
      </div>
      <img
        src="/island/shipyard.webp"
        alt="A red toy cargo ship carrying containers on a cloud"
        width="1000"
        height="820"
        loading="lazy"
        className="w-full max-w-[340px] h-auto mx-auto animate-sail"
      />
    </div>

    <div className="mt-7 grid md:grid-cols-2 gap-4">
      <article className="skill-card bg-cobalt text-white">
        <h3 className="text-2xl">Express Backend</h3>
        <p className="text-base font-bold leading-snug">
          15 skills. Node.js backends, built the same way every time.
        </p>
        <p className="text-[15px] font-medium">
          Teaches Claude Code my backend conventions: modules, auth with rotating refresh tokens,
          validation, caching, API docs and Docker, on MongoDB or PostgreSQL.
        </p>
        <p className="mb-1.5 text-[15px] font-bold">Express 5, MongoDB, PostgreSQL, Redis, Zod</p>
        <div className="mt-auto flex flex-wrap gap-2.5">
          <a
            href="https://claude.ai/plugins/id/ce723bdb-04ae-4a1c-be4a-5ef5da7a9841%40anthropic-plugin-directory"
            {...linkProps}
            className="btn bg-butter text-ink"
          >
            Claude Directory
          </a>
          <a
            href="https://github.com/manishdashsharma/express-backend-skills"
            {...linkProps}
            aria-label="View Express Backend on GitHub"
            className="btn bg-white text-ink"
          >
            View on GitHub
          </a>
        </div>
      </article>

      <article className="skill-card bg-leaf">
        <h3 className="text-2xl">Atelier</h3>
        <p className="text-base font-bold leading-snug">
          53 skills. Websites that look made by hand, not made by AI.
        </p>
        <p className="text-[15px] font-medium">
          A curated set of design, motion, 3D and mobile skills from authors like Anthropic, GSAP and
          Emil Kowalski, tied together by a workflow I wrote that decides which one runs and when.
        </p>
        <p className="mb-1.5 text-[15px] font-bold">Tailwind, GSAP, Three.js, shadcn/ui, Expo</p>
        <a
          href="https://github.com/manishdashsharma/atelier"
          {...linkProps}
          aria-label="View Atelier on GitHub"
          className="btn bg-white text-ink mt-auto"
        >
          View on GitHub
        </a>
      </article>
    </div>
  </section>
);

export default ClaudeSkills;
