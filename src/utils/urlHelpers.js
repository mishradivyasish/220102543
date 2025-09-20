export function generateShortUrl(longUrl, validity = 30, customCode = "") {
  const shortcode = customCode || Math.random().toString(36).substring(2, 8);
  const expiry = Date.now() + validity * 60 * 1000;

  const newUrl = {
    longUrl,
    shortUrl: `http://localhost:3000/${shortcode}`,
    shortcode,
    createdAt: Date.now(),
    expiresAt: expiry,
    clicks: [],
  };

  const stored = getStoredUrls();
  localStorage.setItem("urls", JSON.stringify([...stored, newUrl]));
  return newUrl;
}

export function getStoredUrls() {
  return JSON.parse(localStorage.getItem("urls") || "[]");
}

export function recordClick(shortcode, source = "direct") {
  const urls = getStoredUrls();
  const idx = urls.findIndex((u) => u.shortcode === shortcode);
  if (idx !== -1) {
    urls[idx].clicks.push({
      time: new Date().toISOString(),
      source,
      location: "unknown"
    });
    localStorage.setItem("urls", JSON.stringify(urls));
  }
}
