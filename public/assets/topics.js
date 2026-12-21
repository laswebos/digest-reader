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
];

export const topicLabel = (id) => (TOPICS.find((t) => t.id === id) || { label: id }).label;
