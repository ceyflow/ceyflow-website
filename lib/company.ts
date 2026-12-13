// Ceyflow's public contact details, shown across the public site.
// Kept here (not only in Admin → Settings) so the website always shows the current details.
export const COMPANY = {
  name: "Ceyflow",
  tagline: "Simple operations systems for Sri Lankan product businesses",
  phoneDisplay: "+94 77 683 6012",
  phoneTel: "+94776836012",
  whatsapp: "94776836012",
  email: "hello.ceyflow@gmail.com",
  address: "Welipillewa, Homagama, Sri Lanka",
  hours: "Open every day",
  facebook: "https://www.facebook.com/profile.php?id=61594538620316",
  firstClient: { system: "audreyops", business: "Audrey Care" },
};

export const WHATSAPP_URL = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  "Hi Ceyflow! I'd like a free demo of the order system.",
)}`;
