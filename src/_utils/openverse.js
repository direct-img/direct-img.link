// Searches go through ovp.direct-img.link (OVP_URL), which signs in with the Openverse app and sends them from its own
// server. Straight from here, every Cloudflare Worker reaches Openverse from the same IP (2a06:98c0:3600::103) and shares
// its rate limits, which keep running out (429s), token sign-ins included. Without OVP_URL, searches go straight to
// Openverse, anonymous.
// { urls } ([] if none found), or { error } if Openverse refused, failed or timed out, so an outage isn't cached as no results
export async function openverseImageSearch(query, env, ua, signal) {
  const params = new URLSearchParams({ q: query, license: "cc0,pdm", extension: "jpg,png,gif,webp", page_size: 20 });
  const url = `${env.OVP_URL || "https://api.openverse.org"}/v1/images/?${params}`;
  try {
    const res = await fetch(url, { signal, headers: { "User-Agent": ua, ...(env.OVP_URL && { "X-OVP-Key": env.OVP_KEY }) } });
    if (!res.ok) return { error: `HTTP ${res.status}: ${(await res.text()).slice(0, 300)}` };
    const data = await res.json();
    return { urls: data.results?.map(r => r.url).filter(Boolean) || [] };
  } catch (err) {
    return { error: err.message };
  }
}
