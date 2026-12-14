// Tech stack — classified by evidence level (audited against CV + labs + public repos).
// level: 'professional' (documented professional work) | 'projects' (demonstrated in personal projects/labs) | 'exploring' (learning / in progress).
// No technology is listed as mastered without evidence.

export const stackGroups = [
  {
    key: 'frontend',
    es: { title: 'Frontend' },
    en: { title: 'Frontend' },
    items: [
      { name: 'React', level: 'professional' },
      { name: 'Astro', level: 'professional' },
      { name: 'Angular', level: 'professional' },
      { name: 'TypeScript', level: 'professional' },
      { name: 'JavaScript', level: 'professional' },
      { name: 'SvelteKit', level: 'projects' },
      { name: 'Next.js', level: 'exploring' },
      { name: 'Vue', level: 'exploring' },
      { name: 'Nuxt', level: 'exploring' }
    ]
  },
  {
    key: 'backend',
    es: { title: 'Backend' },
    en: { title: 'Backend' },
    items: [
      { name: 'PHP', level: 'professional' },
      { name: 'ASP.NET Core', level: 'professional' },
      { name: 'C# / .NET', level: 'professional' },
      { name: 'REST APIs', level: 'professional' },
      { name: 'Laravel', level: 'exploring' },
      { name: 'Node.js', level: 'exploring' },
      { name: 'Express', level: 'exploring' },
      { name: 'NestJS', level: 'exploring' },
      { name: 'Python', level: 'projects' },
      { name: 'FastAPI', level: 'projects' },
      { name: 'Django', level: 'exploring' }
    ]
  },
  {
    key: 'data',
    es: { title: 'Datos' },
    en: { title: 'Data' },
    items: [
      { name: 'SQL Server / T-SQL', level: 'professional' },
      { name: 'MySQL', level: 'professional' },
      { name: 'Oracle', level: 'professional' },
      { name: 'SQLite', level: 'projects' },
      { name: 'PostgreSQL', level: 'exploring' },
      { name: 'MongoDB', level: 'exploring' },
      { name: 'Redis', level: 'exploring' }
    ]
  },
  {
    key: 'mobile',
    es: { title: 'Móvil' },
    en: { title: 'Mobile' },
    items: [
      { name: 'React Native', level: 'exploring' },
      { name: 'Expo', level: 'exploring' },
      { name: 'Flutter', level: 'exploring' },
      { name: 'Capacitor', level: 'exploring' },
      { name: 'PWA', level: 'exploring' }
    ]
  },
  {
    key: 'desktop',
    es: { title: 'Escritorio' },
    en: { title: 'Desktop' },
    items: [
      { name: 'Tauri', level: 'exploring' },
      { name: 'Electron', level: 'exploring' }
    ]
  },
  {
    key: 'infra',
    es: { title: 'Infraestructura' },
    en: { title: 'Infrastructure' },
    items: [
      { name: 'Git / CI-CD', level: 'professional' },
      { name: 'Azure', level: 'professional' },
      { name: 'Cloudflare', level: 'projects' },
      { name: 'GitHub Actions', level: 'projects' },
      { name: 'Docker', level: 'exploring' },
      { name: 'AWS', level: 'exploring' }
    ]
  },
  {
    key: 'ai',
    es: { title: 'IA' },
    en: { title: 'AI' },
    items: [
      { name: 'OpenAI / Codex', level: 'projects' },
      { name: 'Anthropic / Claude', level: 'projects' },
      { name: 'OpenRouter', level: 'projects' },
      { name: 'MCP', level: 'projects' },
      { name: 'Gemini', level: 'exploring' },
      { name: 'Ollama', level: 'projects' },
      { name: 'Local LLMs', level: 'projects' },
      { name: 'n8n', level: 'exploring' },
      { name: 'RAG', level: 'exploring' },
      { name: 'AI Agents', level: 'exploring' },
      { name: 'LLM Evaluation', level: 'projects' }
    ]
  },
  {
    key: 'quality',
    es: { title: 'Calidad' },
    en: { title: 'Quality' },
    items: [
      { name: 'xUnit', level: 'professional' },
      { name: 'Playwright', level: 'projects' },
      { name: 'Lighthouse', level: 'projects' },
      { name: 'Vitest', level: 'exploring' },
      { name: 'Jest', level: 'exploring' },
      { name: 'PHPUnit', level: 'exploring' },
      { name: 'WCAG', level: 'exploring' },
      { name: 'OWASP', level: 'exploring' }
    ]
  }
];

export const stackUi = {
  es: {
    nav: 'Stack',
    eyebrow: 'STACK / EVIDENCIA',
    title1: 'Stack',
    title2: 'tecnológico',
    intro:
      'Estas son las tecnologías que uso y con qué nivel de evidencia. Clasifico cada una por experiencia profesional documentada, proyectos propios demostrables o aprendizaje en curso, para no atribuir experiencia que no existe.',
    levelProfessional: 'Experiencia profesional',
    levelProjects: 'Proyectos propios',
    levelExploring: 'Explorando',
    legendTitle: 'Cómo leerlo',
    legendBody:
      'Experiencia profesional = uso documentado en trabajo real (2019–2026 o anterior). Proyectos propios = demostrado en laboratorios y proyectos personales públicos. Explorando = aprendizaje en curso, aún sin proyectos publicados.',
    backServices: 'Ver servicios',
    backHome: 'Volver al inicio'
  },
  en: {
    nav: 'Stack',
    eyebrow: 'STACK / EVIDENCE',
    title1: 'Technology',
    title2: 'stack',
    intro:
      'These are the technologies I use and the level of evidence behind each one. I classify them by documented professional experience, demonstrable personal projects, or ongoing learning, so I never claim experience that does not exist.',
    levelProfessional: 'Professional experience',
    levelProjects: 'Personal projects',
    levelExploring: 'Exploring',
    legendTitle: 'How to read it',
    legendBody:
      'Professional experience = documented use in real work (2019–2026 or earlier). Personal projects = demonstrated in public labs and personal projects. Exploring = ongoing learning, no published projects yet.',
    backServices: 'View services',
    backHome: 'Back to home'
  }
};
