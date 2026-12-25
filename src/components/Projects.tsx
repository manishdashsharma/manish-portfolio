import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import ProjectCard from "./ProjectCard";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectData {
  title: string;
  description: string;
  techStack: string[];
  liveLink?: string;
  clientMessage?: string;
  longDescription?: string;
}

interface ProjectsProps {
  showAll?: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ showAll = false }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0,
  });

  const projectsData: ProjectData[] = [
    {
      title: "ErrorLens",
      description:
        "An AI-native, self-hosted error tracker that goes beyond telling you what broke — it explains why it broke. Capture errors, trace them to the code and recent commits, get AI-powered root cause analysis, and receive actionable fixes without sending your data to a third-party service.",
      techStack: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "Inngest",
        "GenAI",
        "GitHub",
        "Groq",
      ],
      liveLink: "https://github.com/manishdashsharma/ErrorLens",
      longDescription:
        "ErrorLens is a self-hosted, AI-native error tracking platform built as an open-source alternative to Sentry and GlitchTip. It captures errors, stack traces, and surrounding source code from Node.js and Express applications, groups repeated errors automatically, and correlates new errors with recent Git commits to identify likely causes. An LLM then explains the root cause in plain English and suggests a fix. ErrorLens can deliver alerts through Slack, Microsoft Teams, Discord, or custom webhooks, while keeping error data entirely on your own infrastructure.",
    },
    {
      title: "Tradescribe.in",
      description:
        "A trading journal for Indian markets. Log trades, see where your P&L really comes from, and get AI insights on the habits that cost you money.",
      techStack: [
        "Node.js",
        "React",
        "MongoDB",
        "TypeScript",
        "Docker",
        "WebSockets",
      ],
      liveLink: "https://tradescribe.in",
      clientMessage:
        "The platform has significantly improved our data analysis process, saving us hours of manual work each week.",
      longDescription:
        "Tradescribe is a trade analytics and journaling platform. Traders sync trades from Indian brokers such as Zerodha, Upstox and Angel One, tag them with notes and emotions, and review equity curves, drawdowns and setup-level performance. AI insights point out losing patterns, and a risk tracker keeps position size and daily loss limits in check.",
    },
    {
      title: "Imgo",
      description:
        "An open-source alternative to ImageKit and Cloudinary. Self-host once, own forever — upload images, serve on-the-fly URL transformations, protect with API keys and signed URLs. $0/month.",
      techStack: ["Node.js", "Express", "Sharp", "Docker", "MinIO", "Redis"],
      liveLink: "https://github.com/manishdashsharma/Imgo",
      longDescription:
        "Imgo is an open-source alternative to ImageKit and Cloudinary — a self-hosted image processing service you deploy once and own forever. Upload images, serve them with on-the-fly URL transformations, protect them with API keys and signed URLs, and pay $0 per month. No vendor lock-in, no usage limits, no surprise bills. Full control over your image infrastructure.",
    },
    {
      title: "Zeocloud",
      description:
        "Ask your codebase anything — locally, privately, powerfully. An open-source CLI that lets you have natural conversations with any codebase in English or Hindi, without sending a single byte to the cloud.",
      techStack: [
        "Python",
        "Ollama",
        "Qdrant",
        "Typer",
        "Rich",
        "uv",
        "Docker",
      ],
      liveLink: "https://github.com/manishdashsharma/Zeocloud",
      longDescription:
        "Zeocloud indexes your entire codebase locally, stores vectors in a self-hosted Qdrant instance, and runs language models on your own hardware via Ollama — no API keys, no subscriptions, no cloud calls. It detects your hardware (RAM, GPU, Apple Silicon) and recommends the right model for your machine, remembers conversation context for follow-up questions, understands 40+ languages, respects .gitignore, and blocks indexing of sensitive directories. Ask in English or Hindi and get answers in the same language. Published on PyPI as `zeocloud`, installable via pipx, pip, or uv.",
    },
    {
      title: "Rabt-Naturals",
      description:
        "A skincare store built around traditional Indian grains, with online shopping and a free AI skin analysis that recommends the right products.",
      techStack: ["Node.js", "Next.js", "Docker", "MongoDB"],
      liveLink: "https://rabtnaturals.com/",
      longDescription:
        "Rabt Naturals is a direct-to-consumer skincare brand using ingredients like masoor dal, moong dal, chana and oats. The store covers the product catalogue, search, offers and checkout, plus an AI skin analysis that looks at skin type and concerns and suggests a matching routine.",
    },
    {
      title: "Brixwall",
      description:
        "Your running containers, built into a living pixel-art brick wall. Crates parachute in when a container starts, and bricks turn red when one is struggling.",
      techStack: ["React", "Express", "Docker", "Tailwind CSS", "Zustand"],
      liveLink: "https://github.com/manishdashsharma/brixwall",
      longDescription:
        "Brixwall turns the containers on your machine into a live, side-scrolling game world. Each container is a brick that shows its health, updates as it starts, stops or recovers, and opens to show details and recent logs. It runs only on your own computer, sends nothing anywhere, and never changes your containers.",
    },
    {
      title: "Nessa",
      description:
        "The web platform for an Indian lighting manufacturer, covering solar, AC, hybrid and smart LED lighting used in 20+ countries.",
      techStack: ["Node.js", "React", "MongoDB", "Docker"],
      liveLink: "https://www.nessa.in/",
      longDescription:
        "Nessa designs and manufactures solar, AC, hybrid and smart lighting for roads, industry and public spaces. The platform presents the full product range by category and by industry, with product search and enquiries for made-to-order lighting.",
    },
    {
      title: "FLUX.2 klein on CPU",
      description:
        "Run a 4B image generation model on an ordinary laptop. Quantized to about 5 GB, with no dedicated GPU needed and one command to start.",
      techStack: ["Python", "GGUF", "Hugging Face", "Kaggle", "Shell"],
      liveLink: "https://github.com/manishdashsharma/flux2-klein-cpu",
      longDescription:
        "The FLUX.2 klein 4B model, quantized to GGUF in a Kaggle notebook and published on Hugging Face so anyone can run it locally. A single script downloads the model, verifies every file and generates the image. On a 16 GB Apple Silicon Mac using Metal, a 512x512 image takes about 61 seconds at 5 GB of peak memory. CPU-only machines are slower.",
    },
    {
      title: "Sahara",
      description:
        "A safety-first, open-source AI framework for mental health support. Every response passes through crisis detection, medical claim stripping, tone enforcement, and structured output validation — enforced in code, not prompts.",
      techStack: ["Python", "FastAPI", "GenAI", "uv"],
      liveLink: "https://github.com/manishdashsharma/Sahara",
      longDescription:
        "Sahara is not just another AI chatbot. It's a harness-engineered system where every AI response passes through a rigorous safety layer before reaching the user — crisis detection, medical claim stripping, tone enforcement, and structured output validation — all enforced in code, not in prompts. Built for developers, researchers, and organizations who want to deploy AI in sensitive mental health contexts responsibly.",
    },
    {
      title: "Arxio",
      description:
        "Your personal AI research brain. Upload a PDF or type a topic and get presentations, documents, Q&A prep, and cheat sheets — in minutes.",
      techStack: [
        "Next.js",
        "React",
        "Python",
        "FastAPI",
        "GenAI",
        "PDF Processing",
        "Web Search",
      ],
      liveLink: "https://github.com/manishdashsharma/Arxio.in",
      longDescription:
        "Upload any PDF and Arxio builds a complete workspace — paper overview, concept explainer, methodology breakdown, results analysis, critical analysis, 15-slide presentation, presentation script, Q&A preparation, and a one-page cheat sheet. You should never need to open the original paper again. Research any topic by typing it — Arxio searches the web and academic databases, reads everything it finds, and generates professional documents with real citations in any format: PowerPoint, Word, PDF, Excel, or academic research report.",
    },
    {
      title: "Vivaran",
      description:
        "Upload any lab report and 6 AI specialists each analyze a different dimension of your health. In 60 seconds, get a clear plain-language explanation — no doctor's degree required.",
      techStack: ["React", "Python", "FastAPI", "GenAI", "Multi-Agent"],
      liveLink: "https://github.com/manishdashsharma/Vivaran",
      longDescription:
        "Upload any lab report — blood test, thyroid, kidney, liver, lipid panel, urine, or more. Vivaran sends it to 6 AI specialists who each analyze a different dimension of your health. In 60 seconds, you get a clear, plain-language explanation with no medical jargon. No login. No subscription. One-time payment per report. Your medical report, finally explained.",
    },
    {
      title: "SehatSaathi",
      description:
        "A health companion for rural India. Take a photo of a medical report and a voice agent explains it in simple words, in five languages.",
      techStack: ["Python", "FastAPI", "LiveKit", "GenAI", "MongoDB"],
      liveLink: "https://github.com/manishdashsharma/SehatSaathi",
      longDescription:
        "Many people leave a hospital with a report they cannot read. SehatSaathi reads a photo of the report, explains it in Hindi, Marathi, Bengali, Tamil or English, and answers questions through a voice agent. It never names a medicine or confirms a diagnosis, and it alerts a doctor or emergency contact if the conversation suggests danger.",
    },
    {
      title: "ConsensusAI",
      description:
        "When one AI isn't enough. Orchestrate GPT-4, Claude, Gemini, and Grok to debate, evaluate, and synthesize the most well-reasoned answers through collective intelligence.",
      techStack: [
        "FastAPI",
        "React",
        "Vite",
        "OpenAI",
        "Claude",
        "Gemini",
        "Grok",
      ],
      liveLink: "https://github.com/manishdashsharma/ConsensusAI",
      longDescription:
        "What happens when the world's most powerful AI models work together instead of competing? ConsensusAI orchestrates a three-stage collaborative process: multiple leading LLMs (GPT-4, Claude, Gemini, Grok) independently respond to your query, then anonymously peer-review each other's answers, and finally synthesize a unified consensus response. The result? Answers that are more nuanced, well-reasoned, and reliable than any single model could provide. Full transparency lets you see how each model contributed to the final answer.",
    },
    {
      title: "CurioBot",
      description:
        "A friendly AI learning companion for curious kids. Ask anything about space, dinosaurs, science, or the world — and get answers that actually make sense to an 11-year-old.",
      techStack: [
        "FastAPI",
        "React",
        "PostgreSQL",
        "OpenAI",
        "Google Gemini",
        "Tailwind CSS",
      ],
      liveLink: "https://github.com/manishdashsharma/CurioBot",
      longDescription:
        "The internet wasn't built to answer a kid's questions. CurioBot fixes that. Kids aged 8-14 can chat with an AI that talks like a friendly older friend — using stories, analogies, and fun facts instead of jargon. Powered by GPT-4o Mini and Gemini 2.5 Flash with a factory pattern for easy provider swapping, built-in session limits to keep conversations intentional, and a playful React frontend with Framer Motion animations.",
    },
    {
      title: "Chhutti",
      description:
        "A cute office-hours timer for Chrome. Start it when you reach office, and Onee tells you when it's time to go home.",
      techStack: ["JavaScript", "Chrome Extension"],
      liveLink: "https://github.com/manishdashsharma/chhutti",
      longDescription:
        "Pick your shift, hit start, and Chhutti counts down in the toolbar. Onee's mood changes through the day, and a chime, a notification and a small celebration tell you when you're done. There is no tracking and there are no network calls, so everything stays in your browser.",
    },
    {
      title: "VerbIQ",
      description:
        "Never take meeting notes again. AI extracts decisions, action items, and insights from your calls—automatically.",
      techStack: ["Next.js", "OpenAI GPT-4", "Whisper AI"],
      liveLink: "https://github.com/manishdashsharma/verbiq",
      longDescription:
        "What if every meeting came with a personal assistant who captured every decision, tracked every commitment, and summarized the key insights? VerbIQ does exactly that. Upload your recording, and GPT-4 instantly extracts action items, sentiment, key decisions, and next steps. No more scrambling through hour-long transcripts or forgetting who committed to what. Just crystal-clear meeting intelligence that turns talk into action.",
    },
    {
      title: "NexaPay",
      description:
        "A banking dashboard that links multiple bank accounts, shows balances and transactions in one place, and transfers money between users.",
      techStack: ["Next.js", "TypeScript", "Plaid", "Dwolla", "Appwrite", "Tailwind CSS"],
      liveLink: "https://github.com/manishdashsharma/nexa-pay",
      longDescription:
        "NexaPay connects bank accounts through Plaid and brings them into a single view, with total balance, spending by category and a filterable transaction history. Transfers between users go through Dwolla. Sign-in is handled on the server with Appwrite, and errors are tracked with Sentry.",
    },
    {
      title: "WoodLog",
      description:
        "Counts wood logs from a photo using a custom-trained YOLOv8 model, so officers don't have to count them by hand.",
      techStack: ["Python", "Django", "YOLOv8", "OpenCV", "Firebase", "Docker"],
      liveLink: "https://github.com/manishdashsharma/woodlog",
      longDescription:
        "WoodLog is the backend for a log-counting tool made for post officers. It runs a custom-trained YOLOv8 model on uploaded images and exposes the counts through a Django REST API, with user accounts, token-based login and Firebase for storage. It ships with Docker and Nginx.",
    },
    {
      title: "Whisper AI",
      description:
        "A self-hosted speech-to-text API. Send an audio file and get the transcript back, with timestamps, on your own server.",
      techStack: ["Python", "Flask", "Docker", "OpenAI Whisper"],
      liveLink: "https://github.com/manishdashsharma/whisper-open-ai",
      longDescription:
        "A small REST API around OpenAI's open-source Whisper model, packaged with Docker. It accepts common audio formats, detects the language automatically, and returns segments, timestamps and confidence scores. Audio stays on your infrastructure and there is no per-minute bill.",
    },
    {
      title: "TalkDoc",
      description:
        "Turn boring documentation into engaging audio explanations. AI-powered voice synthesis that makes your markdown sound human.",
      techStack: ["Python", "OpenAI TTS", "Docker", "FFmpeg", "Shell"],
      liveLink: "https://github.com/manishdashsharma/TalkDoc",
      longDescription:
        "Documentation doesn't have to be a chore. TalkDoc transforms your markdown files into professional audio explanations that sound like a knowledgeable colleague walking you through concepts—not a robot reading text. With 6 different AI voices, intelligent markdown parsing that handles code blocks and tables gracefully, and Docker-powered audio processing, TalkDoc makes technical documentation accessible for commutes, workouts, or anyone who learns better by listening.",
    },
  ];

  const visibleProjects = showAll ? projectsData : projectsData.slice(0, 9);

  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-padding border-t-2 border-ink"
    >
      <div className="container mx-auto container-padding max-w-6xl">
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-mono font-bold text-coral tracking-widest uppercase mb-3">
              /04 — Case Studies
            </p>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight">
              {showAll ? "All Projects" : "Selected Work"}
            </h2>
          </div>
          <p className="max-w-md text-ink/70 leading-relaxed">
            Client products running in production, and open-source tools
            you can install and run yourself.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {visibleProjects.map((project, index) => (
            <div
              key={project.title}
              className={cn(
                "opacity-0 transform translate-y-4 transition-all duration-500",
                inView && "opacity-100 translate-y-0",
              )}
              style={{ transitionDelay: `${index * 0.05}s` }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                index={index}
                liveLink={project.liveLink}
                clientMessage={project.clientMessage}
                longDescription={project.longDescription}
              />
            </div>
          ))}
        </div>

        {!showAll && (
          <div className="mt-16 text-center">
            <Link to="/work" className="brutal-btn">
              View All Work
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
