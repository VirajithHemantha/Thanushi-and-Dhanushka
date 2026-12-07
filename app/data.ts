// All invitation content lives here — edit this file to personalise the template.

export const C = {
  bg: "#FBF8F1",
  ink: "#3A4039",
  green: "#4A6151",
  greenDark: "#2F4137",
  greenMid: "#587261",
  greenDeep: "#3E5341",
  sage: "#8FA58B",
  gold: "#C7A24B",
  goldLight: "#D8BE84",
  muted: "#79817A",
  card: "#FFFDF8",
  cream: "#F6EFDD",
};

export const F = {
  body: 'var(--font-sn-body), "Cormorant Garamond", Georgia, serif',
  script: 'var(--font-mea), "Mea Culpa", cursive',
  sans: 'var(--font-montserrat), "Montserrat", sans-serif',
  deco: 'var(--font-cinzel-decorative), "Cinzel Decorative", serif',
  serif: 'var(--font-serif), "Playfair Display", serif',
  marcellus: 'var(--font-marcellus), "Marcellus", serif',
};

export const invitation = {
  bride: "Tharushi",
  groom: "Dhanushka",
  initials: ["T", "D"] as const,
  parents: {
    bride: "Mr. E. D. Jayasekara & Mrs. E. K. A. D. Priyadarshani",
    groom: "Mr. U. Sisira Perera & Mrs. J. Greta Padmini",
  },
  // ISO date-time with Sri Lanka offset — drives the countdown & calendar links
  // NOTE: the printed card says "Monday, January 18, 2026", but 18 Jan 2026 is a Sunday
  // (and already past); Monday the 18th of January is in 2027.
  weddingStart: "2027-01-18T09:30:00+05:30",
  weddingEnd: "2027-01-18T16:00:00+05:30",
  dateLong: "Monday, January 18, 2027",
  dateShort: "18 . 01 . 27",
  rsvpBy: "RSVP — regrets only",
  rsvpContact: {
    name: "Tharushi",
    phones: ["076 151 3244", "075 087 1871"],
  },
  maxGuests: 4,

  // Photos (set to null to show the "Your photo" placeholder)
  heroPhoto: "/photos/couple-standing.webp" as string | null,
  storyPhoto: "/photos/couple-closeup.webp" as string | null,
  footerPhoto: "/photos/couple-standing.webp" as string | null,

  events: [
    { icon: "utensils", title: "WEDDING CELEBRATION", time: "9:30 AM – 4:00 PM", place: "Hotel Royal Grand Paradise, Kelaniya", detail: "Join us for a day of love, laughter and celebration" },
    { icon: "rings", title: "PORUWA CEREMONY", time: "10:41 AM", place: "Hotel Royal Grand Paradise, Kelaniya", detail: "Traditional Poruwa ceremony at the auspicious time" },
  ],

  dressCode: {
    title: "Formal / Traditional",
    text: "Sarees, osariyas and suits in soft sage, olive green, ivory or gold would be lovely.",
    palette: ["#4A6151", "#8FA58B", "#F8F3EA", "#D8BE84", "#C7A24B"],
  },

  venue: {
    name: "Hotel Royal Grand Paradise",
    address: "Kelaniya, Sri Lanka",
  },
};
