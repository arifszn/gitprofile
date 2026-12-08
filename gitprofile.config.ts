// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'erfanrasti', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/portfolio/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        display: false,
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 2, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['erfanrasti/dotfiles', 'erfanrasti/arch-setup'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'Research Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'Acoustic Metasurface Modeling and Inverse Design',
          description:
            'M.Sc. research internship at GeePs, Sorbonne Université (Nov 2026 – Present). RIS-inspired wave control: an analytical metasurface model matching full-wave COMSOL simulations within ~7%, and adjoint topology optimization for beam focusing and steering reaching 39.4 dB contrast (40.3 dB in COMSOL).',
          imageUrl: '',
          link: '',
        },
        {
          title:
            'A User-Centric Energy-Saving Method for Dynamic 5G Heterogeneous Networks Using Deep Reinforcement Learning',
          description:
            'DQN/DDPG agents that switch 5G small cells between on/sleep/off modes, using only 22.97% of the energy of a genetic-algorithm baseline (~77% less) at 400 users with delay close to the all-on case, and ~9 ms decision time (0.45% of GA and 0.79% of PSO runtime). Published in IEEE TMC.',
          imageUrl: '',
          link: 'https://ieeexplore.ieee.org/document/11049041',
        },
        {
          title:
            'Self-Organizing Network Coordination using Deep Reinforcement Learning',
          description:
            'B.Sc. thesis (defended): a DRL framework that jointly optimizes CRE, MRO, and eICIC parameters in heterogeneous networks.',
          imageUrl: '',
          link: '',
        },
        {
          title:
            'Reconfigurable Intelligent Surface Assisted Multiuser MISO Systems',
          description:
            'Tuning the phase of RIS elements with a deep reinforcement learning agent to maximize the total throughput of a multiuser MISO network.',
          imageUrl: '',
          link: '',
        },
        {
          title:
            'Access Point Selection Techniques in Cell-Free Massive MIMO Networks',
          description:
            'Assigning access points to users to maximize the total throughput and energy efficiency of the network.',
          imageUrl: '',
          link: '',
        },
        {
          title:
            'Access Point Location Determination in Cell-Free Massive MIMO Networks',
          description:
            "Placing access points according to the distribution of users' positions to maximize the network's total throughput.",
          imageUrl: '',
          link: '',
        },
        {
          title: 'Medical Image Processing using Deep Learning',
          description:
            'Deep learning models for MRI/CT image classification, clustering, and recommendation, reaching 99.1% test accuracy (AUC 0.997).',
          imageUrl: '',
          link: '',
        },
        {
          title: 'Ecotourism Recommender System',
          description:
            'As an advisor, proposed Funk SVD matrix factorization with Bayesian Personalized Ranking to rank accommodations from user feedback.',
          imageUrl: '',
          link: '',
        },
        {
          title: 'Face Recognition (MS-Celeb) & Detection',
          description:
            'A light depthwise-separable CNN (1.7M parameters) with 92.2% test accuracy on 12 identities, plus separation-index analysis for DCNN compression.',
          imageUrl: '',
          link: '',
        },
      ],
    },
  },
  seo: {
    title: 'Erfan Rasti | Telecommunication Engineer',
    description:
      'Telecommunication engineer and M.Sc. student at Sorbonne Université working on 5G HetNets, Cell-Free Massive MIMO, RIS & metasurfaces, and deep reinforcement learning.',
    imageURL: '',
  },
  social: {
    email: 'erfanrasty@gmail.com',
    linkedin: 'erfan-rasti',
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: 'erfanrasti', // example: 'pewdiepie'
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    discord: '',
    telegram: '',
    website: 'https://erfanrasti.github.io',
    phone: '',
  },
  resume: {
    fileUrl: 'https://erfanrasti.github.io/uploads/resume.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    '5G HetNets',
    'Cell-Free mMIMO',
    'RIS',
    'DSP',
    'Metasurface Design',
    'DRL (DQN, DDPG)',
    'PyTorch',
    'TensorFlow / Keras',
    'scikit-learn',
    'Transformers',
    'OpenCV',
    'Python',
    'MATLAB',
    'C/C++',
    'Bash',
    'Lua',
    'Nix',
    'VHDL',
    'LaTeX',
    'COMSOL Multiphysics',
    'Simulink',
    'Keysight ADS',
    'Altium Designer',
    'Vivado',
    'Linux (Arch, NixOS)',
    'Git',
    'GitHub Actions',
    'Docker',
    'Django',
    'Neovim',
    'tmux',
  ],
  experiences: [
    {
      company: 'GeePs, Sorbonne Université',
      position: 'Research Intern: Acoustic Metasurface Inverse Design',
      from: 'Nov 2026',
      to: 'Present',
      companyLink: '',
    },
    {
      company: 'AUT Wireless Research Lab',
      position: 'Wireless Communication Engineer',
      from: 'Dec 2022',
      to: 'Jan 2026',
      companyLink: '',
    },
    {
      company: 'Amirkabir University of Technology',
      position: 'Instructor, Digital Signal Processing Laboratory',
      from: 'Fall 2023',
      to: 'Spring 2025',
      companyLink: '',
    },
    {
      company: 'Amirkabir University of Technology',
      position:
        'Teaching Assistant, Introduction to Computational Intelligence',
      from: 'Fall 2023',
      to: 'Fall 2024',
      companyLink: '',
    },
    {
      company: 'Amirkabir University of Technology',
      position: 'Teaching Assistant, Analog Communication Systems (MATLAB)',
      from: 'Fall 2022',
      to: 'Fall 2022',
      companyLink: '',
    },
    {
      company: 'AUT Internship',
      position: 'Computer Vision Engineer',
      from: 'Jun 2022',
      to: 'Jan 2023',
      companyLink: '',
    },
  ],
  certificationsHeader: 'Honors & Awards',
  certifications: [
    {
      name: "French Embassy Master's Scholarship",
      body: 'French Government, through Campus France Iran',
      year: '2026',
      link: '',
    },
    {
      name: 'SFRI Scholarship',
      body: 'Faculty of Science & Engineering, Sorbonne Université',
      year: '2026 – 2027',
      link: '',
    },
    {
      name: 'Ranked 15th in Electrical Engineering',
      body: 'Among more than 120 students, Amirkabir University of Technology',
      year: '2024',
      link: '',
    },
    {
      name: "Ranked 81st, master's entrance exam",
      body: 'Among over 15,000 participants',
      year: '2024',
      link: '',
    },
    {
      name: "Ranked 631st, bachelor's entrance exam",
      body: 'Among over 270,000 participants',
      year: '2019',
      link: '',
    },
    {
      name: '8th place, RoboCup IRAN OPEN',
      body: 'Junior Soccer Open League (Team Robo RS), among 120 participants',
      year: '2016',
      link: '',
    },
  ],
  educations: [
    {
      institution: 'Sorbonne Université',
      degree:
        'M.Sc. Telecommunication Engineering (WaveWiCom: Waves and Devices for Advanced Wireless Communication Systems)',
      from: '2026',
      to: '2027',
    },
    {
      institution: 'Amirkabir University of Technology',
      degree:
        'B.Sc. Electrical Engineering (Communication), Minor in Computer Science · GPA 3.7/4',
      from: '2019',
      to: '2024',
    },
    {
      institution:
        'National Organization for Development of Exceptional Talents (Sampad)',
      degree: 'HS Diploma (Mathematics & Physics)',
      from: '2013',
      to: '2019',
    },
  ],
  highlights: {
    summary:
      'Telecommunication engineer and M.Sc. student at Sorbonne Université, applying deep reinforcement learning to 5G HetNets, Cell-Free Massive MIMO, and RIS & metasurfaces.',
    stats: [
      { value: '~77%', label: 'DRL energy saving in 5G HetNets (IEEE TMC)' },
      { value: '4+ yrs', label: 'Wireless & ML research' },
      { value: '3+ yrs', label: 'Teaching DSP, CI & communications' },
      { value: '1,400+', label: 'Open-source contributions / year' },
    ],
    interests: [
      'Wireless Communications',
      'Reinforcement Learning',
      'Deep Learning',
      'RIS & Metasurfaces',
      'Computer Vision',
      'Digital Signal Processing',
    ],
  },
  publications: [
    {
      title:
        'A User-Centric Energy-Saving Method for Dynamic 5G Heterogeneous Networks Using Deep Reinforcement Learning',
      conferenceName: '',
      journalName: 'IEEE Transactions on Mobile Computing',
      authors: 'Mohammad Ali Arami, Erfan Rasti, Abbas Mohammadi',
      link: 'https://ieeexplore.ieee.org/document/11049041',
      description:
        'Energy consumption (EC) represents a significant challenge for 5G and 6G mobile networks, necessitating a primary focus on optimizing energy savings (ES). This paper illustrates the practical benefits of a user-centric deep reinforcement learning (DRL) models in achieving a green cellular network. The primary objective is to optimize energy usage in a heterogeneous network (HetNet). The optimization of power consumption (PC) in such networks is a non-convex and NP-hard problem. To address this challenge, we propose using reinforcement learning (RL). Due to the extensive state and action space, classical RL approaches are unsuitable. Therefore, the adoption of DRL methods, notably the deep Q-network (DQN) and deep deterministic policy gradient (DDPG) methods, is necessary. The proposed approach entails a user-centric connection establishment, whereby small base stations (SBSs) are switched to an on mode. The mode switching determined by the DRL methods is controlled by an anti-abrupt transition mechanism, which prevents unnecessary oscillations in the network. The results are benchmarked against existing approaches, specifically genetic algorithm (GA) and particle swarm optimization (PSO) for ES. The proposed methods outperform both GA and PSO optimization techniques in terms of ES and significantly reduce time consumption, enhancing its practical implementation feasibility.',
    },
    {
      title:
        'Energy-Saving for User-Centric Dynamic 5G HetNets Using DRL Method',
      conferenceName:
        'IEEE 16th International Conference on Information and Knowledge Technology (IKT) 2025',
      journalName: '',
      authors: 'Erfan Rasti, Mohammad Ali Arami, Abbas Mohammadi',
      link: '',
      description:
        'Conference version of the user-centric deep reinforcement learning energy-saving method for dynamic 5G heterogeneous networks, using DQN and DDPG agents to switch small base stations between on, sleep, and off modes.',
    },
  ],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: 'erfanrasti', // to hide blog section, keep it empty
    limit: 2, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'procyon',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: true,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Made with <a 
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a> and ❤️ | Modified by Erfan Rasti`,

  enablePWA: true,
};

export default CONFIG;
