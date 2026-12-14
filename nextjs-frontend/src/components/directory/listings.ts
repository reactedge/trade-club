import { Hammer, House, PaintRoller, Trees, Wrench, Zap } from "lucide-react";

export const listings = [
  {
    trade: "Plumbers",
    icon: Wrench,
    name: "Finch Plumbing",
    services: "Bathrooms, kitchens, boilers and central heating",
    url: "https://www.finch.limited/",
  },
  {
    trade: "Electricians",
    icon: Zap,
    name: "NCD Electrical",
    services: "Rewiring, sockets, lighting and electrical fault finding",
    url: "https://www.ncdelectrical.com/",
  },
  {
    trade: "Carpenters",
    icon: Hammer,
    name: "Poole Outbuildings & Carpentry Services",
    services: "Custom outbuildings, carpentry and woodwork",
    url: "https://www.pooleoutbuildings.co.uk/",
  },
  {
    trade: "Roofers",
    icon: House,
    name: "S Miller Roofing",
    services: "Pitched roofs, slating, tiling and leadwork",
    url: "https://www.rooferspoole.co.uk/",
  },
  {
    trade: "Decorators",
    keywords: "painter",
    icon: PaintRoller,
    name: "PM Decorating",
    services: "Painting, spray finishes and dustless sanding",
    url: "https://pmdecorating.com/",
  },
  {
    trade: "Landscapers",
    keywords: "landscaping gardener",
    icon: Trees,
    name: "SW Gardening",
    services: "Garden design, patios, paving, fencing and decking",
    url: "https://swgardening.co.uk/",
  },
];
