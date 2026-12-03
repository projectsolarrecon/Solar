// A same-origin, uncached policy lookup. No analytics tag, cookies, IP logging,
// country value or external geolocation service is exposed by this endpoint.
// Expand the default-on allowlist only after reviewing applicable privacy rules.
export function classifyCountry(country) {
  return country === "US" ? "default-on" : "opt-in";
}

export default function analyticsPolicy(request, context) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "private, no-store, max-age=0",
    "Netlify-CDN-Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex",
  };
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ mode: "opt-in" }), {
      status: 405, headers: { ...headers, Allow: "GET" },
    });
  }
  const mode = classifyCountry(context.geo?.country?.code);
  return new Response(JSON.stringify({ mode }), { headers });
}

export const config = { path: "/_solar/analytics-policy" };
