export const TOPICS = [
  { id: "ai", label: "AI coding" },
  { id: "models", label: "AI models and offers" },
  { id: "tech", label: "Tech" },
  { id: "finance", label: "Finance" },
  { id: "investments", label: "Investments" },
  { id: "crypto", label: "Crypto" },
  { id: "algo", label: "Algo trading" },
  { id: "hardware", label: "Hardware" },
  { id: "ht", label: "HT project" },
  { id: "launches", label: "Startups and product launches", weekly: true },
  { id: "review", label: "Week in review", weekly: true },
  {
    id: "monthly",
    label: "Month in review",
    monthly: true,
    description: "A review of the month that just ended. Dated on the 1st of the next month.",
  },
  {
    id: "yearly",
    label: "Year in review",
    yearly: true,
    description: "A review of the year that just ended. Dated on 1 January of the next year.",
  },
];

export const topicLabel = (id) => (TOPICS.find((t) => t.id === id) || { label: id }).label;
export const isPeriodic = (t) => Boolean(t && (t.weekly || t.monthly || t.yearly));
