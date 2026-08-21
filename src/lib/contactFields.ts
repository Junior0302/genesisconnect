export const PROJECT_TYPES = ["website", "platform", "exp3d", "redesign", "other"] as const;
export const BUDGETS = ["10-25", "25-50", "50-100", "100+", "tbd"] as const;

export const PROJECT_LABELS: Record<(typeof PROJECT_TYPES)[number], string> = {
  website: "Site web premium",
  platform: "Plateforme / application",
  exp3d: "Expérience 3D",
  redesign: "Refonte",
  other: "Autre",
};

export const BUDGET_LABELS: Record<(typeof BUDGETS)[number], string> = {
  "10-25": "10–25 k€",
  "25-50": "25–50 k€",
  "50-100": "50–100 k€",
  "100+": "100 k€+",
  tbd: "À définir",
};

export const FIELD_LIMITS = {
  name: 80,
  email: 120,
  company: 120,
  message: 4000,
} as const;
