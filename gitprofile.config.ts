// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'pierrehouedry', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/',
  projects: {
    github: {
      display: false, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['pierrehouedry/BiomeSampler','pierrehouedry/DifferentiableHyperbolicity','pierrehouedry/FastCDTW'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [

      ],
    },
  },
  seo: {
    title: 'Pierre Houedry',
    description:
      'Postdoctoral researcher at Inria Rennes working on graph machine learning, optimal transport and geometric learning.',
    imageURL: 'https://pierrehouedry.github.io/avatar.jpg',
  },
  social: {
    linkedin: 'pierre-houedry',
    twitter: '',
    mastodon: '',
    facebook: '',
    instagram: '',
    youtube: '', // example: 'pewdiepie'
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    skype: '',
    telegram: '',
    website: '',
    phone: '',
    email: 'pierre.houedry@irisa.fr',
  },
  resume: {
    fileUrl:
      '', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
  'Optimal Transport', 'Geometric Learning', 'Algebraic Geometry', 'Graph Machine Learning',
  ],
  experiences: [
    {
      company: 'Inria Rennes',
      position: 'Postdoc',
      from: '2025',
      to: 'now',
      companyLink: '',
    },
    {
      company: 'IRISA Vannes',
      position: 'Postdoc',
      from: '2024',
      to: '2025',
      companyLink: '',
    },
    {
      company: 'Univ. Rennes',
      position: 'Research engineer',
      from: '2023',
      to: '2024',
      companyLink: '',
    }
  ],
  certifications: [

  ],
  educations: [
    {
      institution: 'Univ. Caen Normandie',
      degree: 'PhD, Mathematics',
      from: '2020',
      to: '2023',
    },
    {
      institution: 'ENS Rennes',
      degree: 'MSc, Mathematics',
      from: '2016',
      to: '2019',
    },
  ],
  hero: {
    headline: 'Postdoctoral researcher · Inria Rennes',
    tagline:
      'I work on graph machine learning, optimal transport and geometric learning, after a PhD on p-adic cohomology.',
    photo: '/avatar.jpg',
    location: 'Rennes, France',
    contactLine: 'Curious about anything — let’s chat.',
  },
  about: {
    title: 'About',
    descriptionHtml:
      '<p>I am a postdoctoral researcher at Inria Rennes working with <a href="https://tvayer.github.io" target="_blank" rel="noopener noreferrer">Titouan Vayer</a>. Before that, I was a postdoc in the OBELIX team at IRISA Vannes with <a href="https://ncourty.github.io" target="_blank" rel="noopener noreferrer">Nicolas Courty</a>.</p><p>I received my PhD in Mathematics from the University of Caen Normandie in 2023, advised by <a href="https://www.bernardlestum.com" target="_blank" rel="noopener noreferrer">Bernard Le Stum</a> and <a href="https://poineau.users.lmno.cnrs.fr" target="_blank" rel="noopener noreferrer">Jérôme Poineau</a>, on twisted differential operators in several variables and their applications to p-adic cohomology.</p>',
  },
  publications: [
{
  title: 'Fast Gradient-Based Approximation of Continuous Dynamic Time Warping',
  type: 'preprint',
  linkLabel: 'arXiv',
  journalName: 'arXiv',
  authors: 'Pierre Houedry, Romain Tavenard, Nicolas Courty, Romaric Gaudel',
  link: 'https://arxiv.org/abs/2610.13129',
  codeUrl: 'https://github.com/pierrehouedry/FastCDTW',
  year: '2026',
  description:
    'A GPU-friendly approximate solver for Continuous DTW, with exact closed-form gradients for piecewise-linear warpings and an unbiased Monte Carlo estimator for smooth ones.',
},
  {
  title: 'Spherical Harmonic Optimal Transport: Application to Climate Models Comparisons',
  type: 'preprint',
  linkLabel: 'arXiv',
  journalName: 'arXiv',
  authors: 'Pierre Houedry, Iskander Legheraba, Léo Buecher, Nicolas Courty',
  link: 'https://arxiv.org/abs/2605.18389',
  year: '2026',
  description:
    'A fast spherical Sinkhorn algorithm exploiting harmonic analysis on the 2-sphere, with theoretical guarantees and applications to climate model evaluation.',
},
{
  title: 'Regularized LSTM models for cleaning multivariate time series from low-cost sensors for pollen detection in the air',
  type: 'journal',
  linkLabel: 'Paper',
  journalName: 'Stochastic Environmental Research and Risk Assessment',
  authors: 'M’Hammed Oudrane, Pierre Houedry, Valérie Monbet, Johann Lauthier, Houssam Al Azari',
  link: 'https://link.springer.com/article/10.1007/s00477-026-03270-7',
  year: '2026',
  description:
'A reference-regularized LSTM autoencoder framework for anomaly correction in multivariate low-cost pollen-sensor time series.'
},
{
  title: 'Bridging Arbitrary and Tree Metrics via Differentiable Gromov Hyperbolicity',
  type: 'conference',
  linkLabel: 'arXiv',
  conferenceName: 'NeurIPS 2025',
  authors: 'Pierre Houedry, Nicolas Courty, Florestan Martin-Baillon, Laetitia Chapel, Titouan Vayer',
  link: 'https://arxiv.org/abs/2505.21073',
  codeUrl: 'https://github.com/pierrehouedry/DifferentiableHyperbolicity',
  year: '2025',
  description:
    'DeltaZero: a differentiable method to approximate metric spaces with tree metrics using smooth δ-hyperbolicity.',
},
{
  title: 'A conceptual framework for revealing minor bacterial signals in microbiome data through guided data transformation',
  type: 'journal',
  linkLabel: 'Paper',
  journalName: 'Methods in Ecology and Evolution',
  authors: 'David Martin, Pierre Houedry, Frédéric Derbré, Valérie Monbet',
  link: 'https://besjournals.onlinelibrary.wiley.com/doi/full/10.1111/2041-210x.70223',
  codeUrl: 'https://github.com/pierrehouedry/BiomeSampler',
  year: '2025',
  description:
    'A data transformation that downweights dominant gut bacteria to better reveal minor signals linked to host health and improve machine learning analyses.',
},
{
  title: 'Twisted calculus in several variables',
  type: 'journal',
  linkLabel: 'arXiv',
  journalName: 'Tokyo Journal of Mathematics, vol. 49, no. 2 (to appear)',
  authors: 'Pierre Houedry',
  link: 'https://arxiv.org/abs/2309.13277',
  year: '2024',
  description:
    'New notions and a formal framework for twisted differential operators in several variables.',
},
  ],
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: {
    id: '',
    snippetVersion: 6,
  },
  themeConfig: {
    defaultTheme: 'winter',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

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
      'procyon',
    ],

    // Custom theme, applied to `procyon` theme
    customTheme: {
      primary: '#fc055b',
      secondary: '#219aaf',
      accent: '#e8d03a',
      neutral: '#2A2730',
      'base-100': '#E3E3ED',
      '--rounded-box': '3rem',
      '--rounded-btn': '3rem',
    },
  },

  // Optional Footer. Supports plain text or HTML.

  enablePWA: true,
};

export default CONFIG;
