# linkedin-company-scraper-examples

Runnable examples (Python + JavaScript) for the [LinkedIn Company Scraper](https://apify.com/bovi/linkedin-company-scraper) Apify actor.

Scrapes LinkedIn's **public** company pages for exact employee counts (not
buckets), company type, size range, specialties, tagline, industry, full
headquarters address, description, website, founded year, funding rounds +
investors, logo, and featured employee IDs. No login required, no cookies —
only the public `/company/{slug}/` page, which is not auth-walled.

**Edge:** every other LinkedIn company scraper returns an employee *bucket*
("1,001–5,000"). This actor reads `numberOfEmployees.value` from the
structured `Organization` JSON-LD block LinkedIn embeds on the page, which
carries the exact integer — surfaced as `employee_count` with
`employee_count_source: "ldjson_exact"`.

## Quick start

### Python

```bash
pip install apify-client
APIFY_TOKEN=<your token> python example.py
```

### JavaScript

```bash
npm install apify-client
APIFY_TOKEN=<your token> node example.js
```

Both scripts call the actor with real company slugs, wait for the run to
finish, and print each company record. Get an Apify API token from your
[Apify Console → Settings → Integrations](https://console.apify.com/account/integrations).

## Input

| Field | Type | Description |
|---|---|---|
| `companies` | array | LinkedIn company slugs (`"microsoft"`), full `/company/` URLs, or numeric IDs. |
| `maxCompanies` | integer | Maximum companies to scrape. `0` (default) = all in the list. |
| `enrichEmployees` | boolean | When `true`, fetches the public profile of each of the 1–4 employees featured on the company home page and adds them to `featured_employees`. Default `false`. |
| `proxyConfiguration` | object | Proxy settings. Defaults to Apify Residential proxy (buyer-paid). |

See [`sample_output.json`](./sample_output.json) for two real-shaped records — one without enrichment, one with `enrichEmployees: true`.

## Output — one row per company

| Field | Description |
|---|---|
| `company_name`, `slug`, `linkedin_url` | Identity |
| `tagline` | Short company tagline |
| `description` | Company description |
| `industry` | Industry category |
| `company_type` | e.g. `"Public Company"`, `"Privately Held"` |
| `company_size` | Employee range string, e.g. `"5,001-10,000 employees"` |
| `employee_count` | **Exact count from the page's JSON-LD block** — the edge over bucket-string competitors |
| `employee_count_source` | `"ldjson_exact"` or `null` |
| `specialties` | Company specialties / focus areas |
| `website` | Company website (decoded from the LinkedIn redirect) |
| `hq_address` | Flat formatted HQ address string |
| `hq` | Structured object: `street`, `city`, `region`, `postal`, `country` |
| `logo_url` | Company logo URL |
| `follower_count` | LinkedIn follower count |
| `funding` | Object: `total_rounds`, `last_round_type`, `last_round_date`, `last_round_amount`, `investors`, `additional_investors_count`, `crunchbase_url` (`null` when no funding data is on the page) |
| `featured_employee_ids` | Public profile IDs of the 1–4 employees featured on the company home page |
| `featured_employees` | Enriched person objects (populated only when `enrichEmployees: true`) — `full_name`, `headline`, `location`, `current_title`, `current_company`, `profile_url`, `photo_url`, `followers` |
| `founded_year` | Founding year |
| `scraped_at` | ISO 8601 UTC timestamp |
| `parse_source` | `"ldjson"` or `"html_fallback"` |
| `parse_confidence` | 0.0–1.0 quality signal — values below 0.7 flag possible layout drift |
| `warnings` | Machine-readable parse warning codes |

## Honest limitation

`enrichEmployees` enriches only the **1–4 publicly-featured employees** shown
on the company home page — never the full staff roster, which sits behind
LinkedIn's login wall (`/company/{slug}/people/` redirects to sign-in and is
not scraped by this actor).

## License

MIT — see [LICENSE](./LICENSE).
