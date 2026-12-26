export const SITE_NAME = "DeskBridge";
export const SITE_TAGLINE = "Private Phone-to-PC Remote Control & Browser Attachment Bridge";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://deskbridge-web.vercel.app").replace(/\/$/, "");
export const SITE_DESCRIPTION =
  "Control your Windows 10/11 PC privately from your Android phone. Precision touchpad, keyboard, approved file & APK transfers, website voice controls, and direct phone-to-Chrome attachments for ChatGPT & more — 100% local-first over Tailscale HTTPS.";

export const SOCIAL_LINKS = {
  github: "https://github.com/sufi0900/deskbridge",
  webRepo: "https://github.com/sufi0900/deskbridge-web",
  // Replace empty strings below once you register your official social handles:
  x: "",
  youtube: "",
  reddit: "",
  instagram: "",
};

export const BRAND_COLORS = [
  { name: "Obsidian Canvas", hex: "#090B0E", role: "Primary Background" },
  { name: "Graphite Surface", hex: "#11141B", role: "Elevated Cards" },
  { name: "Signal Lime", hex: "#B5F26B", role: "Primary Action & Emblem Accent" },
  { name: "Signal Cyan", hex: "#38BDF8", role: "Encrypted Tunnel Telemetry" },
  { name: "Chalk White", hex: "#F4F6FA", role: "Primary Typography" },
];
