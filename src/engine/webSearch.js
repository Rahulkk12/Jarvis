// ═══════════════════════════════════════════════════════════
// J.A.R.V.I.S. WEB SEARCH — Intel Acquisition Module
// ═══════════════════════════════════════════════════════════

export const searchWeb = async (query) => {
  const serpKey = localStorage.getItem('jarvis_serp_key');

  if (serpKey) {
    // SerpAPI via proxy (note: direct CORS call may need a proxy)
    try {
      const url = `https://serpapi.com/search.json?q=${encodeURIComponent(query)}&api_key=${serpKey}&num=5`;
      const res = await fetch(url);
      const data = await res.json();
      const results = data.organic_results?.slice(0, 5).map(r => ({
        title: r.title,
        snippet: r.snippet,
        link: r.link,
      })) || [];
      return formatResults(query, results);
    } catch (e) {
      console.warn('SerpAPI failed, falling back to DuckDuckGo:', e);
    }
  }

  // DuckDuckGo Instant Answer API (no key needed)
  try {
    const res = await fetch(
      `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`
    );
    const data = await res.json();
    const snippet = data.AbstractText || data.Answer || 'No instant answer available.';
    const source = data.AbstractURL || data.AnswerType || 'DuckDuckGo';
    return `[ WEB SEARCH RESULT ]\nQuery: ${query}\n\n${snippet}\nSource: ${source}`;
  } catch (e) {
    return `[ ALERT ] Web search module offline: ${e.message}`;
  }
};

const formatResults = (query, results) => {
  if (!results.length) return `[ SCAN ] No results found for: ${query}`;
  const lines = results.map((r, i) =>
    `[${i + 1}] ${r.title}\n    ${r.snippet}\n    → ${r.link}`
  ).join('\n\n');
  return `[ INTEL REPORT ] Web Search: "${query}"\n════════════════════════\n${lines}\n════════════════════════\n[ JARVIS READY ]`;
};
