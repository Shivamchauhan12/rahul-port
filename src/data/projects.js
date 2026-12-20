export const projectCategories = ['All', 'Full Stack', 'AI/ML', 'GenAI', 'Cloud'];

export const projects = [
  {
    id: 'informed',
    title: 'InforMed – Digital Medical Content Platform',
    categories: ['Full Stack', 'Cloud'],
    badge: 'Healthcare Enterprise',
    description:
      'Secure content distribution and clinician engagement platform built for pharmaceutical organizations and publishers with strict compliance controls.',
    implementation:
      'Implemented Role-Based Access Control (RBAC), consent-driven workflows, an RTR (Right to Read) engagement tracking engine, and real-time analytics dashboards.',
    tech: ['Node.js', 'React.js', 'Laravel', 'MySQL', 'AWS'],
    liveUrl: 'https://informed.pro/',
    githubUrl: null,
  },
  {
    id: 'onesource',
    title: 'OneSource – Medical Event & Live Streaming Portal',
    categories: ['Full Stack', 'Cloud'],
    badge: 'Real-Time Streaming',
    description:
      'Scalable global medical event engagement platform enabling live symposium streaming, interactive audience participation, and personalized content libraries.',
    implementation:
      'Engineered real-time WebSocket polling, feedback, and attendee tracking alongside Zoom SDK, Firebase, and low-latency RTMP/HLS streaming pipelines.',
    tech: ['Node.js', 'React.js', 'WebSockets', 'Zoom SDK', 'Firebase', 'AWS'],
    liveUrl: 'https://onesource.octapharma.com/',
    githubUrl: null,
  },
  {
    id: 'albert',
    title: 'Albert – Intelligent Medical Content Assistant',
    categories: ['AI/ML', 'Full Stack', 'Cloud'],
    badge: 'AI Discovery',
    description:
      'AI-powered medical article discovery and Clinical Value assistant delivering personalized knowledge retrieval for healthcare professionals.',
    implementation:
      'Built an intelligent search and recommendation engine backed by low-latency REST APIs and data-protection compliant cloud services.',
    tech: ['Node.js', 'React.js', 'AI Integration', 'REST APIs', 'AWS'],
    liveUrl: 'https://albert.docintel.app/',
    githubUrl: null,
  },
  {
    id: 'construction-design-ai',
    title: 'AI-Powered Construction & Design Platform',
    categories: ['GenAI', 'AI/ML'],
    badge: 'Multimodal RAG',
    description:
      'Visual home layout customization and inspiration platform combining generative image synthesis with similarity-based template matching.',
    implementation:
      'Integrated FLUX.2 and AnonBanana Pro image pipelines, DINOv2 image embeddings in a Qdrant vector database, and continuous RAG evaluation for precision and faithfulness.',
    tech: ['Python', 'FastAPI', 'FLUX.2', 'DINOv2', 'Qdrant', 'Image RAG'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'ielts-ai-eval',
    title: 'IELTS AI Evaluation Platform',
    categories: ['GenAI', 'AI/ML'],
    badge: 'Speech & LLM Agents',
    description:
      'Automated IELTS assessment system evaluating speaking, writing, essays, and letters with structured rubric-based scoring and feedback.',
    implementation:
      'Combined WhisperX ASR speech-analysis pipelines with prompt-driven OpenAI LLM agents and scalable FastAPI services with persistent memory for concurrent evaluations.',
    tech: ['Python', 'FastAPI', 'OpenAI LLMs', 'WhisperX', 'Prompt Agents'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'construction-compliance-rag',
    title: 'Construction AI – Compliance & Document Intelligence',
    categories: ['GenAI', 'AI/ML'],
    badge: 'Dual-Layer Agentic RAG',
    description:
      'Compliance-driven document intelligence and generation platform tailored for construction policies and project-specific documentation.',
    implementation:
      'Architected a dual-layer agentic RAG pipeline (central policy + user-specific documents) using LLaMA-3.2, LangChain, and ChromaDB with groundedness evaluation.',
    tech: ['LLaMA-3.2', 'LangChain', 'ChromaDB', 'Agentic RAG', 'Python'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'wal-ai-logistics',
    title: 'WAL AI – Logistics Process Automation Platform',
    categories: ['GenAI', 'AI/ML'],
    badge: 'Multi-Agent ReAct',
    description:
      'Intelligent logistics automation suite streamlining email load classification, track-and-trace operations, and real-time operational reporting.',
    implementation:
      'Orchestrated multiple LLM agents alongside a LangChain ReAct SQL database agent for instant, low-latency operational insights for sales and admin teams.',
    tech: ['LangChain ReAct', 'LLM Agents', 'SQL Agent', 'FastAPI', 'Python'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'realtime-distributed-chat',
    title: 'Real-Time Distributed Chat Infrastructure',
    categories: ['Full Stack', 'Cloud'],
    badge: 'Distributed Systems',
    description:
      'Fault-tolerant, horizontally scalable real-time messaging infrastructure engineered for low-latency delivery across multiple server nodes.',
    implementation:
      'Integrated Apache Kafka for async message ingestion, Redis Pub/Sub to synchronize WebSocket state across nodes, PostgreSQL via Prisma ORM, and OAuth security.',
    tech: ['TypeScript', 'Next.js', 'Express.js', 'Socket.io', 'Kafka', 'Redis', 'PostgreSQL', 'Prisma'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'ai-price-finder',
    title: 'AI-Powered Price Finder & Product Detection',
    categories: ['AI/ML', 'GenAI', 'Full Stack'],
    badge: 'Vision + Multi-LLM',
    description:
      'Automated visual product discovery engine identifying items from images and aggregating live pricing and review insights across 5+ e-commerce platforms.',
    implementation:
      'Leveraged the BLIP computer vision model (95% identification accuracy) with a multi-LLM fallback layer (OpenAI, Groq, Google Gen AI) and SERP API integration.',
    tech: ['Python', 'Streamlit', 'PyTorch', 'BLIP Model', 'OpenAI', 'Groq', 'Google Gen AI'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'nutriscan',
    title: 'NutriScan – Multimodal Nutrition Intelligence',
    categories: ['GenAI', 'AI/ML'],
    badge: 'Multimodal Vision',
    description:
      'Smart nutrition tracking application that extracts structured nutritional breakdowns from meal photos and provides personalized coaching.',
    implementation:
      'Built a meal image analysis pipeline powered by GPT-4o and a personalized nutrition coach chatbot using GPT-4o-mini grounded on user goals and meal history.',
    tech: ['GPT-4o', 'GPT-4o-mini', 'Multimodal AI', 'Python', 'FastAPI'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'vuugle-visual-search',
    title: 'Vuugle – Visual Search & E-Commerce Platform',
    categories: ['AI/ML', 'Cloud'],
    badge: 'Serverless CV',
    description:
      'Fashion commerce visual search platform enabling vendors to upload videos and match detected apparel items against purchasable product catalogs.',
    implementation:
      'Built an OpenCV video-to-frame extraction and pixel-similarity pipeline exposed via GraphQL APIs and backed by AWS Lambda, S3, and DynamoDB.',
    tech: ['OpenCV', 'GraphQL', 'AWS Lambda', 'Amazon S3', 'DynamoDB', 'Python'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'largo-ai',
    title: 'Largo.ai – AI Content Intelligence Platform',
    categories: ['AI/ML', 'Full Stack'],
    badge: 'Media AI',
    description:
      'AI-driven content intelligence platform providing script, video, and audio analytics to support film production decision-making.',
    implementation:
      'Developed AI modules analyzing script pacing and dialogue depth, video shot composition and color grading, and audio clarity with visual reporting.',
    tech: ['Node.js', 'Python', 'AI/ML APIs'],
    liveUrl: 'https://largo.ai/',
    githubUrl: null,
  },
  {
    id: 'edtech-platform',
    title: 'EdTech Full-Stack Learning Platform',
    categories: ['Full Stack', 'Cloud'],
    badge: 'MERN + Payments',
    description:
      'Comprehensive course management and learning portal featuring role-based dashboards, student progress tracking, and financial analytics.',
    implementation:
      'Integrated end-to-end Razorpay checkout workflows with webhook verification and Cloudinary CDN pipelines for adaptive video and asset delivery.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Razorpay', 'Cloudinary'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'email-analytics-tracker',
    title: 'Email Analytics & Engagement Tracker',
    categories: ['Full Stack', 'Cloud'],
    badge: 'Queue Telemetry',
    description:
      'High-volume email dispatch and telemetry platform providing real-time visibility into delivery jobs, open rates, and click-through engagement.',
    implementation:
      'Engineered Redis and BullMQ job queues for scheduled high-volume dispatch with webhook-driven telemetry streaming to a live React management dashboard.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'BullMQ', 'Webhooks'],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'rtmp-hls-streaming',
    title: 'RTMP Live Streaming Server with HLS Transcoding',
    categories: ['Cloud', 'Full Stack'],
    badge: 'Media Infrastructure',
    description:
      'Custom live video ingestion and adaptive streaming infrastructure paired with a low-latency React playback portal.',
    implementation:
      'Configured Nginx RTMP module to dynamically transcode incoming video feeds into adaptive HLS streams consumed by a React Player web portal.',
    tech: ['Nginx RTMP', 'HLS', 'React.js', 'React Player'],
    liveUrl: null,
    githubUrl: null,
  },
];
