export const siteConfig = {
  name: "Javelina Hollows",
  email: "javelinahollows@gmail.com",
  phone: "+1 (520) 444-1636",
  phoneHref: "tel:+15204441636",
  emailHref: "mailto:javelinahollows@gmail.com",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  siteUrl: import.meta.env.VITE_SITE_URL || "https://www.javelinahollows.com",
  currency: import.meta.env.VITE_CURRENCY || "USD",
  timeZone: import.meta.env.VITE_TIME_ZONE || "America/Phoenix",
  storePublicId: import.meta.env.VITE_STORE_PUBLIC_ID || ""
};
