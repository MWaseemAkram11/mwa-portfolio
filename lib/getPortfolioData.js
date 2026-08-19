import { FALLBACK_BUNDLE } from "./fallback-data";

// Server-side data fetcher, called from app/page.js (a Server Component).
// For this frontend-only deployment, NEXT_PUBLIC_API_URL is intentionally
// left unset, so this always returns the static bundle below — but the
// live-API path is kept in place so reconnecting the Django backend later
// (see the monorepo build) is a one-line env var change, not a rewrite.
export async function getPortfolioData() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    return FALLBACK_BUNDLE;
  }

  try {
    const res = await fetch(`${apiUrl}/bundle/`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error(`Bundle request failed: ${res.status}`);
    }

    const data = await res.json();

    console.log(`data is coming 00000>`, data)

    if (!data || !data.profile || !Array.isArray(data.projects)) {
      throw new Error("Unexpected bundle shape from API");
    }

    return data;
  } catch (err) {
    console.warn("[getPortfolioData] Falling back to static content:", err.message);
    return FALLBACK_BUNDLE;
  }
}
