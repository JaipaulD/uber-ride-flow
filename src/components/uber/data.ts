/** Pure data + fare-split rules shared by the static sketches and the interactive prototype. */

export type RideId = "x" | "comfort" | "xl";

export type Ride = {
  id: RideId;
  name: string;
  seats: number;
  eta: string;
  price: number;
  tag?: string;
};

export const RIDES: Ride[] = [
  { id: "x", name: "UberX", seats: 4, eta: "12:09 · 5 min away", price: 45.12, tag: "Faster" },
  { id: "comfort", name: "Comfort", seats: 4, eta: "12:11 · 7 min away", price: 58.4 },
  { id: "xl", name: "UberXL", seats: 6, eta: "12:13 · 9 min away", price: 71.25 },
];

export type Contact = {
  id: string;
  name: string;
  first: string;
  initials: string;
  tone: 1 | 2 | 3;
  sub: string;
};

export const CONTACTS: Contact[] = [
  { id: "maya", name: "Maya Chen", first: "Maya", initials: "MC", tone: 2, sub: "Split 4 rides with you" },
  { id: "jordan", name: "Jordan Patel", first: "Jordan", initials: "JP", tone: 3, sub: "Split 1 ride with you" },
  { id: "sam", name: "Sam Lee", first: "Sam", initials: "SL", tone: 1, sub: "+1 604-555-0142" },
  { id: "priya", name: "Priya Gill", first: "Priya", initials: "PG", tone: 2, sub: "+1 778-555-0199" },
];

export type InviteStatus = "waiting" | "accepted" | "declined";
export type Invitee = { contact: Contact; status: InviteStatus };

export const money = (n: number) => `CA$${n.toFixed(2)}`;

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Equal split between the organizer and everyone invited.
 * The organizer covers every share that isn't accepted (waiting or declined).
 */
export function splitFare(total: number, statuses: InviteStatus[]) {
  const people = statuses.length + 1;
  const share = round2(total / people);
  const accepted = statuses.filter((s) => s === "accepted").length;
  const waiting = statuses.filter((s) => s === "waiting").length;
  const maxCharge = round2(total - share * accepted);
  const bestCase = round2(total - share * statuses.length);
  return { people, share, accepted, waiting, maxCharge, bestCase };
}

export function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
