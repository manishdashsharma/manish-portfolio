export type ProjectGroup = 'product' | 'client' | 'open-source';

export interface Project {
  id: string;
  name: string;
  group: ProjectGroup;
  color: string;
  lead: string;
  details: string;
  stack: string[];
  link: string;
  feedback?: string;
  isFeatured: boolean;
}

export const projects: Project[] = [
  {
    id: 'colabrix',
    name: 'Colabrix',
    group: 'product',
    color: '#BFD4FF',
    lead: 'A sprint tracker for teams that actually ship. Building in public.',
    details:
      'Sprints, stories, tasks and an activity trail on every change, with an AI copilot that predicts bottlenecks and keeps everyone in sync.',
    stack: ['Node.js', 'Next.js', 'GenAI', 'Socket.io', 'Postgres'],
    link: 'https://www.colabrix.in/',
    isFeatured: true,
  },
  {
    id: 'doodlix',
    name: 'Doodlix',
    group: 'product',
    color: '#FFE45C',
    lead: 'A free, hand-drawn whiteboard with an AI assistant. Live now.',
    details:
      'Lixi, its AI assistant, turns plain words into editable diagrams, running on your own API key from any OpenAI-compatible provider.',
    stack: ['Node.js', 'Express', 'MongoDB', 'Next.js', 'GenAI'],
    link: 'https://doodlix.io',
    isFeatured: true,
  },
  {
    id: 'arxio',
    name: 'Arxio',
    group: 'open-source',
    color: '#BFD4FF',
    lead: 'Upload a research paper. Get slides, a script, a cheat sheet and Q&A prep.',
    details:
      'Upload any PDF and Arxio builds a complete workspace — paper overview, concept explainer, methodology breakdown, results analysis, critical analysis, 15-slide presentation, presentation script, Q&A preparation, and a one-page cheat sheet. You should never need to open the original paper again. Research any topic by typing it — Arxio searches the web and academic databases, reads everything it finds, and generates professional documents with real citations in any format: PowerPoint, Word, PDF, Excel, or academic research report.',
    stack: ['Next.js', 'React', 'Python', 'FastAPI', 'GenAI', 'PDF Processing', 'Web Search'],
    link: 'https://github.com/manishdashsharma/Arxio.in',
    isFeatured: true,
  },
  {
    id: 'talkdoc',
    name: 'TalkDoc',
    group: 'open-source',
    color: '#8FDBFF',
    lead: 'Turns your docs into audio that sounds like a teammate explaining them.',
    details:
      'Documentation doesn\'t have to be a chore. TalkDoc transforms your markdown files into professional audio explanations that sound like a knowledgeable colleague walking you through concepts—not a robot reading text. With 6 different AI voices, intelligent markdown parsing that handles code blocks and tables gracefully, and Docker-powered audio processing, TalkDoc makes technical documentation accessible for commutes, workouts, or anyone who learns better by listening.',
    stack: ['Python', 'OpenAI TTS', 'Docker', 'FFmpeg', 'Shell'],
    link: 'https://github.com/manishdashsharma/TalkDoc',
    isFeatured: true,
  },
  {
    id: 'errorlens',
    name: 'ErrorLens',
    group: 'open-source',
    color: '#7DEB9B',
    lead: 'An error tracker that explains why it broke.',
    details:
      'ErrorLens is a self-hosted, AI-native error tracking platform built as an open-source alternative to Sentry and GlitchTip. It captures errors, stack traces, and surrounding source code from Node.js and Express applications, groups repeated errors automatically, and correlates new errors with recent Git commits to identify likely causes. An LLM then explains the root cause in plain English and suggests a fix. ErrorLens can deliver alerts through Slack, Microsoft Teams, Discord, or custom webhooks, while keeping error data entirely on your own infrastructure.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'Inngest', 'GenAI', 'GitHub', 'Groq'],
    link: 'https://github.com/manishdashsharma/ErrorLens',
    isFeatured: true,
  },
  {
    id: 'brixwall',
    name: 'Brixwall',
    group: 'open-source',
    color: '#8FDBFF',
    lead: 'Your running containers, built into a living brick wall.',
    details:
      'Brixwall turns the containers on your machine into a live, side-scrolling game world. Each container is a brick that shows its health, updates as it starts, stops or recovers, and opens to show details and recent logs. It runs only on your own computer, sends nothing anywhere, and never changes your containers.',
    stack: ['React', 'Express', 'Docker', 'Tailwind CSS', 'Zustand'],
    link: 'https://github.com/manishdashsharma/brixwall',
    isFeatured: true,
  },
  {
    id: 'tradescribe',
    name: 'Tradescribe.in',
    group: 'client',
    color: '#FFC58A',
    lead: 'A trading journal for Indian markets, with AI insights on your habits.',
    details:
      'Tradescribe is a trade analytics and journaling platform. Traders sync trades from Indian brokers such as Zerodha, Upstox and Angel One, tag them with notes and emotions, and review equity curves, drawdowns and setup-level performance. AI insights point out losing patterns, and a risk tracker keeps position size and daily loss limits in check.',
    stack: ['Node.js', 'React', 'MongoDB', 'TypeScript', 'Docker', 'WebSockets'],
    link: 'https://tradescribe.in',
    feedback:
      'The platform has significantly improved our data analysis process, saving us hours of manual work each week.',
    isFeatured: false,
  },
  {
    id: 'imgo',
    name: 'Imgo',
    group: 'open-source',
    color: '#A9F0DF',
    lead: 'A self-hosted alternative to ImageKit and Cloudinary.',
    details:
      'Imgo is an open-source alternative to ImageKit and Cloudinary — a self-hosted image processing service you deploy once and own forever. Upload images, serve them with on-the-fly URL transformations, protect them with API keys and signed URLs, and pay $0 per month. No vendor lock-in, no usage limits, no surprise bills. Full control over your image infrastructure.',
    stack: ['Node.js', 'Express', 'Sharp', 'Docker', 'MinIO', 'Redis'],
    link: 'https://github.com/manishdashsharma/Imgo',
    isFeatured: false,
  },
  {
    id: 'zeocloud',
    name: 'Zeocloud',
    group: 'open-source',
    color: '#BFD4FF',
    lead: 'Ask your codebase anything, locally and privately.',
    details:
      'Zeocloud indexes your entire codebase locally, stores vectors in a self-hosted Qdrant instance, and runs language models on your own hardware via Ollama — no API keys, no subscriptions, no cloud calls. It detects your hardware (RAM, GPU, Apple Silicon) and recommends the right model for your machine, remembers conversation context for follow-up questions, understands 40+ languages, respects .gitignore, and blocks indexing of sensitive directories. Ask in English or Hindi and get answers in the same language. Published on PyPI as `zeocloud`, installable via pipx, pip, or uv.',
    stack: ['Python', 'Ollama', 'Qdrant', 'Typer', 'Rich', 'uv', 'Docker'],
    link: 'https://github.com/manishdashsharma/Zeocloud',
    isFeatured: false,
  },
  {
    id: 'rabt',
    name: 'Rabt-Naturals',
    group: 'client',
    color: '#FFE45C',
    lead: 'A skincare store built around traditional Indian grains.',
    details:
      'Rabt Naturals is a direct-to-consumer skincare brand using ingredients like masoor dal, moong dal, chana and oats. The store covers the product catalogue, search, offers and checkout, plus an AI skin analysis that looks at skin type and concerns and suggests a matching routine.',
    stack: ['Node.js', 'Next.js', 'Docker', 'MongoDB'],
    link: 'https://rabtnaturals.com/',
    isFeatured: false,
  },
  {
    id: 'nessa',
    name: 'Nessa',
    group: 'client',
    color: '#FFC58A',
    lead: 'The web platform for a lighting maker selling in 20+ countries.',
    details:
      'Nessa designs and manufactures solar, AC, hybrid and smart lighting for roads, industry and public spaces. The platform presents the full product range by category and by industry, with product search and enquiries for made-to-order lighting.',
    stack: ['Node.js', 'React', 'MongoDB', 'Docker'],
    link: 'https://www.nessa.in/',
    isFeatured: false,
  },
  {
    id: 'flux',
    name: 'FLUX.2 klein on CPU',
    group: 'open-source',
    color: '#8FDBFF',
    lead: 'A 4B image model that runs on an ordinary laptop.',
    details:
      'The FLUX.2 klein 4B model, quantized to GGUF in a Kaggle notebook and published on Hugging Face so anyone can run it locally. A single script downloads the model, verifies every file and generates the image. On a 16 GB Apple Silicon Mac using Metal, a 512x512 image takes about 61 seconds at 5 GB of peak memory. CPU-only machines are slower.',
    stack: ['Python', 'GGUF', 'Hugging Face', 'Kaggle', 'Shell'],
    link: 'https://github.com/manishdashsharma/flux2-klein-cpu',
    isFeatured: false,
  },
  {
    id: 'sahara',
    name: 'Sahara',
    group: 'open-source',
    color: '#7DEB9B',
    lead: 'A safety-first AI framework for mental health support.',
    details:
      'Sahara is not just another AI chatbot. It\'s a harness-engineered system where every AI response passes through a rigorous safety layer before reaching the user — crisis detection, medical claim stripping, tone enforcement, and structured output validation — all enforced in code, not in prompts. Built for developers, researchers, and organizations who want to deploy AI in sensitive mental health contexts responsibly.',
    stack: ['Python', 'FastAPI', 'GenAI', 'uv'],
    link: 'https://github.com/manishdashsharma/Sahara',
    isFeatured: false,
  },
  {
    id: 'vivaran',
    name: 'Vivaran',
    group: 'open-source',
    color: '#A9F0DF',
    lead: 'Six AI specialists explain your lab report in plain language.',
    details:
      'Upload any lab report — blood test, thyroid, kidney, liver, lipid panel, urine, or more. Vivaran sends it to 6 AI specialists who each analyze a different dimension of your health. In 60 seconds, you get a clear, plain-language explanation with no medical jargon. No login. No subscription. One-time payment per report. Your medical report, finally explained.',
    stack: ['React', 'Python', 'FastAPI', 'GenAI', 'Multi-Agent'],
    link: 'https://github.com/manishdashsharma/Vivaran',
    isFeatured: false,
  },
  {
    id: 'sehatsaathi',
    name: 'SehatSaathi',
    group: 'open-source',
    color: '#FFE45C',
    lead: 'A voice companion that explains medical reports in five languages.',
    details:
      'Many people leave a hospital with a report they cannot read. SehatSaathi reads a photo of the report, explains it in Hindi, Marathi, Bengali, Tamil or English, and answers questions through a voice agent. It never names a medicine or confirms a diagnosis, and it alerts a doctor or emergency contact if the conversation suggests danger.',
    stack: ['Python', 'FastAPI', 'LiveKit', 'GenAI', 'MongoDB'],
    link: 'https://github.com/manishdashsharma/SehatSaathi',
    isFeatured: false,
  },
  {
    id: 'consensusai',
    name: 'ConsensusAI',
    group: 'open-source',
    color: '#FFC58A',
    lead: 'Several AI models debate, then agree on one answer.',
    details:
      'What happens when the world\'s most powerful AI models work together instead of competing? ConsensusAI orchestrates a three-stage collaborative process: multiple leading LLMs (GPT-4, Claude, Gemini, Grok) independently respond to your query, then anonymously peer-review each other\'s answers, and finally synthesize a unified consensus response. The result? Answers that are more nuanced, well-reasoned, and reliable than any single model could provide. Full transparency lets you see how each model contributed to the final answer.',
    stack: ['FastAPI', 'React', 'Vite', 'OpenAI', 'Claude', 'Gemini', 'Grok'],
    link: 'https://github.com/manishdashsharma/ConsensusAI',
    isFeatured: false,
  },
  {
    id: 'curiobot',
    name: 'CurioBot',
    group: 'open-source',
    color: '#8FDBFF',
    lead: 'An AI learning buddy for curious kids.',
    details:
      'The internet wasn\'t built to answer a kid\'s questions. CurioBot fixes that. Kids aged 8-14 can chat with an AI that talks like a friendly older friend — using stories, analogies, and fun facts instead of jargon. Powered by GPT-4o Mini and Gemini 2.5 Flash with a factory pattern for easy provider swapping, built-in session limits to keep conversations intentional, and a playful React frontend with Framer Motion animations.',
    stack: ['FastAPI', 'React', 'PostgreSQL', 'OpenAI', 'Google Gemini', 'Tailwind CSS'],
    link: 'https://github.com/manishdashsharma/CurioBot',
    isFeatured: false,
  },
  {
    id: 'chhutti',
    name: 'Chhutti',
    group: 'open-source',
    color: '#7DEB9B',
    lead: 'A Chrome timer that tells you when it\'s time to go home.',
    details:
      'Pick your shift, hit start, and Chhutti counts down in the toolbar. Onee\'s mood changes through the day, and a chime, a notification and a small celebration tell you when you\'re done. There is no tracking and there are no network calls, so everything stays in your browser.',
    stack: ['JavaScript', 'Chrome Extension'],
    link: 'https://github.com/manishdashsharma/chhutti',
    isFeatured: false,
  },
  {
    id: 'verbiq',
    name: 'VerbIQ',
    group: 'open-source',
    color: '#BFD4FF',
    lead: 'Turns meeting recordings into decisions and action items.',
    details:
      'What if every meeting came with a personal assistant who captured every decision, tracked every commitment, and summarized the key insights? VerbIQ does exactly that. Upload your recording, and GPT-4 instantly extracts action items, sentiment, key decisions, and next steps. No more scrambling through hour-long transcripts or forgetting who committed to what. Just crystal-clear meeting intelligence that turns talk into action.',
    stack: ['Next.js', 'OpenAI GPT-4', 'Whisper AI'],
    link: 'https://github.com/manishdashsharma/verbiq',
    isFeatured: false,
  },
  {
    id: 'nexapay',
    name: 'NexaPay',
    group: 'open-source',
    color: '#A9F0DF',
    lead: 'All your bank accounts and transfers in one dashboard.',
    details:
      'NexaPay connects bank accounts through Plaid and brings them into a single view, with total balance, spending by category and a filterable transaction history. Transfers between users go through Dwolla. Sign-in is handled on the server with Appwrite, and errors are tracked with Sentry.',
    stack: ['Next.js', 'TypeScript', 'Plaid', 'Dwolla', 'Appwrite', 'Tailwind CSS'],
    link: 'https://github.com/manishdashsharma/nexa-pay',
    isFeatured: false,
  },
  {
    id: 'woodlog',
    name: 'WoodLog',
    group: 'open-source',
    color: '#FFC58A',
    lead: 'Counts wood logs from a photo with a custom YOLOv8 model.',
    details:
      'WoodLog is the backend for a log-counting tool made for post officers. It runs a custom-trained YOLOv8 model on uploaded images and exposes the counts through a Django REST API, with user accounts, token-based login and Firebase for storage. It ships with Docker and Nginx.',
    stack: ['Python', 'Django', 'YOLOv8', 'OpenCV', 'Firebase', 'Docker'],
    link: 'https://github.com/manishdashsharma/woodlog',
    isFeatured: false,
  },
  {
    id: 'whisper',
    name: 'Whisper AI',
    group: 'open-source',
    color: '#FFE45C',
    lead: 'A self-hosted speech-to-text API.',
    details:
      'A small REST API around OpenAI\'s open-source Whisper model, packaged with Docker. It accepts common audio formats, detects the language automatically, and returns segments, timestamps and confidence scores. Audio stays on your infrastructure and there is no per-minute bill.',
    stack: ['Python', 'Flask', 'Docker', 'OpenAI Whisper'],
    link: 'https://github.com/manishdashsharma/whisper-open-ai',
    isFeatured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.isFeatured);
