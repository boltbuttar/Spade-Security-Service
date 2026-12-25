// Single source of truth for client-specific details.
// Contact fields left empty are hidden on the site, so no made-up phone number or address can go live.
export const site = {
  name: "Spade Security",
  tagline: "Unarmed security, 24/7/365",
  description:
    "Unarmed security guards for homes, events, construction sites, retail, commercial buildings and institutions. Available 24/7/365.",
  phone: "", // TODO client: e.g. "+1 416 000 0000"
  email: "", // TODO client: public email address
  address: "", // TODO client
  licence: "", // TODO client: Ontario security agency licence number
  nav: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/#about" },
    { label: "Areas", href: "/#areas" },
    { label: "Hiring", href: "/careers" },
  ],
  heroVideo: "/media/hero-720.mp4",
  heroPoster: "/media/hero-poster.jpg",
  whatWeDo: {
    label: "What we do",
    heading: "Trained people, in uniform, where you need them.",
    text: "Spade Security provides unarmed guards for private clients, businesses and public institutions. Tell us what you need covered and we will call you to work out the details.",
    panels: [
      { word: "Protect", bg: "#b9bac3", img: "/media/guards/residence.jpg", alt: "Security guard walking with an older couple outside their home" },
      { word: "Patrol", bg: "#f6f7fa", img: "/media/brand/suv-right.jpg", alt: "White Spade Security patrol SUV" },
      { word: "Respond", bg: "#8f909b", img: "/media/guards/construction.jpg", alt: "Guard with a flashlight checking a construction site at night" },
    ],
  },
  // focus: which part of a wide photo stays visible in the tall frame
  polaroids: [
    { caption: "Night shift", img: "/media/guards/office.jpg", x: 3, y: 8, r: -8, s: 0.85 },
    { caption: "Site check", img: "/media/guards/construction.jpg", focus: "12% 50%", x: 38, y: 2, r: 5, s: 1.0 },
    { caption: "In uniform", img: "/media/brand/uniform-front.jpg", x: 75, y: 8, r: 8, s: 0.8 },
    { caption: "On patrol", img: "/media/brand/suv-left.jpg", x: 3, y: 60, r: 6, s: 1.1 },
    { caption: "Front gate", img: "/media/guards/gate.jpg", focus: "66% 50%", x: 40, y: 70, r: -6, s: 0.9 },
    { caption: "Event day", img: "/media/guards/concert.jpg", focus: "32% 50%", x: 76, y: 58, r: -9, s: 1.0 },
  ],
  stickers: ["24/7", "365", "Unarmed", "On call", "Uniformed"],
  stats: [
    { value: 24, suffix: "/7", label: "Guards available" },
    { value: 365, suffix: "", label: "Days a year" },
    { value: 9, suffix: "", label: "Security services" },
    { value: 100, suffix: "%", label: "Unarmed" },
  ],
  values: ["Present", "Alert", "Calm", "Reliable"],
  // TODO client: confirm the cities covered.
  areas: ["Toronto", "Mississauga", "Brampton", "Vaughan", "Markham", "Hamilton", "Ottawa", "London"],
};
