// gitprofile.config.ts

const BASE = '/';

const CONFIG = {
  github: {
    username: 'D4n1eii', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: BASE,
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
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
        projects: ['arifszn/gitprofile', 'arifszn/pandora'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'Slime Slayer',
          description:
            'Small and simple game built with TypeScript and Three.js',
         imageUrl: '/images/slimeslayer.png',
          link:
            'https://github.com/D4n1eii/Computer-Graphics-With-Three-Js',
        },
      ],
    },
  },
  seo: { title: 'Daniel Andrade', description: 'Portfolio', imageURL: '' },
  social: {
    udemy: 'daniel-andrade-martins-2',
    website: 'https://d4n1eii.github.io/',
    phone: '+351 924 490 396',
    email: 'daniel.andrade.martinsdd123bse@gmail.com',
    linkedin: 'daniel-martins-3046723b4',
    linktree: 'https://linktr.ee/d4n1eii',
    mastodon: 'd4n1eii@mastodon.social',
    itchio: 'https://d4n1eii.itch.io/',
    airwiggles: 'https://www.airwiggles.com/u/0a884372',
  },
  resume: {
    fileUrl: 'resume.pdf',
  },
  skills: [
    'C++',
    'Unity',
    'C#',
    '2D Game Dev',
    'Python',
    'Java',
    'JavaScript',
    'SQL',
    'Git',
    'Github',
    

  ],
  experiences: [],
  certifications: [],
  educations: [
    {
      institution: 'Universidade de Aveiro',
      degree: 'Bachelors in Informatics Engineering',
      from: '2023',
      to: '2026',
    },
  ],
  publications: [],
  // Display articles from your medium or dev account. (Optional)
  // blog: {
  //   source: 'dev', // medium | dev
  //   username: 'arifszn', // to hide blog section, keep it empty
  //   limit: 2, // How many articles to display. Max is 10.
  // },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'dark',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'dark',
      'night',
      'light',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Made with <a 
    class="text-primary" 
    href="https://github.com/arifszn/gitprofile"
    target="_blank"
    rel="noreferrer"
  >GitProfile</a> and ❤️
  <br />
  Template created by 
  <a 
    class="text-primary" 
    href="https://github.com/arifszn"
    target="_blank"
    rel="noreferrer"
  >arifszn</a>`,
  enablePWA: false,
};

export default CONFIG;
