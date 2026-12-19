export const EXCHANGE_RATE = 1400; // 1 USD = 1,400 RWF

export type HubId = "zaria" | "kcc" | "citycenter" | "kacyiru" | "intare" | "students";
export type Hub = { id: HubId; name: string; short: string };

export const hubs: Hub[] = [
  { id: "zaria", name: "Zaria Court & BK Arena (Remera)", short: "Zaria Court" },
  { id: "kcc", name: "Kigali Convention Centre (Kimihurura)", short: "KCC" },
  { id: "citycenter", name: "City Center / Serena & Marriott (Nyarugenge)", short: "City Center" },
  { id: "kacyiru", name: "Kacyiru Government & NGO District", short: "Kacyiru" },
  { id: "intare", name: "Intare Conference Arena (Rusororo)", short: "Intare Arena" },
  { id: "students", name: "Universities & Student Hubs (AUCA / UR / CMU-Africa)", short: "Student Hubs" },
];

export const profiles = ["Conference / Business", "NGO / Diplomatic", "Student / Researcher", "Tourist"];

export type Stay = {
  id: string; name: string; type: string; neighborhood: string;
  usd: number; wifi: string; img: string;
  minutes: Record<HubId, number>; // drive time to each hub
};

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export const stays: Stay[] = [
  { id: "s1", name: "Remera Court Suites", type: "Business hotel", neighborhood: "Remera", usd: 95, wifi: "100 Mbps Fiber", img: u("photo-1566073771259-6a8506099945"),
    minutes: { zaria: 4, kcc: 14, citycenter: 20, kacyiru: 15, intare: 18, students: 22 } },
  { id: "s2", name: "Gisimenti Serviced Apartments", type: "Serviced apartment", neighborhood: "Remera", usd: 70, wifi: "80 Mbps Fiber", img: u("photo-1522708323590-d24dbb6b0267"),
    minutes: { zaria: 6, kcc: 12, citycenter: 18, kacyiru: 13, intare: 20, students: 24 } },
  { id: "s3", name: "Kimihurura Convention Residence", type: "Executive hotel", neighborhood: "Kimihurura", usd: 140, wifi: "200 Mbps Fiber", img: u("photo-1551882547-ff40c63fe5fa"),
    minutes: { zaria: 14, kcc: 3, citycenter: 10, kacyiru: 8, intare: 28, students: 26 } },
  { id: "s4", name: "Lemigo Garden Lofts", type: "Serviced apartment", neighborhood: "Kimihurura", usd: 85, wifi: "100 Mbps Fiber", img: u("photo-1560448204-e02f11c3d0e2"),
    minutes: { zaria: 13, kcc: 6, citycenter: 11, kacyiru: 9, intare: 27, students: 25 } },
  { id: "s5", name: "Kiyovu Heritage Hotel", type: "Boutique hotel", neighborhood: "Kiyovu, Nyarugenge", usd: 160, wifi: "150 Mbps Fiber", img: u("photo-1542314831-068cd1dbfeeb"),
    minutes: { zaria: 20, kcc: 9, citycenter: 4, kacyiru: 10, intare: 32, students: 30 } },
  { id: "s6", name: "Nyarugenge Plaza Residences", type: "Serviced apartment", neighborhood: "Nyarugenge", usd: 75, wifi: "60 Mbps Fiber", img: u("photo-1564013799919-ab600027ffc6"),
    minutes: { zaria: 22, kcc: 12, citycenter: 5, kacyiru: 14, intare: 34, students: 32 } },
  { id: "s7", name: "Kacyiru Diplomat Suites", type: "Executive apartment", neighborhood: "Kacyiru", usd: 120, wifi: "150 Mbps Fiber", img: u("photo-1618773928121-c32242e63f39"),
    minutes: { zaria: 15, kcc: 8, citycenter: 10, kacyiru: 3, intare: 30, students: 22 } },
  { id: "s8", name: "Masoro Scholars Lodge", type: "Guesthouse", neighborhood: "Masoro", usd: 45, wifi: "50 Mbps Fiber", img: u("photo-1578683010236-d716f9a3f461"),
    minutes: { zaria: 22, kcc: 26, citycenter: 34, kacyiru: 28, intare: 18, students: 6 } },
];

export type TransportId = "pickup" | "daily" | "selfdrive" | "none";
export const transport: { id: TransportId; name: string; desc: string; usd: number; perDay: boolean }[] = [
  { id: "pickup", name: "Airport Pickup & Drop-off Only", desc: "Meet at arrivals, return to KGL on departure.", usd: 35, perDay: false },
  { id: "daily", name: "Dedicated Daily Car + Vetted Driver", desc: "English-speaking driver on call all day.", usd: 65, perDay: true },
  { id: "selfdrive", name: "Self-Drive 4x4 SUV Rental", desc: "Insured SUV, delivered to your stay.", usd: 55, perDay: true },
  { id: "none", name: "No Transport Needed", desc: "Arrange your own movement.", usd: 0, perDay: false },
];

export const addons = [
  { id: "sim", name: "Pre-Registered SIM + 20GB + Mobile Money Setup", desc: "MTN or Airtel, waiting at the airport.", usd: 15 },
  { id: "meet", name: "Fast-Track Airport Meet & Greet", desc: "Name board and assisted immigration queue.", usd: 20 },
];

export const flightLinks = [
  { name: "Skyscanner", url: "https://www.skyscanner.net/routes/to/kgl/kigali-international-airport.html" },
  { name: "Google Flights", url: "https://www.google.com/travel/flights?q=flights%20to%20KGL" },
  { name: "Kayak", url: "https://www.kayak.com/flights/to-KGL" },
];
