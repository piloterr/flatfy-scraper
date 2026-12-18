<p align="center">
  <a href="https://www.piloterr.com"><img src="images/banner.png" alt="Flatfy Scraper API by Piloterr – scrape Flatfy data as JSON" width="100%"></a>
</p>

# Flatfy Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Flatfy Scraper API** lets you extract public data from Flatfy as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Flatfy Property API** — Read one Flatfy home, including price, area, rooms, floor, description, and photos.
- **Flatfy Search API** — List Flatfy homes for a keyword or a search URL, with price, area, rooms, floor, and location.

Use it for listing monitoring, price benchmarks, stock sourcing or market analytics on second-hand and vehicle marketplaces.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Flatfy Property API](#flatfy-property-api) | `/v2/flatfy/property` | 200 | Read one Flatfy home, including price, area, rooms, floor, description, and photos. |
| [Flatfy Search API](#flatfy-search-api) | `/v2/flatfy/search` | 200 | List Flatfy homes for a keyword or a search URL, with price, area, rooms, floor, and location. |

## Table of contents

- [How it works](#how-it-works)
- [Flatfy Property API](#flatfy-property-api)
- [Flatfy Search API](#flatfy-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Flatfy Property API

Read one Flatfy home, including price, area, rooms, floor, description, and photos.

`GET | POST https://api.piloterr.com/v2/flatfy/property` · **200 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Flatfy home URL ending in /a/ and the listing id. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/flatfy/property",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://flatfy.ua/uk/search/a/4731326289",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type FlatfyProperty = {
  id?: string;
  url?: string;
  name?: string;
  year?: number;
  floor?: number;
  image?: string;
  price?: number;
  rooms?: number;
  floors?: number;
  images?: string[];
  source?: string;
  area_m2?: number;
  heating?: string;
  currency?: string;
  location?: string;
  posted_at?: string;
  wall_type?: string;
  source_url?: string;
  area_living?: number;
  description?: string;
  seller_type?: string;
  area_kitchen?: number;
  price_per_m2?: number;
  price_display?: string;
};

const params = new URLSearchParams({
  "query": "https://flatfy.ua/uk/search/a/4731326289",
});

const response = await fetch(`https://api.piloterr.com/v2/flatfy/property?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as FlatfyProperty;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/flatfy/property
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://flatfy.ua/uk/search/a/4731326289"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "id": "4731326289",
  "url": "https://flatfy.ua/uk/search/a/4731326289",
  "name": "Університетська вул. (Карла Маркса), 3/6",
  "year": 2022,
  "floor": 11,
  "image": "https://market-images.lunstatic.net/lun-ua/360/360/images/offers/1870981502711570.webp",
  "price": 168000,
  "rooms": 2,
  "floors": 16,
  "images": [
    "https://market-images.lunstatic.net/lun-ua/360/360/images/offers/1870981502711570.webp",
    "https://market-images.lunstatic.net/lun-ua/360/360/images/offers/1870981503446811.webp"
  ],
  "source": "rieltor.ua",
  "area_m2": 85,
  "heating": "individual",
  "currency": "USD",
  "location": "Університетська вул. (Карла Маркса), 3/6, Сквер Центральний, Ірпінь, Бучанський, Київська область",
  "posted_at": "2026-11-06",
  "wall_type": "brick",
  "source_url": "https://rieltor.ua/irpen/flats-sale/view/13201138/",
  "area_living": 30,
  "description": "Вашій Увазі Найкраще, що можна купити в Ірпені. Видова євро-3 кімнатна квартира з сучасним переплануванням, укомплектована меблями та тех…",
  "seller_type": "agency",
  "area_kitchen": 35,
  "price_per_m2": 1976,
  "price_display": "$ 168 000"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `id` | string |  |
| `url` | string |  |
| `name` | string |  |
| `year` | integer |  |
| `floor` | integer |  |
| `image` | string |  |
| `price` | integer |  |
| `rooms` | integer |  |
| `floors` | integer |  |
| `images` | string[] |  |
| `source` | string |  |
| `area_m2` | integer |  |
| `heating` | string |  |
| `currency` | string |  |
| `location` | string |  |
| `posted_at` | string |  |
| `wall_type` | string |  |
| `source_url` | string |  |
| `area_living` | integer |  |
| `description` | string |  |
| `seller_type` | string |  |
| `area_kitchen` | integer |  |
| `price_per_m2` | integer |  |
| `price_display` | string |  |

## Flatfy Search API

List Flatfy homes for a keyword or a search URL, with price, area, rooms, floor, and location.

`GET | POST https://api.piloterr.com/v2/flatfy/search` · **200 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | Keyword or a Flatfy search URL. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/flatfy/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "\u043d\u0435\u0440\u0443\u0445\u043e\u043c\u0456\u0441\u0442\u044c-\u043a\u0438\u0457\u0432",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type FlatfySearch = {
  results?: {
    id?: string;
    url?: string;
    name?: string;
    floor?: number;
    image?: string;
    price?: number;
    rooms?: number;
    source?: string;
    area_m2?: number;
    location?: string;
    price_display?: string;
  }[];
  pagination?: {
    next?: string;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "\u043d\u0435\u0440\u0443\u0445\u043e\u043c\u0456\u0441\u0442\u044c-\u043a\u0438\u0457\u0432",
});

const response = await fetch(`https://api.piloterr.com/v2/flatfy/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as FlatfySearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/flatfy/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "нерухомість-київ"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "id": "4731326289",
      "url": "https://flatfy.ua/uk/search/a/4731326289",
      "name": "Університетська вул. (Карла Маркса), 3/6",
      "floor": 11,
      "image": "https://market-images.lunstatic.net/lun-ua/360/360/images/offers/1870981502711570.webp",
      "price": 168000,
      "rooms": 2,
      "source": "rieltor.ua",
      "area_m2": 85,
      "location": "Університетська вул. (Карла Маркса), 3/6, Сквер Центральний, Ірпінь, Бучанський, Київська область",
      "price_display": "$ 168 000"
    }
  ],
  "pagination": {
    "next": "https://flatfy.ua/uk/search?page=2",
    "page": 1,
    "per_page": 24,
    "total_pages": 17841,
    "total_results": 428162
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] |  |
| `results[].id` | string |  |
| `results[].url` | string |  |
| `results[].name` | string |  |
| `results[].floor` | integer |  |
| `results[].image` | string |  |
| `results[].price` | integer |  |
| `results[].rooms` | integer |  |
| `results[].source` | string |  |
| `results[].area_m2` | integer |  |
| `results[].location` | string |  |
| `results[].price_display` | string |  |
| `pagination` | object |  |
| `pagination.next` | string |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Property | Search |
|---|---|---|
| cURL (Bash) | [`property`](examples/curl/property.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`property`](examples/php/property.php) | [`search`](examples/php/search.php) |
| C# | [`property`](examples/csharp/Property.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`property`](examples/go/property.go) | [`search`](examples/go/search.go) |
| Java | [`property`](examples/java/PropertyExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`property`](examples/ruby/property.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`property`](examples/nodejs/property.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Listing monitoring** — Get alerted when new ads matching your criteria are published.
- **Price benchmarks** — Compute market prices per model, category or location.
- **Sourcing** — Find stock, vehicles, parts or equipment faster than manual browsing.
- **Market analytics** — Measure supply, turnover and pricing trends over time.
- **Data products** — Feed valuation models and dashboards with structured listings.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Flatfy plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Flatfy?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/flatfy/property` **200**, `/v2/flatfy/search` **200**. See the [Piloterr website](https://www.piloterr.com) for plans.

### What data does the Flatfy API return?

Each endpoint returns structured JSON: **Flatfy Property** — `id`, `url`, `name`, `year`, `floor`, `image`; **Flatfy Search** — `results[]`, `results[].id`, `results[].url`, `results[].name`, `results[].floor`, `results[].image`.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [Aqar Scraper API](https://github.com/piloterr/aqar-scraper)
- [Automobile.tn Scraper API](https://github.com/piloterr/automobiletn-scraper)
- [Autoplius Scraper API](https://github.com/piloterr/autoplius-scraper)
- [AutoScout24 Scraper API](https://github.com/piloterr/autoscout24-scraper)
- [Autotalli Scraper API](https://github.com/piloterr/autotalli-scraper)
- [Autotrader Scraper API](https://github.com/piloterr/autotrader-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library).
- 🔑 [Get your API key](https://app.piloterr.com).

---

<p align="center">
  <a href="https://www.piloterr.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Flatfy is a trademark of its respective owner. This repository is not affiliated with or endorsed by Flatfy. Examples are released under the MIT license.</sub>
