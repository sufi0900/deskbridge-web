export const GITHUB_OWNER = "sufi0900";
export const GITHUB_REPO = "deskbridge";
export const REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LATEST_RELEASE_PAGE = `${REPO_URL}/releases/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;

export interface ReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface ReleaseInfo {
  tagName: string;
  version: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  body: string;
  installerUrl: string;
  installerName: string;
  installerSizeBytes: number | null;
  checksumUrl: string | null;
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  tagName: "v1.1.0",
  version: "1.1.0",
  name: "DeskBridge v1.1.0 — Windows Installer & System Tray App",
  publishedAt: "2026-12-26T00:00:00Z",
  htmlUrl: `${REPO_URL}/releases/tag/v1.1.0`,
  body: "One-click Windows installer (DeskBridge-Setup-1.1.0.exe), dark-theme Windows System Tray Control Panel, 1-click pairing & tools approval, Tailscale HTTPS setup, Chrome native bridge registration, and built-in GitHub update checker.",
  installerUrl: `${REPO_URL}/releases/latest`,
  installerName: "DeskBridge-Setup-1.1.0.exe",
  installerSizeBytes: 72093180,
  checksumUrl: null,
};

export const FALLBACK_HISTORY: ReleaseInfo[] = [
  FALLBACK_RELEASE,
  {
    tagName: "v1.0.0",
    version: "1.0.0",
    name: "DeskBridge v1.0.0 — Initial Public Release",
    publishedAt: "2026-12-26T00:00:00Z",
    htmlUrl: `${REPO_URL}/releases/tag/v1.0.0`,
    body: "Initial public release of DeskBridge featuring secure 8-digit device pairing, touchpad & keyboard remote control, approved file & APK transfers, Tailscale private HTTPS support, and Chrome phone-to-PC website attachment & voice controls.",
    installerUrl: `${REPO_URL}/releases/tag/v1.0.0`,
    installerName: "Source Archive (.zip)",
    installerSizeBytes: null,
    checksumUrl: null,
  },
];

export function formatBytes(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "~69 MB";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function mapGitHubRelease(raw: Record<string, unknown>): ReleaseInfo {
  const tagName = String(raw.tag_name ?? "v1.1.0");
  const version = tagName.replace(/^v/i, "");
  const htmlUrl = String(raw.html_url ?? LATEST_RELEASE_PAGE);
  const assets = Array.isArray(raw.assets) ? (raw.assets as ReleaseAsset[]) : [];
  const exe = assets.find((a) => /DeskBridge-Setup.*\.exe$/i.test(a.name));
  const sums = assets.find((a) => /SHA256SUMS\.txt$/i.test(a.name));

  return {
    tagName,
    version,
    name: String(raw.name || `DeskBridge ${tagName}`),
    publishedAt: String(raw.published_at ?? ""),
    htmlUrl,
    body: String(raw.body ?? ""),
    installerUrl: exe?.browser_download_url ?? htmlUrl,
    installerName: exe?.name ?? `DeskBridge-Setup-${version}.exe`,
    installerSizeBytes: exe?.size ?? null,
    checksumUrl: sums?.browser_download_url ?? null,
  };
}

export async function fetchLatestRelease(): Promise<ReleaseInfo> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return FALLBACK_RELEASE;
    const raw = (await res.json()) as Record<string, unknown>;
    return mapGitHubRelease(raw);
  } catch {
    return FALLBACK_RELEASE;
  }
}

export async function fetchAllReleases(): Promise<ReleaseInfo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases?per_page=15`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return FALLBACK_HISTORY;
    const list = (await res.json()) as Record<string, unknown>[];
    if (!Array.isArray(list) || list.length === 0) return FALLBACK_HISTORY;
    return list.map(mapGitHubRelease);
  } catch {
    return FALLBACK_HISTORY;
  }
}
