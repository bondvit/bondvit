# upwork-talent-scraper-examples

Runnable examples (Python + JavaScript) for the [Upwork Talent Scraper](https://apify.com/bovi/upwork-talent-scraper) Apify actor.

Search Upwork's public, logged-out talent directory by keyword (or a filtered
search URL) and get one structured record per freelancer — name, title,
hourly rate, **exact lifetime earnings**, total hours, the hourly-vs-fixed job
split, top-rated status, granular location, and a clean skills array. No
login, no cookies, no API key. The actor reaches the public page through a
managed-access layer that is included in the price — you supply no proxy and
no external key.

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

Both scripts call the actor with a real search, wait for the run to finish,
and print each freelancer record. Get an Apify API token from your
[Apify Console → Settings → Integrations](https://console.apify.com/account/integrations).

## Input

| Field | Type | Description |
|---|---|---|
| `searchQueries` | array | Keywords to search, e.g. `"python developer"`, `"shopify expert"`. Each is searched and paginated. |
| `searchUrls` | array | Optional. Full Upwork talent-search URLs for filtered searches built in the UI (skills, location, rate filters). |
| `maxProfiles` | integer | Ceiling on total freelancer records returned. Default 50. Upwork returns 10 per page. |
| `country` | string | Two-letter managed-access exit country. Default `us`. |

See [`sample_output.json`](./sample_output.json) for real-shaped output.

## Output — one row per freelancer

| Field | Description |
|---|---|
| `freelancer_id`, `ciphertext`, `profile_url` | Stable identity + public profile link |
| `title`, `first_name`, `last_name`, `short_name`, `description` | Headline + bio |
| `hourly_rate_usd`, `currency` | Listed hourly rate |
| `total_earnings_usd` | Exact lifetime earnings (a precise number, not a bucket) |
| `earnings_hidden` | `true` if the freelancer hides earnings — the figure is withheld by Upwork, never fabricated |
| `total_hours` | Lifetime tracked hours |
| `total_hourly_jobs`, `total_fixed_jobs`, `total_completed_jobs` | Job-count split |
| `job_success_flag` | Coarse job-success flag as shipped in the search payload (1/0) |
| `is_top_rated`, `is_top_rated_plus`, `top_rated_status` | Reputation badges |
| `country`, `state`, `city`, `region`, `subregion`, `timezone` | Granular location |
| `skills`, `skills_count` | Clean skill names |
| `total_portfolio_items` | Portfolio size |
| `offers_consultations`, `is_diversity_certified` | Profile flags |
| `portrait_url` | Avatar image URL |
| `search_query`, `search_rank` | Which query surfaced this profile, and its position |
| `scraped_at` | UTC timestamp |

## Use cases

- Rate and market intelligence — benchmark what freelancers in a skill actually charge and earn.
- Recruiting / sourcing — shortlist freelancers by skill, location/timezone, hours, and job count.
- Agency competitive analysis — track which freelancers in a niche win the most work.

## License

MIT — see [LICENSE](./LICENSE).
