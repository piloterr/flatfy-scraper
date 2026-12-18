// Flatfy Search API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node search.mjs

const params = new URLSearchParams({
  "query": "\u043d\u0435\u0440\u0443\u0445\u043e\u043c\u0456\u0441\u0442\u044c-\u043a\u0438\u0457\u0432",
});

const response = await fetch(`https://api.piloterr.com/v2/flatfy/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
