// Shared constants; safe to import from client components.

export const ACCENTS = {
  violet: "#7c3aed",
  coral: "#f0603c",
  mint: "#0fa47a",
  sky: "#0b8fd6",
  amber: "#e59a0b",
  pink: "#e1468f",
};

export const accentColor = (key) => ACCENTS[key] ?? ACCENTS.violet;
// Amber is too light for white text.
export const accentInk = (key) => (key === "amber" ? "#1b1530" : "#ffffff");

export const STATUSES = [
  { key: "REVIEW", label: "Under review", badge: "badge-ghost" },
  { key: "PLANNED", label: "Planned", badge: "badge-info" },
  { key: "IN_PROGRESS", label: "In progress", badge: "badge-warning" },
  { key: "DONE", label: "Shipped", badge: "badge-success" },
  { key: "CLOSED", label: "Declined", badge: "badge-error" },
];

export const statusOf = (key) => STATUSES.find((s) => s.key === key) ?? STATUSES[0];
