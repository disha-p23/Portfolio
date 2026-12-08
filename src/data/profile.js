// ─────────────────────────────────────────────────────────────
// ALL the text on your site lives here.
// Components (in src/components) only decide HOW things look.
// This file decides WHAT they say. To update your portfolio,
// you'll mostly just edit this file.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Disha Parekh',
  firstName: 'Disha',
  role: 'AI Engineer',
  location: 'Hyderabad, India',

  // The hero headline is "I build AI that ___", and the blank
  // cycles through these phrases.
  rotatingWords: [
    'makes games',
    'edits reels',
    'reads contracts',
    'writes reports',
    'spots wounds',
  ],

  intro:
    'Final-year CSE (AI-ML) student who likes shipping more than slideware. ' +
    'Lately: agent pipelines that turn a one-line idea into a playable game, ' +
    'agents that cut gameplay into Instagram reels, and RAG systems that can ' +
    'cite the exact clause they got an answer from.',

  links: {
    email: 'dparekh@gitam.in',
    github: 'https://github.com/disha-p23',
    // Full URLs must start with https:// or the browser treats them as a page on this site
    linkedin: 'https://www.linkedin.com/in/disha-parekh-23p',
  },

  // Little sticker labels that float around the hero
  stickers: ['LLM agents', 'RAG', 'PyTorch', 'TypeScript'],
}

// Sections linked from the navbar. `id` must match the id="" of a
// <section> on the page, so clicking scrolls to it.
export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

// The scrolling ribbon under the hero
export const marquee = [
  'Agentic pipelines',
  'RAG with citations',
  'LLM critics',
  'Multimodal LLMs',
  'LangGraph',
  'AWS Bedrock',
  'Azure OpenAI',
  'PyTorch',
  'Explainable vision',
  'Transformers from scratch',
]

// ── WORK ─────────────────────────────────────────────────────
// `color` picks the card's accent. It can be any token from index.css.
// A job can hold several `products`; each gets its own block in the card.
export const experience = [
  {
    company: 'Sindric Labs',
    role: 'Junior AI Engineer',
    dates: 'Aug – Dec 2026',
    color: 'pink',
    products: [
      {
        name: 'GameAlpha · AI game generator',
        summary:
          'Type a sentence, get a game you can play in the browser. I worked on the ' +
          'agent pipeline behind that: checking the prompt, planning the game, finding ' +
          'art, writing the code, building it, fixing it when the build broke, and ' +
          'publishing it.',
        stats: [
          { value: '$0.85–1.15', label: 'cost per game' },
          { value: '6–9 min', label: 'prompt to playable' },
          { value: '~1,300', label: 'licence-checked art assets' },
        ],
        highlights: [
          'Split huge LLM outputs into reusable level pieces and added automatic build-repair loops, which brought cost and time per game down to the numbers above.',
          'Wrote a level solver that plays every generated level and fails the build if one can’t be finished, so unbeatable games never reach players.',
          'Set up art search over Titan embeddings, with Stability AI on Bedrock filling in only the objects the library was missing, cached so nothing is drawn twice.',
          'Swapped five fixed genres for reusable game kits (puzzle, card, word, quiz, arcade) and built a platformer engine.',
        ],
        stack: ['NestJS', 'PostgreSQL', 'Redis / BullMQ', 'AWS Bedrock', 'S3', 'CodeBuild', 'Phaser 3', 'TypeScript'],
      },
      {
        name: 'GameAlpha · AI marketing content agent',
        summary:
          'Gameplay recordings go in; Instagram reels and carousels come out. ' +
          'Agents plan, write, cut and voice each post, and a person approves ' +
          'every one before it goes live.',
        stats: [
          { value: '8', label: 'metrics the LLM critic scores' },
          { value: '4', label: 'Creator agent roles' },
          { value: '100%', label: 'of posts human-approved' },
        ],
        highlights: [
          'Designed a multi-stage Creator agent (strategist, writer, visual director, audio director) with an LLM critic that scores every reel and sends each fix back to the stage that caused it.',
          'Built a footage library where a multimodal LLM logs each clip’s segments, best moments and content, plus a content calendar that rotates game and website posts.',
          'Built the editing engine: beat-synced cuts, Amazon Polly voiceover and native-style captions.',
        ],
        stack: ['LangGraph', 'NestJS', 'Prisma', 'AWS Bedrock (Claude)', 'Amazon Polly', 'ffmpeg'],
      },
    ],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'GenAI Intern',
    dates: 'May – Jul 2026',
    color: 'blue',
    products: [
      {
        name: 'Primark Licensing AI',
        summary:
          'A platform for licensing contracts and royalties. It reads uploaded ' +
          'contracts, pulls out the terms that matter, and answers questions about ' +
          'approved contracts with a citation for every answer.',
        stats: [],
        highlights: [
          'Pulled contract terms out of documents with Azure Document Intelligence.',
          'Built RAG Q&A on Azure AI Search and Azure OpenAI that cites its sources.',
        ],
        stack: ['TypeScript', 'FastAPI', 'PostgreSQL', 'Azure OpenAI', 'Azure AI Search', 'Document Intelligence'],
      },
    ],
  },
]

