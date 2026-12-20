export const portfolioData = {
  name: 'Rahul Verma',
  handle: 'rahul.verma',
  profession: 'Full-Stack Developer | AI & GenAI Engineer',
  subProfession: 'Full-Stack Developer | AI Engineer | Generative AI Developer',
  additionalExpertise: [
    'Cloud Technologies',
    'Agentic AI',
    'MCP Development',
  ],
  typewriterRoles: [
    'Full-Stack Developer',
    'AI & GenAI Engineer',
    'Agentic AI Architect',
    'MCP Server Developer',
    'Cloud Infrastructure Builder',
  ],
  heroDescription:
    'Building scalable web applications, intelligent AI-powered systems, and next-generation solutions using modern web technologies, cloud infrastructure, Generative AI, Agentic AI, and Model Context Protocol.',
  education: {
    summary: 'BCA + MCA',
    degrees: [
      {
        degree: 'Master of Computer Applications (MCA)',
        short: 'MCA',
        focus: 'Advanced Software Engineering, Distributed Systems & AI Foundations',
      },
      {
        degree: 'Bachelor of Computer Applications (BCA)',
        short: 'BCA',
        focus: 'Computer Science Fundamentals, Databases & Web Development',
      },
    ],
  },
  about: {
    headline: 'Engineering scalable full-stack platforms & production-grade AI systems.',
    paragraphs: [
      'I am a Full-Stack Developer and AI/GenAI Engineer with a strong academic foundation in Computer Applications (BCA + MCA) and a continuous engineering journey spanning from 2017 to the present. Over the years, my work has evolved from foundational PHP and relational database backends into modern JavaScript/TypeScript full-stack architectures and production-ready AI systems.',
      'On the full-stack side, I design and build resilient web applications using React.js, Next.js, Node.js, Express.js, FastAPI, and Laravel—backed by PostgreSQL, MySQL, MongoDB, Redis, and event-driven message queues like Apache Kafka and BullMQ. I focus on clean API design, microservices boundaries, real-time WebSocket/streaming communication, and high-concurrency database optimization.',
      'In the AI and Cloud domain, I architect end-to-end Generative AI applications, Retrieval-Augmented Generation (RAG) pipelines, fine-tuned LLM workflows, and autonomous Agentic AI systems using LangChain, LangGraph, and Model Context Protocol (MCP) servers and tools—deployed on scalable AWS and Dockerized cloud infrastructure.',
    ],
    pillars: [
      {
        step: '01',
        title: 'Full-Stack Architecture',
        tech: 'React / Next.js / Node.js / FastAPI',
        desc: 'End-to-end web engineering with responsive UIs, REST & GraphQL APIs, microservices, and real-time WebSockets.',
      },
      {
        step: '02',
        title: 'Database & Distributed Systems',
        tech: 'PostgreSQL / MongoDB / Redis / Kafka',
        desc: 'Schema design, query optimization, caching strategies, and asynchronous event-driven processing with BullMQ & Kafka.',
      },
      {
        step: '03',
        title: 'Generative AI & Agentic Workflows',
        tech: 'LangChain / LangGraph / RAG / MCP',
        desc: 'Dual-layer and multimodal RAG pipelines, LLM fine-tuning, ReAct SQL agents, and Model Context Protocol tooling.',
      },
      {
        step: '04',
        title: 'Cloud & Production DevOps',
        tech: 'AWS / Docker / CI-CD / Nginx',
        desc: 'Scalable cloud deployments across AWS S3, Lambda, SageMaker, OpenSearch, and automated CI/CD release pipelines.',
      },
    ],
  },
  experienceTimeline: [
    {
      id: 'edu',
      period: 'Foundation',
      title: 'Education — BCA + MCA',
      subtitle: 'Computer Applications & Software Engineering',
      badge: 'Academic Core',
      highlights: [
        'Completed Bachelor of Computer Applications (BCA) and Master of Computer Applications (MCA).',
        'Built strong foundations in data structures, algorithms, relational databases, and object-oriented programming.',
        'Developed early web and software engineering projects spanning C, C++, PHP, and SQL.',
      ],
      tags: ['BCA', 'MCA', 'Computer Science', 'DBMS', 'Algorithms'],
    },
    {
      id: 'php-2017',
      period: '2017 – 2019',
      title: 'PHP Developer',
      subtitle: 'Backend Foundations & Database-Driven Web Apps',
      badge: 'Phase 01',
      highlights: [
        'Engineered dynamic web applications and backend modules using Core PHP, Laravel, and Yii2.',
        'Designed and optimized MySQL relational schemas, queries, and efficient data management workflows.',
        'Built and consumed RESTful APIs and integrated third-party communication services like Twilio and payment gateways.',
        'Delivered responsive frontend interfaces using HTML5, CSS3, JavaScript, Bootstrap, and jQuery.',
      ],
      tags: ['PHP', 'Laravel', 'Yii2', 'MySQL', 'REST APIs', 'JavaScript'],
    },
    {
      id: 'fullstack-2019',
      period: '2019 – 2021',
      title: 'Full-Stack Developer',
      subtitle: 'Modern JavaScript Ecosystems, APIs & Real-Time Systems',
      badge: 'Phase 02',
      highlights: [
        'Architected end-to-end full-stack applications using React.js, Next.js, Vue.js, Node.js, and Express.js.',
        'Designed scalable RESTful and GraphQL APIs with JWT/OAuth role-based authentication and Prisma ORM.',
        'Managed polyglot persistence across PostgreSQL, MongoDB, MySQL, Firestore, and Redis caching layers.',
        'Implemented real-time features with Socket.io, WebSockets, Firebase, Zoom SDK, and RTMP/HLS video streaming.',
      ],
      tags: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      id: 'ai-2021',
      period: '2021 – Present',
      title: 'AI/ML, GenAI & Agentic AI Developer',
      subtitle: 'LLMs, RAG Architectures, MCP Tooling & Cloud AI',
      badge: 'Phase 03 // Active',
      highlights: [
        'Architected production-grade RAG pipelines (dual-layer, agentic, and image-based RAG) with Qdrant, Pinecone, and ChromaDB.',
        'Built autonomous multi-agent workflows and SQL ReAct agents using LangChain, LangGraph, OpenAI, Groq, and LLaMA models.',
        'Developed Model Context Protocol (MCP) servers, custom AI tools, and voice/multimodal AI systems (WhisperX, GPT-4o, FLUX.2).',
        'Deployed scalable cloud-native AI and distributed backend services on AWS (S3, Lambda, SageMaker, OpenSearch), Docker, and Kafka.',
      ],
      tags: ['Generative AI', 'LangGraph', 'Agentic AI', 'MCP', 'RAG', 'FastAPI', 'AWS', 'Docker'],
    },
  ],
  aiCloudSpecialization: {
    subtitle: 'Next-Gen Architecture',
    title: 'AI, Agentic Systems &',
    highlight: 'Cloud Core',
    description:
      'Specialized engineering across Generative AI, autonomous agent workflows, Model Context Protocol (MCP), and resilient cloud infrastructure.',
    aiCapabilities: [
      {
        title: 'Generative AI & LLM Orchestration',
        tag: 'OpenAI / LLaMA / Groq / Gemini',
        desc: 'Multi-LLM fallback orchestration, prompt engineering, structured outputs, and fine-tuning open-weight models like LLaMA-3.1 & LLaMA-3.2 for domain consistency.',
      },
      {
        title: 'Retrieval-Augmented Generation (RAG)',
        tag: 'Qdrant / Pinecone / ChromaDB',
        desc: 'Dual-layer and multimodal RAG pipelines with DINOv2 embeddings and continuous evaluation across retrieval precision, context relevance, and faithfulness.',
      },
      {
        title: 'Agentic AI & MCP Development',
        tag: 'LangGraph / ReAct / MCP Servers',
        desc: 'Autonomous tool-calling agents, database-aware SQL ReAct agents, and Model Context Protocol (MCP) servers connecting LLMs to live enterprise tools and APIs.',
      },
      {
        title: 'AI Automation & Multimodal ML',
        tag: 'WhisperX / PyTorch / TensorFlow / OpenCV',
        desc: 'Voice-enabled STT/TTS pipelines, computer vision detection (BLIP, quantized TensorFlow Edge AI), and automated classification & recommendation workflows.',
      },
    ],
    cloudCapabilities: [
      {
        title: 'Cloud Architecture & Serverless',
        tag: 'AWS S3 / Lambda / SageMaker / OpenSearch',
        desc: 'Event-driven cloud pipelines using AWS Lambda, DynamoDB triggers, OpenSearch discovery, Secrets Manager, and scalable object storage.',
      },
      {
        title: 'Scalable Distributed Backends',
        tag: 'Kafka / Redis / BullMQ / Microservices',
        desc: 'High-concurrency asynchronous job queues, Redis Pub/Sub WebSocket synchronization, and decoupled microservices built for reliability.',
      },
      {
        title: 'Containerization & CI/CD Deployment',
        tag: 'Docker / GitHub Actions / Nginx / Vercel',
        desc: 'Reproducible containerized deployments, automated CI/CD release pipelines, and Nginx RTMP/HLS media transcoding infrastructure.',
      },
    ],
  },
  contact: {
    // Placeholders — pending user confirmation
    email: 'rahul.verma@example.com',
    isPlaceholderEmail: true,
    availability:
      'Available for Full-Stack, AI/GenAI Engineering, Agentic AI, MCP Development, and Cloud Architecture roles or consulting.',
    socialLinks: {
      github: 'https://github.com/rahulverma-dev',
      linkedin: 'https://www.linkedin.com/in/rahulverma-dev/',
      isPlaceholderLinks: true,
    },
  },
};
