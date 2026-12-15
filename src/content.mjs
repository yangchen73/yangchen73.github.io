// Edit homepage content here. Keep media in public/images/ or public/videos/.
export default {
  lang: 'en',
  appearance: 'soft',
  url: 'https://yangchen73.github.io',
  name: 'Chen Yang',
  tabTitle: 'Chen',
  nativeName: '楊宸',
  field: 'Robot Learning', // Used in the social sharing title.
  description: 'Personal academic homepage — research, projects, and experience.',
  portrait: { src: 'images/chen-yang-portrait.png', alt: 'Portrait of Chen Yang', position: 'center' },
  bio: [
    'Hi there! I’m a final-year undergraduate student at The Chinese University of Hong Kong, Shenzhen, majoring in Electrical and Computer Engineering.',
    'My long-term goal is to build general-purpose robots that operate in complex, changing environments. I’m interested in robot learning and reinforcement learning—specifically how robots learn motor skills efficiently from data and interaction, and adapt and combine them under new goals and physical constraints.',
    'I am applying for Fall 2027 Ph.D. and research-oriented M.S. programs in Robot Learning. If you think my background could be a good fit for your group, please feel free to reach out.',
  ],
  interests: [],
  links: [
    { label: 'Email', icon: 'mail', url: 'mailto:chenyang@link.cuhk.edu.cn' },
    { label: 'Scholar', icon: 'scholar', url: 'https://scholar.google.com/citations?user=tNRqNdMAAAAJ' },
    { label: 'GitHub', icon: 'github', url: 'https://github.com/yangchen73' },
    { label: 'CV', icon: 'file', url: 'cv.pdf' },
  ],
  research: [
    {
      id: 'neural-motion-generator',
      title: 'Neural Motion Generator: Learning Ordered Multi-Goal Motion without Demonstrations',
      venue: 'arXiv preprint',
      year: '2026',
      authors: 'Chen Yang, Yueci Deng, Zhiyuan Hong, Xudong Han, Jian Chen, Jietao Chen, Kui Jia, Guiliang Liu',
      summary: 'A demonstration-free closed-loop motion policy trained from scratch using only differentiable forward kinematics and full-horizon analytic policy gradients to satisfy variable-length, ordered joint and Cartesian constraints.',
      media: { type: 'video', autoplay: true, src: 'videos/nmg-teaser.mp4', poster: 'images/nmg-teaser-poster.jpg', alt: 'Zero-shot closed-loop rollouts of Neural Motion Generator on Franka FR3 and PiPER V100.', width: 960, height: 600 },
      links: [
        { label: 'Paper', url: 'https://arxiv.org/abs/2612.18506' },
        { label: 'Project Page', url: 'https://gs-world.github.io/nmg/' },
      ],
    },
    {
      id: 'spectral-skills',
      title: 'Learning Expressive and Compositional Motion Representation via Spectral Skills',
      venue: 'arXiv · CoRL & IROS 2026 Workshop Best Paper Awards',
      year: '',
      authors: 'Feiyang Wu, Chenxiao Gao, Chen Yang, Ye Zhao, Bo Dai, Anqi Wu',
      summary: 'A predictive motion representation that enables one humanoid controller to track diverse motions, chain skills, and compose new behaviors by steering in skill space.',
      media: { type: 'video', autoplay: true, src: 'videos/spectral-skills-teaser.mp4', poster: 'images/spectral-skills-poster.jpg', alt: 'Unitree G1 humanoid robot composing spectral skills on real hardware.', width: 960, height: 540 },
      links: [
        { label: 'Paper', url: 'https://arxiv.org/abs/2609.37677' },
        { label: 'Project Page', url: 'https://spectral-skill.github.io/' },
      ],
    },
    {
      id: 'embodichain',
      title: 'EmbodiChain: Generative Simulation and Model Learning for Physical AI',
      venue: 'arXiv preprint',
      year: '2026',
      authors: 'Yueci Deng, ..., Chen Yang, ..., Guiliang Liu, Kui Jia',
      summary: 'An end-to-end, GPU-accelerated platform for embodied AI. I led the redesign of its RL framework around decoupled TensorDict components, unifying sampling-based and differentiable RL across 20 locomotion, motion-tracking, assembly, and manipulation tasks.',
      contribution: '',
      media: { type: 'image', src: 'images/embodichain-teaser.jpg', alt: 'EmbodiChain teaser showing simulated environments and robot tasks.', fit: 'natural', width: 1983, height: 1120 },
      links: [
        { label: 'Paper', url: 'https://arxiv.org/abs/2612.18550' },
        { label: 'Website', url: 'https://dexforce.com/embodichain/index.html' },
        { label: 'Code', url: 'https://github.com/DexForce/EmbodiChain' },
      ],
      details: '',
    },
    {
      id: 'humanoid-locomotion',
      title: 'Humanoid Locomotion',
      venue: '',
      year: '',
      authors: '',
      summary: 'An rsl_rl reproduction of Learn to Teach (L2T) training a Unitree G1 humanoid for rough-terrain locomotion; the clip shows the learned policy climbing stairs in simulation.',
      media: { type: 'video', autoplay: true, src: 'videos/humanoid-locomotion.mp4', poster: 'images/humanoid-locomotion-poster.jpg', alt: 'Simulated G1 humanoid robots walking across terrain with stairs.', width: 568, height: 320 },
      links: [
        { label: 'Code', url: 'https://github.com/yangchen73/rsl_rl/tree/feature/l2t' },
        { label: 'Reference: Learn to Teach', url: 'https://arxiv.org/abs/2402.06783' },
      ],
    },
    {
      id: 'smart-stop-snoring-pillow',
      title: 'Smart Stop-Snoring Pillow',
      venue: '',
      year: '',
      authors: '',
      summary: 'A soft robotic system integrating pressure sensors, valves, airbags, an air pump, and an embedded controller. It estimates airflow for precise airbag control and uses only pressure signals to detect snoring and estimate heart and respiratory rates.',
      contribution: '',
      media: { type: 'video', autoplay: true, src: 'videos/smart-stop-snoring-pillow.mp4', poster: 'images/smart-stop-snoring-pillow-poster.jpg', alt: 'Bench-top demonstration of the pneumatic pillow airbag inflating and deflating.', width: 640, height: 368 },
      links: [],
      details: '',
    },
  ],
  news: [
    { date: '2026.12', datetime: '2026-12', text: 'Our EmbodiChain technical report is out on arXiv.', url: '' },
    { date: '2026.11', datetime: '2026-11', text: 'Released Neural Motion Generator (NMG), our demonstration-free closed-loop policy for ordered multi-goal motion generation.', url: '' },
    { date: '2026.11', datetime: '2026-11', text: 'Spectral Skills received the Best Paper Award at the CoRL 2026 Workshop on Compositional Generalization for Real-World Robot Learning.', url: '' },
    { date: '2026.09', datetime: '2026-09', text: 'Our Spectral Skills preprint is out on arXiv and received the ROBOTIS Best Paper Award (1st Place) at the CompRobotis Workshop, IROS 2026.', url: '' },
    { date: '2026.06', datetime: '2026-06', text: 'Joined Georgia Tech as a summer research intern.', url: '' },
    { date: '2026.01', datetime: '2026-01', text: 'Joined DexForce as a research intern, working on EmbodiChain and robot learning.', url: '' },
  ],
  experience: [
    {
      institution: 'Georgia Institute of Technology', role: 'Research Intern', period: 'Jun–Sep 2026',
      supervisors: [
        { name: 'Ye Zhao', url: 'https://me.gatech.edu/faculty/zhao' },
        { name: 'Anqi Wu', url: 'https://ml.gatech.edu/people/anqi-wu' },
      ],
      mentor: { name: 'Feiyang Wu', url: 'https://feiyangwu.com/' },
      logo: 'images/georgia-tech-mark.svg', logoTight: true, url: 'https://www.gatech.edu/',
    },
    {
      institution: 'DexForce', role: 'Research Intern', period: 'Jan–May 2026\nOct 2026 — Present',
      supervisors: [
        { name: 'Guiliang Liu', url: 'https://guiliang.me/' },
        { name: 'Kui Jia', url: 'https://sds.cuhk.edu.cn/en/teacher/1159' },
      ],
      mentor: { name: 'Yueci Deng', url: 'https://yuecideng.github.io/' },
      logo: 'images/dexforce-mark.svg', url: 'https://en.dexforce.com/',
    },
    {
      institution: 'Shenzhen Research Institute of Big Data', role: 'Research Intern', period: 'Mar–Aug 2024',
      mentor: { name: 'Yingjun Shen', url: 'https://scholar.google.com/citations?user=bsTP7BkAAAAJ&hl=zh-CN' },
      logo: 'images/sribd-logo.png', logoSeal: true, url: 'https://www.sribd.cn/en',
    },
    {
      institution: 'Soft Robotics Lab', role: 'Research Assistant', period: 'Sep 2023–Apr 2024',
      supervisors: [{ name: 'Jian Zhu', url: 'https://rail.cuhk.edu.cn/people/319' }],
      logo: 'images/cuhk-shenzhen-logo.png', logoCrest: true, url: 'https://rail.cuhk.edu.cn/team/325',
    },
  ],
  education: [
    {
      institution: 'The Chinese University of Hong Kong, Shenzhen',
      role: 'Undergraduate · Electrical and Computer Engineering',
      period: 'Sep 2022 — Present', advisor: '', detail: 'Computer Engineering Stream', logo: 'images/cuhk-shenzhen-logo.png', logoCrest: true, url: 'https://www.cuhk.edu.cn/en',
      honors: [
        { name: 'Dean’s List', years: '2023, 2024, 2025, 2026' },
        { name: 'Academic Scholarship', years: '2023, 2024' },
        { name: 'Creativity and Innovation Award', years: '2024' },
      ],
    },
    {
      institution: 'University of California, Berkeley', role: 'Visiting Student · EECS',
      period: 'Aug–Dec 2024', advisor: '', detail: '', logo: 'images/berkeley-icon.webp', logoTight: true, url: 'https://www.berkeley.edu/',
    },
  ],
  teaching: [
    {
      role: 'Teaching Assistant',
      institution: 'CUHK-Shenzhen',
      courses: [
        { code: 'ECE3080', title: 'Introduction to Embedded Systems', term: 'Fall 2026', url: 'https://www.cuhk.edu.cn/en/course/17817' },
        { code: 'ECE3810', title: 'Embedded Systems Laboratory', term: 'Fall 2026', url: 'https://www.cuhk.edu.cn/en/course/17818' },
        { code: 'PHY1001', title: 'Mechanics', term: 'Spring 2024', url: 'https://www.cuhk.edu.cn/en/course/17707' },
      ],
    },
  ],
  updated: '',
};
