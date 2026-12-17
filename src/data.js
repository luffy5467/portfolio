export const links = {
  github: 'https://github.com/komalrubyjane',
  linkedin: 'https://www.linkedin.com/in/komal-tej-53b8a231a',
  instagram: 'https://www.instagram.com/komalrubyjane',
  youtube: 'https://youtube.com/@zorojuro198',
  email: 'mailto:malaparajukomaltej280@gmail.com',
  resume: '/malaparajukomaltejresume.pdf',
}

export const experience = [
  {
    role: 'AI Product Engineer',
    org: 'Tangy Sessions',
    place: 'Hyderabad',
    when: 'Nov 2026 — Present',
    color: 'butter',
    file: 'now_playing.app',
    points: [
      'Building AI-driven capabilities into product workflows',
      'Shipping features across frontend, backend and database layers',
      'Integrating AI agents and machine learning into the app',
      'Architecture, debugging, deployment and production improvements',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    org: 'Tangy Sessions',
    place: 'Hyderabad',
    when: 'May 2026 — Nov 2026',
    color: 'sage',
    file: 'internship.log',
    points: [
      'Responsive UIs with React.js, Vite, Tailwind CSS and Framer Motion',
      'Supabase Auth, PostgreSQL and REST APIs for app data',
      'Reusable components and end-to-end features',
      'Deployment, debugging, performance and production fixes',
    ],
  },
  {
    role: 'Volunteer Coordinator (L1)',
    org: 'The Street Cause',
    place: 'Hyderabad',
    when: '2025',
    color: 'blush',
    file: 'volunteer.txt',
    award: 'Best Coordinator Award',
    points: [
      'Managed volunteer teams across community initiatives',
      'Coordinated events, task allocation and volunteer engagement',
    ],
  },
]

export const projects = [
  {
    n: '01',
    title: 'Adaptive Fountain Code',
    em: 'Optimization',
    kind: 'Reinforcement Learning',
    file: 'rl_fountain.py',
    color: 'lilac',
    text: 'A PPO-based RL framework that tunes Fountain Code redundancy on the fly from real-time wireless channel metrics, reducing transmission overhead while improving decoding efficiency.',
    stack: ['PPO', 'Python', 'Wireless', 'RL'],
  },
  {
    n: '02',
    title: 'Face Anti-Spoofing with',
    em: '3D CNN',
    kind: 'Computer Vision',
    file: 'liveness.ipynb',
    color: 'sky',
    stat: '90%+',
    text: 'A 3D CNN ensemble for face liveness detection, using spatio-temporal learning and heavy data augmentation.',
    stack: ['3D CNN', 'Ensembles', 'OpenCV', 'Augmentation'],
  },
  {
    n: '03',
    title: 'RUN',
    em: 'WARS',
    kind: 'Multiplayer Fitness Game',
    file: 'RUNWARS.apk',
    color: 'peach',
    text: 'A real-time multiplayer fitness game. Run to capture territory on a live GPS map, with anti-cheat algorithms to keep it fair.',
    stack: ['Flutter', 'Firebase', 'Supabase', 'GPS'],
  },
  {
    n: '04',
    title: 'ORTHO',
    em: 'QUICK',
    kind: 'Medical AI',
    file: 'orthoquick.exe',
    color: 'butter',
    text: 'AI fracture detection from X-rays using transfer learning, with Grad-CAM heatmaps that show why the model made each prediction.',
    stack: ['Transfer Learning', 'Grad-CAM', 'Explainable AI'],
  },
]

// rows of keycaps for the 3D keyboard
export const skillRows = [
  { label: 'Languages', color: '#f5d977', keys: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { label: 'AI & LLM', color: '#cdc3ea', keys: ['LLM APIs', 'AI Agents', 'MCP', 'Prompting', 'Deep Learning', 'OpenCV'] },
  { label: 'Frontend', color: '#f1c6c0', keys: ['React', 'Tailwind', 'Framer Motion', 'HTML5', 'CSS3'] },
  { label: 'Backend', color: '#bccaa6', keys: ['Node.js', 'Express', 'REST APIs', 'Supabase', 'Auth'] },
  { label: 'Data & Tools', color: '#bfd8ea', keys: ['PostgreSQL', 'Firebase', 'AWS', 'Docker', 'Git', 'Postman'] },
]
