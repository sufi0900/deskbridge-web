import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "./site";
import { FALLBACK_RELEASE, RELEASES_URL } from "./release";

export function organizationAndWebsiteGraph() {
  const sameAs = [
    SOCIAL_LINKS.github,
    SOCIAL_LINKS.x,
    SOCIAL_LINKS.youtube,
    SOCIAL_LINKS.reddit,
    SOCIAL_LINKS.instagram,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/icon-512.png`,
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: SITE_NAME,
    url: `${SITE_URL}/download`,
    description: SITE_DESCRIPTION,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "UtilitiesApplication",
    softwareVersion: FALLBACK_RELEASE.version,
    releaseNotes: `${SITE_URL}/changelog`,
    downloadUrl: RELEASES_URL,
    fileSize: "69MB",
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    screenshot: `${SITE_URL}/og-image.png`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Control Your Windows PC Privately from Android with DeskBridge",
    description:
      "Install DeskBridge on Windows 10/11, configure private Tailscale HTTPS access, pair your Android phone with an 8-digit code, and enable phone-to-Chrome attachments.",
    totalTime: "PT3M",
    step: [
      {
        "@type": "HowToStep",
        name: "Install DeskBridge on Windows",
        text: "Download DeskBridge-Setup.exe from GitHub Releases and run the per-user installer. DeskBridge starts in your Windows System Tray on 127.0.0.1:8765.",
      },
      {
        "@type": "HowToStep",
        name: "Enable Private HTTPS via Tailscale",
        text: "Sign in to Tailscale on Windows and Android, then click Setup Tailscale in the DeskBridge Control Panel to expose your private tailnet HTTPS URL.",
      },
      {
        "@type": "HowToStep",
        name: "Pair Your Phone with a Single-Use Code",
        text: "Click Generate 8-Digit Code in the Control Panel, enter it in Android Chrome at your private HTTPS URL, keep the waiting screen open, and click Approve on your PC.",
      },
      {
        "@type": "HowToStep",
        name: "Register the Chrome Extension Bridge (Optional)",
        text: "Load the bundled chrome-extension folder in chrome://extensions, click Register Chrome Extension in DeskBridge, paste the 32-letter ID, and enable supported websites like ChatGPT.",
      },
    ],
  };
}
