import { portfolio, type PortfolioPhoto } from "./portfolio";

const [whiteTee, oliveJacket, darkCrewneck] = portfolio.heroImages;

export const headshotGallery = [
  oliveJacket,
  {
    src: "/portraits/matias-ma001.webp",
    downloadSrc: "/portraits/Approachable-Leading-Man--MA001--edited.jpg",
    alt: "Matias Agnese in an open jacket over a green T-shirt",
  },
  darkCrewneck,
  {
    src: "/portraits/matias-ma068.webp",
    downloadSrc: "/portraits/Theatrical-Leading-Man--MA068--edited.jpg",
    alt: "Matias Agnese leaning forward in a black sweater",
  },
  whiteTee,
  {
    src: "/portraits/matias-ma120.webp",
    downloadSrc:
      "/portraits/Lifestyle-Seated-Editorial--MA120--model--edited.jpg",
    alt: "Matias Agnese seated in a white T-shirt, leaning to one side",
  },
  {
    src: "/portraits/matias-ma159.webp",
    downloadSrc: "/portraits/Professional-Suit--MA159--edited.jpg",
    alt: "Matias Agnese facing the camera in a navy suit and tie",
  },
  {
    src: "/portraits/matias-ma164.webp",
    downloadSrc: "/portraits/Intense-Lawyer--MA164--edited.jpg",
    alt: "Matias Agnese with his head tilted in a navy suit and tie",
  },
  {
    src: "/portraits/matias-ma180.webp",
    downloadSrc:
      "/portraits/Analyst-Suit-and-Glasses--MA180--glasses--edited.jpg",
    alt: "Matias Agnese in black glasses and a navy suit",
  },
] satisfies readonly PortfolioPhoto[];
