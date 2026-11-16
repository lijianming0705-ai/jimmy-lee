export interface MetricPillar {
  value: string;
  label: string;
  accentColor: string;
  heightScale: number;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
  accentColor: string;
}

export type PolyhedronType = 'icosahedron' | 'torusKnot' | 'octahedron' | 'dodecahedron';

export interface SkillEntry {
  name: string;
  level: number;
}

export interface SkillDomain {
  id: string;
  title: string;
  code: string;
  accentColor: string;
  polyhedron: PolyhedronType;
  skills: SkillEntry[];
}

export type SculptureType = 'voxelMatrix' | 'orbitalAgents' | 'crystalWave' | 'shaderKnot';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  architectureNotes: string[];
  metrics: string[];
  techStack: string[];
  sculptureType: SculptureType;
  accentColor: string;
  repoUrl: string;
}

export interface ProfileConfig {
  identity: {
    name: string;
    fullName: string;
    role: string;
    tagline: string;
    status: string;
    location: string;
    hudBrand: string;
  };
  about: {
    heading: string;
    eyebrow: string;
    summaryLines: string[];
    philosophy: string;
    pillars: MetricPillar[];
  };
  experience: ExperienceItem[];
  skillDomains: SkillDomain[];
  projects: ProjectItem[];
  contact: {
    email: string;
    githubUrl: string;
    githubHandle: string;
    portfolioRepoUrl: string;
    availability: string;
  };
}

/**
 * Central typed configuration for Jimmy Lee's Spatial Computing Portfolio.
 * Update any field here to refresh the 3D scene typography, sculptures, and telemetry.
 */
