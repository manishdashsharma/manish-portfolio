export interface Landmark {
  id: string;
  name: string;
  color: string;
  lead: string;
  link: string;
  action: string;
}

export const landmarks: Landmark[] = [
  {
    id: 'software-engineer',
    name: 'Software Engineer',
    color: '#FFC58A',
    lead: 'Building production software since 2021: backends, APIs, web apps and the servers under them.',
    link: '/#about',
    action: "See where I've been",
  },
  {
    id: 'ai-engineer',
    name: 'AI Engineer',
    color: '#FFE45C',
    lead: 'I put GenAI to work inside real products: agents, copilots and document AI.',
    link: '/work',
    action: 'See what I built',
  },
  {
    id: 'colabrix',
    name: 'Colabrix',
    color: '#BFD4FF',
    lead: 'My product. A sprint tracker for teams that actually ship. Building in public.',
    link: 'https://www.colabrix.in/',
    action: 'Visit Colabrix',
  },
  {
    id: 'doodlix',
    name: 'Doodlix',
    color: '#FFE45C',
    lead: 'My product. A free, hand-drawn whiteboard with an AI assistant. Live now.',
    link: 'https://doodlix.io',
    action: 'Visit Doodlix',
  },
  {
    id: 'docker',
    name: 'Docker',
    color: '#8FDBFF',
    lead: 'I package it once and run it anywhere. I even built a wall that shows containers live.',
    link: 'https://github.com/manishdashsharma/brixwall',
    action: 'See Brixwall',
  },
  {
    id: 'github',
    name: 'GitHub',
    color: '#A9F0DF',
    lead: 'My open-source projects and Claude skills live here. Take what you need.',
    link: 'https://github.com/manishdashsharma',
    action: 'Open GitHub',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    color: '#BFD4FF',
    lead: 'Open to work. This is the quickest way to reach me about a role.',
    link: 'https://www.linkedin.com/in/manish-dash-sharma-0082b8185/',
    action: 'Connect with me',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    color: '#8FDBFF',
    lead: "Come say hi. I'm @manishdsharma08.",
    link: 'https://x.com/manishdsharma08',
    action: 'Follow me',
  },
  {
    id: 'shipyard',
    name: 'Shipyard',
    color: '#FFC58A',
    lead: 'One prompt, the whole product. My Claude Code plugin that builds everything as one monorepo.',
    link: '/#skills',
    action: 'See Claude skills',
  },
];
