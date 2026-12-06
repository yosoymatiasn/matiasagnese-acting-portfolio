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
  episodeUrl: "https://tv.apple.com/us/episode/untouchable/umc.cmc.b1yml7mikesy0mql7ivp1r5e?showId=umc.cmc.172avp74w4r2h59qogn39svn1",
};
export const portfolio = {
  name: "Matias Agnese",
  role: "Actor",
  introduction:
    "A bilingual actor drawn to drama, thrillers, and roles where what goes unsaid matters.",
  location: "Brooklyn, New York",
  height: "6′4″",
  unionStatus: "SAG-AFTRA eligible",
  languages: "English · Spanish (Argentina)",
  email: "hello@matiasactor.com",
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
      label: "Commercial",
      src: "/portraits/casual-commercial.webp",
      heroSrc: "/portraits/casual-commercial-extended.webp",
      downloadSrc: "/portraits/casual-commercial.jpg",
      position: "47% 15%",
      alt: "Matias Agnese smiling in a white T-shirt",
    },
    {
      label: "Rugged Action",
      src: "/portraits/rugged-action.webp",
      downloadSrc: "/portraits/rugged-action.jpg",
      position: "45% 18%",
      alt: "Matias Agnese in an olive jacket against a blue background",
    },
    {
      label: "Startup Lead",
      src: "/portraits/startup-lead.webp",
      downloadSrc: "/portraits/startup-lead.jpg",
      position: "53% 15%",
      alt: "Matias Agnese in a dark crewneck against a blue background",
    },
  ],
  // Add cleared stills here with their actual dimensions, alt text, and an optional downloadSrc.
  productionStills: [] as PortfolioPhoto[],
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
    lead: "Matias Agnese is a bilingual actor based in Brooklyn, New York, working in English and Argentine Spanish.",
    paragraphs: [
      "Born in Fairfax, Virginia, Matias grew up mostly in Fort Lauderdale and spent part of his childhood in Argentina, where his family has roots. He found acting while earning a computer science degree at Florida International University and moved to New York after graduation to pursue film and television.",
      "He plays Gino in “Untouchable,” an episode of NBC’s Law & Order: SVU, and Carlos in the independent film Soils of Evil. His other screen credits include Hellhound, And Just Like That…, and From NY, I Love You.",
      "Onstage, he has played Jim O’Connor in The Glass Menagerie, George Gibbs in Our Town, and Chris Keller in All My Sons. He has studied scene work with Ken Schatz, Meisner technique with Steven Ditmyer, and Practical Aesthetics at Atlantic Theater Company.",
      "He’s drawn to drama and thrillers, especially scenes where what a character leaves unsaid changes the whole exchange.",
    ],
  },
  representation: {
    company: "Step Forward Entertainment",
    contact: "Robert R. Blume",
    email: "stepforwardentertainment@gmail.com",
    website: "https://stepforwardentertainment.com/",
    phones: [
      { label: "New York", number: "(212) 354-5124", href: "tel:+12123545124" },
      { label: "Los Angeles", number: "(310) 927-0318", href: "tel:+13109270318" },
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
    ["Hellhound", "Soldier Zombie Murphy", "Showdown Productions"],
    ["And Just Like That…", "Bartender", "HBO Max"],
    ["Soils of Evil", "Carlos", "Dir. Betty Bennett"],
    ["From NY, I Love You", "Jennifer’s Husband", "C&I Films"],
  ],
  stageCredits: [
    ["The Glass Menagerie", "Jim O’Connor", "Muse Center for the Arts"],
    ["Our Town", "George Gibbs", "Caldwell Theater Company"],
    ["Look Homeward, Angel", "Luke Gant", "Caldwell Theater Company"],
    ["All My Sons", "Chris Keller", "FIU / Michael Yawney"],
  ],
  training: [
    ["The Ken Studio", "Ken Schatz"],
    ["Atlantic Theater Company", "Naomi Livingstone"],
    ["Meisner International", "Steven Ditmyer · 8-week intensive"],
    ["Speech and Dialect (IPA)", "Lester Thomas Shane"],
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
