// Your editable content lives here. See README.md for photos and video instructions.
export type PortfolioPhoto = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  position?: string;
  downloadSrc?: string;
};

const actorsAccess = {
  label: "Actors Access",
  href: "https://resumes.actorsaccess.com/matiasagnese",
};

const svu = {
  title: "Law & Order: SVU",
  episode: "Untouchable",
  season: "Season 28, Episode 7",
  role: "Gino",
  company: "NBC / Wolf Entertainment",
  episodeUrl:
    "https://tv.apple.com/us/episode/untouchable/umc.cmc.b1yml7mikesy0mql7ivp1r5e?showId=umc.cmc.172avp74w4r2h59qogn39svn1",
};
export const portfolio = {
  name: "Matias Agnese",
  role: "Actor",
  introduction: "",
  location: "Brooklyn, New York",
  height: "6′4″",
  unionStatus: "SAG-AFTRA eligible",
  languages: "English · Spanish (Argentina)",
  navigation: [
    { label: "About", href: "/about" },
    { label: "Reel", href: "/reel" },
    { label: "Photos", href: "/photos" },
    { label: "Résumé", href: "/resume" },
  ],
  contactLink: { label: "Contact", href: "/contact" },
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/hiimmatias/" },
    actorsAccess,
    { label: "IMDb", href: "https://www.imdb.com/name/nm10189487/" },
  ],
  heroImages: [
    {
      src: "/portraits/casual-commercial.webp",
      heroSrc: "/portraits/casual-commercial-extended.webp",
      downloadSrc: "/portraits/casual-commercial.jpg",
      position: "47% 15%",
      alt: "Matias Agnese smiling in a white T-shirt",
    },
    {
      src: "/portraits/rugged-action.webp",
      downloadSrc: "/portraits/rugged-action.jpg",
      position: "45% 18%",
      alt: "Matias Agnese in an olive jacket against a blue background",
    },
    {
      src: "/portraits/startup-lead.webp",
      downloadSrc: "/portraits/startup-lead.jpg",
      position: "53% 15%",
      alt: "Matias Agnese in a dark crewneck against a blue background",
    },
  ],
  productionStills: [
    {
      project: svu.title,
      photos: [
        {
          src: "/stills/svu-gino-2.webp",
          alt: "Matias Agnese as Gino looking to the right beneath a chandelier",
          width: 1920,
          height: 1080,
        },
        {
          src: "/stills/svu-gino-1.webp",
          alt: "Matias Agnese as Gino speaking to another man in a dimly lit room",
          width: 1920,
          height: 1080,
        },
        {
          src: "/stills/svu-gino-3.webp",
          alt: "Wide shot of Matias Agnese as Gino standing with three men in a dimly lit room",
          width: 1920,
          height: 1080,
        },
      ],
    },
  ] satisfies { project: string; photos: PortfolioPhoto[] }[],
  // Leave src empty while waiting for the SVU scene. Add its poster and captions with the clip.
  featuredScene: {
    ...svu,
    src: "/reel/matias-svu.mp4",
    poster: "/reel/matias-svu-cover.jpg",
    captions: "",
    endCard: {
      invitation: "Let’s make the next one longer.",
      note: "We filmed a bit where Bruno and Griffin wrestle me to the floor and Benson points a gun at my head. It got cut, so I’m asking my New York accent to carry the whole reel. :)",
    },
  },
  about: {
    lead: "Matias Agnese is a bilingual actor based in Brooklyn, New York.",
    paragraphs: [
      "Born in Virginia and raised primarily in South Florida, Matias spent part of his childhood in Argentina, where his father's family has roots. He discovered acting while studying computer science at Florida International University and moved to New York after graduating to pursue film and television.",
      "He recently appeared as Gino in the episode “Untouchable” of NBC’s Law & Order: SVU. He has trained with Ken Schatz, studied Meisner technique with Steven Ditmyer, and completed Practical Aesthetics training at Atlantic Theater Company.",
      "Matias is drawn to the emotional honesty of films like Marriage Story and Past Lives and the immersive storytelling of 1917. His dream stage roles include Chris Keller in Arthur Miller’s All My Sons and, in a world where he could sing the part, the Phantom in The Phantom of the Opera.",
    ],
  },
  email: "hello@matiasactor.com",
  representation: {
    company: "Step Forward Entertainment",
    contact: "Robert R. Blume",
    email: "stepforwardentertainment@gmail.com",
    website: "https://stepforwardentertainment.com/",
    phones: [
      { label: "New York", number: "(212) 354-5124", href: "tel:+12123545124" },
      {
        label: "Los Angeles",
        number: "(310) 927-0318",
        href: "tel:+13109270318",
      },
    ],
  },
  actorsAccess,
} as const;

export const castingDetails = [
  ["Based in", portfolio.location],
  ["Height", portfolio.height],
  ["Union status", portfolio.unionStatus],
  ["Languages", portfolio.languages],
] as const;

export const resume = {
  screenCredits: [
    [svu.title, svu.role, svu.company],
    ["Soils of Evil", "Carlos", "Dir. Betty Bennett"],
  ],
  training: [
    ["The Ken Studio", "Ken Schatz"],
    ["Meisner International", "Steven Ditmyer · 8-week intensive"],
    ["TV & Film Scene Studies", "Sara Rogers"],
    ["Florida International University", "Acting in TV & Film"],
  ],
  skills: [
    "Fluent in Spanish",
    "Rock Climbing (Advanced)",
    "Sailing (Advanced)",
    "Basketball (Advanced)",
    "Boxing",
    "Swimming",
    "General American, New York, Southern, RP, Irish and Australian accents",
    "Passport",
    "Driver’s License",
  ],
} as const;
