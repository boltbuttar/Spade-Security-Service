export interface Service {
  slug: string;
  title: string;
  summary: string;
  covers: string[];
  img: string;
  /** Slug of the main service this one belongs to. */
  parent?: string;
}

/** The nine services from the client's list, plus a page for each option inside Private and Commercial. */
export const services: Service[] = [
  {
    slug: "private-security",
    title: "Private Security",
    summary: "Unarmed guards for you, your home and your private gatherings.",
    covers: ["Personal security", "Residential security", "Weddings, baby showers and funerals", "Large private gatherings"],
    img: "/media/guards/residence.jpg",
  },
  {
    slug: "commercial-security",
    title: "Commercial Security",
    summary: "Unarmed guards for businesses, condo and apartment buildings, and commercial events.",
    covers: ["Personal security for staff and executives", "Condo and apartment buildings", "Business premises", "Commercial events"],
    img: "/media/guards/office.jpg",
  },
  {
    slug: "construction-site-security",
    title: "Construction Site Security",
    summary: "Guards who watch your site, equipment and materials, day or night.",
    covers: ["Overnight and weekend site watch", "Gate and visitor control", "Equipment and materials", "Site patrols"],
    img: "/media/guards/construction.jpg",
  },
  {
    slug: "mall-security",
    title: "Mall Security",
    summary: "A visible, approachable guard presence for shopping centres.",
    covers: ["Common areas and entrances", "Parking areas", "Help for shoppers and tenants", "Opening and closing"],
    img: "/media/guards/mall.jpg",
  },
  {
    slug: "retail-security",
    title: "Retail Security",
    summary: "Guards who help protect your store, staff and customers.",
    covers: ["Store entrances", "Sales floor presence", "Busy seasons and sales", "Opening and closing"],
    img: "/media/guards/retail.jpg",
  },
  {
    slug: "on-call-security",
    title: "On-Call Security",
    summary: "Guards when you need them, without a long-term arrangement.",
    covers: ["Short-notice cover", "One-off shifts", "Cover for absent guards", "Nights, weekends and holidays"],
    img: "/media/brand/suv-left.jpg",
  },
  {
    slug: "atm-bank-cash-security",
    title: "ATM, Bank & Cash Security",
    summary: "Unarmed security for ATMs, bank branches and cash management.",
    covers: ["Bank branches", "ATM locations", "Cash management", "Opening and closing"],
    img: "/media/guards/bank.jpg",
  },
  {
    slug: "event-security",
    title: "Event Security",
    summary: "Guards for events of any size, private or public.",
    covers: ["Entrances and guest lists", "Crowd management", "Parking areas", "Set-up and closing"],
    img: "/media/guards/concert.jpg",
  },
  {
    slug: "institutional-security",
    title: "Institutional Security",
    summary: "Guards for hospitals, schools, universities, old age homes and other private and public institutions.",
    covers: ["Hospitals", "Schools and universities", "Old age homes", "Other private and public institutions"],
    img: "/media/guards/hospital.jpg",
  },
  {
    slug: "private-personal-security",
    parent: "private-security",
    title: "Private Personal Security",
    summary: "An unarmed guard to accompany you or your family.",
    covers: ["Individuals and families", "Appointments and outings", "Travel around the city", "Short or ongoing cover"],
    img: "/media/guards/residence.jpg",
  },
  {
    slug: "private-residential-security",
    parent: "private-security",
    title: "Private Residential Security",
    summary: "Unarmed guards for your house and property.",
    covers: ["Houses and estates", "Gates and driveways", "Cover while you are away", "Overnight presence"],
    img: "/media/guards/gate.jpg",
  },
  {
    slug: "private-event-security",
    parent: "private-security",
    title: "Private Event Security",
    summary: "Discreet guards for family occasions and private gatherings.",
    covers: ["Marriage ceremonies", "Baby showers", "Funeral ceremonies", "Large private gatherings"],
    img: "/media/guards/wedding.jpg",
  },
  {
    slug: "commercial-personal-security",
    parent: "commercial-security",
    title: "Commercial Personal Security",
    summary: "Unarmed personal security for executives, staff and business guests.",
    covers: ["Executives and staff", "Business guests", "Meetings and site visits", "Short or ongoing cover"],
    img: "/media/guards/office.jpg",
  },
  {
    slug: "commercial-residential-security",
    parent: "commercial-security",
    title: "Condo & Apartment Security",
    summary: "Commercial residential security for condo and apartment buildings.",
    covers: ["Condo buildings", "Apartment buildings", "Lobbies and entrances", "Parking garages"],
    img: "/media/guards/condo.jpg",
  },
  {
    slug: "commercial-business-security",
    parent: "commercial-security",
    title: "Business Security",
    summary: "Unarmed guards for offices, warehouses and other business premises.",
    covers: ["Offices", "Warehouses and yards", "Reception and entrances", "After-hours cover"],
    img: "/media/guards/warehouse.jpg",
  },
  {
    slug: "commercial-event-security",
    parent: "commercial-security",
    title: "Commercial Event Security",
    summary: "Guards for business events, concerts, night clubs and large commercial gatherings.",
    covers: ["Business events", "Music concerts", "Night clubs and parties", "Large commercial gatherings"],
    img: "/media/guards/concert.jpg",
  },
];

export const mainServices = services.filter((s) => !s.parent);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const subServices = (slug: string) => services.filter((s) => s.parent === slug);
