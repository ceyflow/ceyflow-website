// What each package includes, based on the audreyops / ceyflow-core system.
// Names must match the bundle names in Admin → Settings (Starter, Growth, Full Operations).
export const BUNDLE_DETAILS: Record<string, { includes: string; description: string; features: string[] }> = {
  Starter: {
    includes: "The essentials to get organised",
    description: "For businesses taking orders on WhatsApp, Facebook or by phone that want everything in one place.",
    features: [
      "Orders board, from New to Delivered",
      "Quick new-order window",
      "Customer list with order history",
      "Items and products list",
      "Staff logins",
    ],
  },
  Growth: {
    includes: "Everything in Starter, plus",
    description: "For growing teams that buy from suppliers, ship by courier and handle customer issues every day.",
    features: [
      "Suppliers and stock tracking",
      "Complaints tracking until solved",
      "Courier delivery tracking",
      "Automatic SMS updates to customers",
      "Staff roles and permissions",
    ],
  },
  "Full Operations": {
    includes: "Everything in Growth, plus",
    description: "For makers of cosmetics, food and herbal products who want the whole business in one system.",
    features: [
      "Production and inventory for makers",
      "Reports and summaries",
      "Priority support",
      "Monthly improvements",
    ],
  },
};
