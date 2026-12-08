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
        projects: [
          'erfanrasti/dotfiles',
          'erfanrasti/arch-setup',
          'erfanrasti/digital-signal-processing-lab',
          'erfanrasti/nvim',
        ], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'Research Projects',
      // To hide the `External Projects` section, keep it empty.
      // Images and detail pages are served by the personal site (erfanrasti.github.io).
      projects: [
        {
          title:
            'A User-Centric Energy-Saving Method for Dynamic 5G Heterogeneous Networks Using Deep Reinforcement Learning',
          description:
            'Dec 2023 – Aug 2024 · DQN/DDPG agents that put 5G small cells to sleep: only 22.97% of the energy of a genetic-algorithm baseline (~77% less) at 400 users, with ~9 ms decisions (0.45% of GA and 0.79% of PSO runtime). Published in IEEE TMC and IEEE IKT 2025.',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/user-centric-energy-saving.webp',
          link: 'https://erfanrasti.github.io/projects/user-centric-energy-saving/',
        },
        {
          title: 'Acoustic Metasurface Modeling and Inverse Design',
          description:
            'Nov 2026 – Present · RIS-inspired wave control at GeePs, Sorbonne Université: an analytical metasurface model within ~7% of full-wave COMSOL, and adjoint topology optimization for beam focusing and steering with 39.4 dB contrast (40.3 dB in COMSOL).',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/acoustic-metasurface.webp',
          link: 'https://erfanrasti.github.io/projects/acoustic-metasurface/',
        },
        {
          title:
            'Reconfigurable Intelligent Surface Assisted Multiuser MISO Systems',
          description:
            'Apr 2024 – Jul 2024 · Tuning the phase angles of RIS elements with deep reinforcement learning to maximize network throughput.',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/ris-miso.webp',
          link: 'https://erfanrasti.github.io/projects/ris-miso/',
        },
        {
          title:
            'Access Point Selection Techniques in Cell-Free Massive MIMO Networks',
          description:
            'Aug 2024 – Oct 2024 · Assigning access points to users to maximize total throughput and energy efficiency.',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/access-point-selection.webp',
          link: 'https://erfanrasti.github.io/projects/access-point-selection/',
        },
        {
          title:
            'Access Point Location Determination in Cell-Free Massive MIMO Networks',
          description:
            'Jul 2024 – Sep 2024 · Placing access points according to the user distribution to maximize network throughput.',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/access-point-location.webp',
          link: 'https://erfanrasti.github.io/projects/access-point-location/',
        },
        {
          title:
            'Self-Organizing Network Coordination using Deep Reinforcement Learning',
          description:
            'Jan 2023 – Apr 2024 · Defended B.Sc. thesis: a DRL framework that jointly tunes CRE, MRO and eICIC in LTE-A/5G HetNets (manuscript in preparation).',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/son-coordination.webp',
          link: 'https://erfanrasti.github.io/projects/son-coordination/',
        },
        {
          title:
            'MRI and CT-Scan Image Classification and Clustering using Deep Learning',
          description:
            'Jun 2022 – Jan 2023 · A depthwise-separable CNN for MRI/CT classification and similarity clustering: 99.1% test accuracy (AUC 0.997).',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/mri-ctscan-image-classification.webp',
          link: 'https://erfanrasti.github.io/projects/mri-ctscan-image-classification/',
        },
        {
          title: 'Ecotourism Recommender System Based on Machine Learning',
          description:
            'Dec 2023 – Jan 2025 · As an advisor: Funk SVD matrix factorization with Bayesian Personalized Ranking to rank accommodations per user.',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/ecotourism-recommender-system.webp',
          link: 'https://erfanrasti.github.io/projects/ecotourism-recommender-system/',
        },
        {
          title: 'Face Recognition (MS-Celeb) & Detection',
          description:
            'Jan 2023 · A 1.7M-parameter depthwise-separable CNN with 92.2% test accuracy on 12 identities, plus separation-index analysis for DCNN compression.',
          imageUrl:
            'https://erfanrasti.github.io/images/projects/face-recognition.webp',
          link: 'https://erfanrasti.github.io/projects/face-recognition/',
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
    googleScholar: 'vzeTLoIAAAAJ', // the `user=` id from your Google Scholar profile URL
    orcid: '0009-0001-2809-813X',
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
    '5G-Advanced',
    'LTE-Advanced',
    'Cell-Free mMIMO',
    'RIS',
    'DSP',
    'Metasurface Design',
    'DRL (DQN, DDPG)',
    'Optimization',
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
    'PowerShell',
    'Technical Writing & Teaching',
  ],
  experiences: [
    {
      company: 'GeePs, Sorbonne Université',
      position: 'Research Intern: Acoustic Metasurface Inverse Design',
      from: 'Nov 2026',
      to: 'Present',
      companyLink: 'https://www.geeps.centralesupelec.fr/',
    },
    {
      company: 'AUT-Wireless Research Lab., Amirkabir University of Technology',
      position: 'Wireless Communication Engineer',
      from: 'Dec 2022',
      to: 'Jan 2026',
      companyLink: 'https://aut.ac.ir/en',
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
      degree: 'HS Diploma (Mathematics & Physics) · GPA 4.0/4',
      from: '2013',
      to: '2019',
    },
  ],
  highlights: {
    summary:
      'Telecommunication engineer and M.Sc. student at Sorbonne Université, applying deep reinforcement learning to 5G HetNets, Cell-Free Massive MIMO, and RIS & metasurfaces.',
    // Same "Selected Impact" numbers as erfanrasti.github.io
    stats: [
      { value: '~77%', label: 'Less 5G network energy than a GA benchmark' },
      { value: '~9 ms', label: 'Per AI decision, 200× faster than GA' },
      { value: '2 IEEE', label: 'Papers: IEEE TMC & IEEE IKT 2025' },
      { value: '39.4 dB', label: 'Metasurface focusing contrast' },
      { value: '4+ yrs', label: 'Wireless research: LTE-A, 5G, Cell-Free' },
      { value: '3+ yrs', label: 'Teaching DSP, CI & communications' },
      { value: '1,400+', label: 'GitHub contributions / year' },
      { value: '65+★', label: 'Open source, plus 8 upstream fixes' },
    ],
    interests: [
      'Wireless Communication',
      'Deep Neural Networks',
      'Reinforcement Learning',
      'RIS & Metasurfaces',
      'Mobile Computing',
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
      link: 'https://ieeexplore.ieee.org/abstract/document/11626723',
      description:
        'DRL-based user-centric energy saving for dynamic 5G HetNets, the conference companion to the IEEE TMC article.',
    },
    {
      title:
        'Self-Organizing Network Coordination: CRE, MRO, and eICIC Parameters Optimization — A Deep Reinforcement Learning Framework for Heterogeneous Networks',
      conferenceName: 'Manuscript in preparation',
      journalName: '',
      authors: 'Erfan Rasti, Mohammad Ali Arami, Abbas Mohammadi',
      link: 'https://erfanrasti.github.io/publications/son-drl-in-preparation/',
      description:
        'A DRL framework that jointly optimizes CRE, MRO and eICIC SON parameters in HetNets, based on my B.Sc. thesis.',
    },
    {
      title:
        'Arch Setup: A book about how to set up a custom operating system using Arch Linux',
      conferenceName: 'Book in preparation',
      journalName: '',
      authors: 'Erfan Rasti',
      link: 'https://erfanrasti.github.io/publications/arch-setup-book/',
      description:
        'A book on building a custom operating system with Arch Linux, based on my 13-chapter open-source setup guide.',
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