// ── PROJECTS ─────────────────────────────────────────────────
// Leave `link` empty ('') to hide the button for that project.
export const projects = [
  {
    title: 'Diabetic Foot Ulcer Classifier',
    emoji: '🩺',
    color: 'mint',
    blurb:
      'Grades how severe a foot ulcer is from a photo, highlights the wound ' +
      'region it looked at, then writes a structured clinical note covering ' +
      'severity, red flags and next steps.',
    tags: ['PyTorch', 'EfficientNet-B0', 'Grad-CAM++', 'LLaMA 3.2', 'FastAPI', 'Streamlit'],
    // TODO(you): replace with the repo URL
    link: 'https://github.com/disha-p23',
  },
  {
    title: 'Emotion-Aware Narrator',
    emoji: '🎭',
    color: 'yellow',
    blurb:
      'Works out the emotion in a piece of text (six categories) and writes a ' +
      'narrative in that tone. Output is JSON, so other apps can use it directly.',
    tags: ['Python', 'Transformers', 'NLP', 'GenAI'],
    // TODO(you): replace with the repo URL
    link: 'https://github.com/disha-p23',
  },
  {
    title: 'Clinical Dialogue GPT',
    emoji: '🧠',
    color: 'orange',
    blurb:
      'A GPT-style model built from an empty file: the tokenizer, multi-head ' +
      'self-attention, and a training loop on healthcare conversations. ' +
      'Training loss went from 5.06 to 0.26.',
    tags: ['PyTorch', 'Transformers', 'From scratch'],
    status: 'In progress',
    link: '',
  },
]

// Shown as a trophy banner in the Projects section
export const achievement = {
  title: '1st place, TCS AI Friday Hackathon',
  blurb:
    'Our team built an AI incident report generator: a multi-agent LangGraph ' +
    'pipeline that writes the post-outage report for you, plus a DSPy-tuned chatbot ' +
    'on ChromaDB RAG. I worked on the design of the agent pipeline.',
  tags: ['LangGraph', 'DSPy', 'ChromaDB', 'Multi-agent'],
}

// ── SKILLS ───────────────────────────────────────────────────
export const skills = [
  { group: 'Languages', color: 'yellow', items: ['Python', 'TypeScript'] },
  {
    group: 'GenAI & LLMs',
    color: 'pink',
    items: ['RAG', 'Agentic AI', 'Multi-agent systems', 'LLM-as-judge', 'Multimodal LLMs', 'Vector databases', 'LangGraph', 'DSPy', 'Hugging Face'],
  },
  {
    group: 'ML & Deep Learning',
    color: 'mint',
    items: ['PyTorch', 'Transformers', 'Fine-tuning', 'Computer vision', 'NLP', 'Federated learning', 'OCR pipelines'],
  },
  {
    group: 'Cloud',
    color: 'blue',
    items: ['AWS Bedrock', 'S3', 'CodeBuild', 'Polly', 'Azure OpenAI', 'Azure AI Search', 'Document Intelligence'],
  },
  {
    group: 'Backend & Data',
    color: 'orange',
    items: ['FastAPI', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'ffmpeg'],
  },
]

export const education = {
  school: 'GITAM University, Hyderabad',
  degree: 'B.Tech, Computer Science (AI & ML)',
  dates: '2023 – present',
  score: '8.92',
  scoreLabel: 'CGPA / 10',
}