export const PROFILE: ProfileConfig = {
  identity: {
    name: 'JIMMY LEE',
    fullName: 'LI JIANMING',
    role: 'AI / 3D / Full-Stack Engineer',
    tagline: 'Architecting Autonomous AI Systems, Spatial WebGL Worlds & Cloud-Native Infrastructure',
    status: 'SYSTEM ONLINE // OPEN TO COLLABORATION',
    location: 'SHENZHEN / GLOBAL',
    hudBrand: 'JIMMY LEE // 3D OS',
  },
  about: {
    heading: 'ARCHITECTURAL BIO',
    eyebrow: 'STATION 02 // IDENTITY',
    summaryLines: [
      'Full-stack systems architect specializing in multi-agent AI orchestration,',
      'real-time WebGL / Three.js spatial interfaces, and high-throughput distributed services.',
      'Bridging neural reasoning pipelines with tactile 3D human-computer interaction.',
    ],
    philosophy: 'CODE AS SPATIAL ARCHITECTURE // PRECISION IN EVERY FRAME',
    pillars: [
      { value: '5+ YRS', label: 'ENGINEERING', accentColor: '#38bdf8', heightScale: 0.78 },
      { value: '20+ SYS', label: 'PRODUCTION', accentColor: '#a855f7', heightScale: 0.94 },
      { value: 'AI x 3D', label: 'SPATIAL CORE', accentColor: '#22d3ee', heightScale: 0.86 },
    ],
  },
  experience: [
    {
      id: 'exp-1',
      period: '2024 - PRESENT',
      role: 'Senior AI & Spatial Systems Engineer',
      organization: 'Autonomous Agent & 3D Lab',
      summary: 'Designing multi-agent orchestration engines and GPU-accelerated spatial UI surfaces.',
      highlights: ['LLM Tool-Use Runtimes', 'WebGL / R3F Spatial Systems', 'Sub-50ms Streaming APIs'],
      accentColor: '#38bdf8',
    },
    {
      id: 'exp-2',
      period: '2022 - 2024',
      role: 'Full-Stack & 3D Graphics Engineer',
      organization: 'Interactive Cloud Studio',
      summary: 'Shipped real-time 3D visualization platforms and TypeScript microservice backends.',
      highlights: ['Custom GLSL Shaders', 'React + Node.js Core', 'Distributed Edge Telemetry'],
      accentColor: '#a855f7',
    },
    {
      id: 'exp-3',
      period: '2020 - 2022',
      role: 'Software Systems Engineer',
      organization: 'Enterprise Platform Engineering',
      summary: 'Built high-availability APIs, automated CI/CD pipelines, and observability tooling.',
      highlights: ['Cloud-Native Containers', 'PostgreSQL & Redis', 'Zero-Downtime Deploys'],
      accentColor: '#22d3ee',
    },
  ],
  skillDomains: [
    {
      id: 'ai-agents',
      title: 'AI & AGENTS',
      code: 'DOM-01',
      accentColor: '#38bdf8',
      polyhedron: 'icosahedron',
      skills: [
        { name: 'LLM Orchestration', level: 0.96 },
        { name: 'Multi-Agent Systems', level: 0.94 },
        { name: 'RAG & Vector Index', level: 0.91 },
        { name: 'Inference Optimization', level: 0.88 },
      ],
    },
    {
      id: 'spatial-3d',
      title: '3D & SPATIAL WEB',
      code: 'DOM-02',
      accentColor: '#a855f7',
      polyhedron: 'torusKnot',
      skills: [
        { name: 'Three.js / WebGL2', level: 0.95 },
        { name: 'React Three Fiber', level: 0.96 },
        { name: 'GLSL Shaders & PBR', level: 0.89 },
        { name: 'Spatial Camera UX', level: 0.93 },
      ],
    },
    {
      id: 'fullstack',
      title: 'FULL-STACK CORE',
      code: 'DOM-03',
      accentColor: '#22d3ee',
      polyhedron: 'octahedron',
      skills: [
        { name: 'TypeScript / React 19', level: 0.96 },
        { name: 'Node.js / Python', level: 0.93 },
        { name: 'Realtime WebSockets', level: 0.91 },
        { name: 'State & Design Systems', level: 0.92 },
      ],
    },
    {
      id: 'cloud-infra',
      title: 'CLOUD & INFRA',
      code: 'DOM-04',
      accentColor: '#34d399',
      polyhedron: 'dodecahedron',
      skills: [
        { name: 'Docker & Kubernetes', level: 0.88 },
        { name: 'GitHub Actions CI/CD', level: 0.94 },
        { name: 'Postgres / Redis', level: 0.90 },
        { name: 'Edge Telemetry & Perf', level: 0.89 },
      ],
    },
  ],
  projects: [
    {
      id: 'neuralvox-3d',
      index: '01',
      title: 'NEURALVOX 3D',
      category: 'SPATIAL AI ENGINE',
      summary: 'Text-to-voxel procedural geometry synthesizer running WebGL2 instanced meshes.',
      architectureNotes: [
        'Streams tokenized spatial latents from multimodal LLM planners into 60fps instanced voxel buffers.',
        'Implements dual-pass PBR clearcoat materials and spatial octree culling for dense scenes.',
        'Zero external runtime geometry assets: pure procedural GPU synthesis.',
      ],
      metrics: ['60 FPS @ 50K VOXELS', '< 120MS STREAM LATENCY', 'WEBGL2 + GLSL'],
      techStack: ['Three.js', 'TypeScript', 'WebGL2', 'Python AI'],
      sculptureType: 'voxelMatrix',
      accentColor: '#38bdf8',
      repoUrl: 'https://github.com/lijianming0705-ai',
    },
    {
      id: 'aether-agent-os',
      index: '02',
      title: 'AETHER AGENT OS',
      category: 'MULTI-AGENT RUNTIME',
      summary: 'Distributed autonomous agent swarm coordinator with live 3D execution topology.',
      architectureNotes: [
        'Orchestrates parallel tool-calling workers over typed message boards with deterministic retries.',
        'Visualizes live agent handoffs, token throughput, and dependency DAGs in real-time 3D.',
        'Built-in sandboxed execution guards and full trajectory audit logs.',
      ],
      metrics: ['16X PARALLEL SWARM', '99.4% TASK RECOVERY', 'ZERO-POLL WAKEUP'],
      techStack: ['TypeScript', 'Node.js', 'LLM Tools', 'Zustand'],
      sculptureType: 'orbitalAgents',
      accentColor: '#a855f7',
      repoUrl: 'https://github.com/lijianming0705-ai',
    },
    {
      id: 'hyperflow-engine',
      index: '03',
      title: 'HYPERFLOW ENGINE',
      category: 'QUANT TELEMETRY 3D',
      summary: 'High-frequency market & system telemetry platform with volumetric 3D bar matrices.',
      architectureNotes: [
        'Ingests 10K+ tick events per second over binary WebSocket channels into ring-buffered stores.',
        'Renders deterministic crystalline data bars without GC pauses or main-thread stalls.',
        'Modular deployment across containerized edge workers and cloud-native storage.',
      ],
      metrics: ['10K+ EVENTS / SEC', 'SUB-10MS PIPELINE', 'ZERO GC STALLS'],
      techStack: ['React 19', 'WebSockets', 'Redis', 'Docker'],
      sculptureType: 'crystalWave',
      accentColor: '#22d3ee',
      repoUrl: 'https://github.com/lijianming0705-ai',
    },
    {
      id: 'lumina-shader-lab',
      index: '04',
      title: 'LUMINA SHADER LAB',
      category: 'GRAPHICS & PBR',
      summary: 'Interactive physical glass, iridescence, and volumetric bloom shader workbench.',
      architectureNotes: [
        'Explores physically-based clearcoat transmission, fresnel rim harmonics, and procedural studios.',
        'Zero external HDRI dependencies: pure Lightformer environment reflection rigs.',
        'Powers every sculptural monolith and holographic interface in this portfolio.',
      ],
      metrics: ['100% PROCEDURAL IBL', 'PBR CLEARCOAT', 'ZERO EXTERNAL HDRI'],
      techStack: ['R3F', 'GLSL', 'Postprocessing', 'Vite'],
      sculptureType: 'shaderKnot',
      accentColor: '#34d399',
      repoUrl: 'https://github.com/lijianming0705-ai/jimmy-lee',
    },
  ],
  contact: {
    email: 'l02n20l@qq.com',
    githubUrl: 'https://github.com/lijianming0705-ai',
    githubHandle: '@lijianming0705-ai',
    portfolioRepoUrl: 'https://github.com/lijianming0705-ai/jimmy-lee',
    availability: 'AVAILABLE FOR AI & SPATIAL SYSTEMS ARCHITECTURE',
  },
};
