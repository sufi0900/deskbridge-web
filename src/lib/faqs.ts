export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: "Does DeskBridge send my screen, keystrokes, or files through a cloud server?",
    a: "Never. DeskBridge runs strictly on your Windows PC bound to loopback (127.0.0.1:8765). Remote phone access travels directly over your own private Tailscale encrypted HTTPS network — no third-party server ever relays your data.",
  },
  {
    q: "Is DeskBridge completely free? Is there a paid plan or device limit?",
    a: "DeskBridge is 100% free and MIT open source. There are no accounts, no subscriptions, no watermarks, and no commercial session time limits.",
  },
  {
    q: "Do I need Python or PowerShell to install DeskBridge?",
    a: "No. Download DeskBridge-Setup.exe and run the per-user Windows installer. DeskBridge launches in your Windows System Tray with a clean Control Panel for pairing codes, device approval, Tailscale HTTPS setup, and Chrome extension registration.",
  },
  {
    q: "How does sending photos from my phone straight into ChatGPT on PC work?",
    a: "Load the included DeskBridge Chrome extension and register its local Native Messaging host from the Control Panel. On any enabled website tab (like ChatGPT, Gemini, or WhatsApp Web), clicking the upload button shows a 'From Phone' choice that sends a 2-minute request to your Android dashboard.",
  },
  {
    q: "Why does Windows SmartScreen warn about the installer?",
    a: "DeskBridge is an independent open-source release without a commercial code-signing certificate yet. Click 'More info' → 'Run anyway', verify the SHA-256 checksum on GitHub Releases, or build the installer yourself from source.",
  },
  {
    q: "How do future updates work once DeskBridge is installed?",
    a: "The Windows System Tray app automatically checks GitHub Releases and notifies you whenever a newer version is published. All paired devices and keys live in %LOCALAPPDATA%\\PC-Assistant-Data, so upgrading never wipes your setup.",
  },
];
