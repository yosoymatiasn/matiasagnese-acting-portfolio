// Your editable content lives here. See README.md for photos and video instructions.
export const portfolio = {
  name: "Matias Agnese",
  role: "Actor",
  introduction:
    "A bilingual actor drawn to drama, thrillers, and roles where what goes unsaid matters.",
  location: "New York · Los Angeles",
  height: "6′4″",
  unionStatus: "SAG-AFTRA eligible",
  languages: "English · Spanish",
  email: "hello@matiasactor.com",
  navigation: [
    { label: "About", href: "/about" },
    { label: "Résumé", href: "/resume" },
  ],
  contactLink: { label: "Contact", href: "/contact" },
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/hiimmatias/" },
    {
      label: "Actors Access",
      href: "https://resumes.actorsaccess.com/matiasagnese",
    },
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
  // Leave src empty to show the placeholder reel. Add the real clip and its poster together.
  featuredScene: {
    title: "Law & Order: SVU",
    description: "Selected scene",
    src: "",
    poster: "",
    captions: "",
  },
  about: {
    lead: "Matias Agnese is a bilingual actor with a grounded screen presence and an instinct for emotionally precise work.",
    body: "Drawn to drama, thrillers, and characters whose inner lives speak louder than they do, he brings a thoughtful physicality and restrained intensity to the frame.",
  },
  representation: {
    company: "Step Forward Entertainment",
    contact: "Robert Blume",
    email: "stepforwardentertainment@gmail.com",
  },
  resumeUrl:
    "https://drive.google.com/file/d/1vK43d6_7ACLb88pxwAOukd64C1jZoSPo",
} as const;

export const castingDetails = [
  ["Based in", portfolio.location],
  ["Height", portfolio.height],
  ["Union status", portfolio.unionStatus],
  ["Languages", portfolio.languages],
] as const;

export const resume = {
  screenCredits: [
    ["Soils of Evil", "Carlos (Lead)", "Sundance / Betty Bennet"],
    ["And Just Like That", "Bartender (Featured)", "HBO Max"],
  ],
  otherCredits: [["The Glass Menagerie", "Jim O’Connor", "Patrick Page"]],
  training: [
    ["The Ken Studio", "Ken Schatz"],
    ["Atlantic Theater Company", "Naomi Livingstone"],
    ["Meisner International", "8 Week Intensive"],
    ["Speech and Dialect (IPA)", "Lester Thomas Shane"],
    ["TV & Film Scene Studies", "Sara Rogers"],
    ["Florida International University", "Acting in TV & Film"],
  ],
  skills: [
    "Fluent in Spanish",
    "Rock Climbing (Advanced)",
    "Sailing (Advanced)",
    "Basketball (Advanced)",
    "Passport",
    "Driver’s License",
  ],
} as const;
