import { CSSProperties, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { Island } from '../island/createIsland';
import { getLocalHour, getSky, SkyState, TimeMode } from '../island/sky';
import { landmarks } from '../data/island';
import Navbar from './Navbar';

const greeting = "Hi, I'm Mixi, Manish's sidekick. Click around!";
const sleepyLine = 'Zzz... five more minutes.';
const pokeLines = [
  'Hey! Watch the shades.',
  'Click anything here. It is all about Manish.',
  "I don't write bugs. I ship surprise features.",
  "Drag the island. I don't get dizzy.",
  'Brixi and Lixi? We are family.',
  'Okay, okay. Hire Manish already.',
];
const Hero = () => {
  const skyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const islandRef = useRef<Island | null>(null);
  const talkUntilRef = useRef(0);
  const pokeCountRef = useRef(0);
  const isAsleepRef = useRef(false);

  const [initialSky] = useState(() => getSky(getLocalHour()));
  const [line, setLine] = useState(initialSky.isAsleep ? sleepyLine : greeting);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const handleSky = (sky: SkyState, mode: TimeMode) => {
      const { top, bottom, text, isAsleep } = sky;
      skyRef.current?.style.setProperty('--sky-top', top);
      skyRef.current?.style.setProperty('--sky-bottom', bottom);
      skyRef.current?.style.setProperty('--sky-text', text);
      isAsleepRef.current = isAsleep;
      setIsPlaying(mode === 'playing');
    };

    const handlePoke = () => {
      const nextLine = pokeLines[pokeCountRef.current % pokeLines.length];
      pokeCountRef.current += 1;
      talkUntilRef.current = performance.now() + 4500;
      setLine(isAsleepRef.current ? sleepyLine : nextLine);
    };

    const handlePick = (id: string) => {
      talkUntilRef.current = 0;
      setPickedId(id);
    };

    const start = async () => {
      try {
        const { createIsland } = await import('../island/createIsland');
        if (isCancelled || !stageRef.current) return;
        const stage = stageRef.current;
        islandRef.current = createIsland({
          stage,
          onSky: handleSky,
          onPoke: handlePoke,
          onPick: handlePick,
          onTrack: (mixi, label) => {
            const bubble = bubbleRef.current;
            const tag = labelRef.current;
            if (!bubble || !tag) return;
            const left = Math.min(mixi.x + 34, stage.clientWidth - bubble.offsetWidth - 12);
            const top = mixi.y - bubble.offsetHeight;
            bubble.style.transform = `translate(${left}px, ${top}px)`;
            bubble.style.opacity = performance.now() < talkUntilRef.current ? '1' : '0';
            tag.style.opacity = label ? '1' : '0';
            if (!label) return;
            tag.textContent = label.name;
            const tagLeft = label.x - tag.offsetWidth / 2;
            tag.style.transform = `translate(${tagLeft}px, ${label.y - 44}px)`;
          },
        });
        talkUntilRef.current = performance.now() + 8000;
      } catch {
        if (!isCancelled) setHasFailed(true);
      }
    };

    start();
    return () => {
      isCancelled = true;
      islandRef.current?.destroy();
      islandRef.current = null;
    };
  }, []);

  useEffect(() => {
    cardRef.current?.scrollIntoView({ block: 'nearest' });
  }, [pickedId]);

  const closeCard = () => {
    setPickedId(null);
    islandRef.current?.clearPick();
  };

  const togglePlaying = () => {
    if (isPlaying) islandRef.current?.goLive();
    else islandRef.current?.playDay();
  };

  const card = landmarks.find((landmark) => landmark.id === pickedId);
  const skyStyle = {
    '--sky-top': initialSky.top,
    '--sky-bottom': initialSky.bottom,
    '--sky-text': initialSky.text,
  } as CSSProperties;
  const isExternal = card?.link.startsWith('http');

  return (
    <section
      id="home"
      ref={skyRef}
      className="hero-sky sky-fade page-gutter pb-5"
      style={skyStyle}
    >
      <Navbar />
      <div className="hero-grid">
        <div className="relative z-[2] pointer-events-none flex flex-col justify-center gap-5 pt-2 pb-5">
          <h1 className="hero-name">
            Manish Dash Sharma
          </h1>
          <div className="max-w-[29em] space-y-2 text-base lg:text-lg leading-snug">
            <p className="text-lg sm:text-xl xl:text-2xl !leading-[1.2] font-extrabold">
              Senior software engineer, open to work.
            </p>
            <p className="font-medium">
              Architecting AI-powered systems that scale. From GenAI integrations to full-stack
              solutions — turning complex problems into elegant code.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pointer-events-auto">
            <a href="#contact" className="btn hero-button bg-cobalt text-white">
              <img src="/island/rocket.webp" alt="" width="52" height="52" />
              Start a project
            </a>
            <a href="#work" className="btn hero-button bg-white text-ink">
              <img src="/island/briefcase.webp" alt="" width="52" height="52" />
              View the work
            </a>
          </div>
        </div>

        <div
          ref={stageRef}
          role="group"
          aria-label="A floating 3D island. Mixi, a blue character in a hoodie, sunglasses and orange headphones, stands among toy landmarks about Manish: Software Engineer, AI Engineer, Docker, Colabrix, Doodlix, GitHub, LinkedIn and X."
          className="hero-stage"
        >
          <div ref={bubbleRef} className="absolute left-0 top-0 pointer-events-none opacity-0 transition-opacity duration-300">
            <p role="status" className="w-max max-w-[220px] bg-white text-ink text-[15px] rounded-[22px] rounded-bl-md px-4 py-2.5 font-bold leading-tight">
              {line}
            </p>
          </div>
          <div
            ref={labelRef}
            aria-hidden="true"
            className="absolute left-0 top-0 pointer-events-none opacity-0 whitespace-nowrap rounded-full bg-ink text-white font-display text-base px-3.5 pt-1 pb-1.5"
          />
          {hasFailed && (
            <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 text-center">
              <img src="/island/mixi.webp" alt="Mixi waving" width="280" height="280" />
              <p className="max-w-[20em] font-bold">
                The 3D island needs WebGL. Turn on hardware acceleration, or scroll on for the
                projects.
              </p>
            </div>
          )}
          {!hasFailed && (
            <button
              type="button"
              onClick={togglePlaying}
              aria-label={isPlaying ? 'Stop the day' : 'Play the day'}
              title={isPlaying ? 'Stop' : 'Play the day'}
              className="play-button"
            >
              <img
                src={isPlaying ? '/island/stop.webp' : '/island/play.webp'}
                alt=""
                width="60"
                height="60"
              />
            </button>
          )}
        </div>
      </div>
      <div className="island-dock">
        {card && (
          <div
            key={card.id}
            ref={cardRef}
            role="status"
            className="island-card text-ink"
            style={{ backgroundColor: card.color }}
          >
            <div className="flex-1 min-w-0">
              <h2 className="text-xl">{card.name}</h2>
              <p className="mt-1 text-[15px] font-semibold leading-snug">{card.lead}</p>
            </div>
            {isExternal ? (
              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white text-ink"
              >
                {card.action}
              </a>
            ) : (
              <Link to={card.link} className="btn bg-white text-ink">
                {card.action}
              </Link>
            )}
            <button
              type="button"
              onClick={closeCard}
              aria-label="Close"
              className="island-card-close"
            >
              <X size={18} strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
