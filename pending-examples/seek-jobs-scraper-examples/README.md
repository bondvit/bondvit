# seek-jobs-scraper-examples

Runnable examples (Python + JavaScript) for the [Seek Jobs Scraper](https://apify.com/bovi/seek-jobs-scraper) Apify actor.

For AU/NZ recruiters, job aggregators, and market researchers tracking ANZ
hiring trends. The actor reads Seek's public v5 search API directly — no
login, no proxy, no browser automation — and returns one structured record
per job listing: title, company, location, salary, seniority, work type,
industry classification, and (optionally) the full job description.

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
and print each job record. Get an Apify API token from your
[Apify Console → Settings → Integrations](https://console.apify.com/account/integrations).

## Input

| Field | Type | Description |
|---|---|---|
| `searchQueries` | array | Keywords to search, e.g. `"python developer"`, `"nurse"`, `"project manager remote"`. |
| `siteKey` | string | `AU-Main` (seek.com.au) or `NZ-Main` (seek.co.nz). Default `AU-Main`. |
| `where` | string | Location filter text, e.g. `"Sydney NSW"`, `"All New Zealand"`. |
| `maxItems` | integer | Ceiling on total jobs pushed across all queries. Default 200. |
| `includeDescriptions` | boolean | Fetch full job description HTML + text from each job's detail page. Default `false`. |
| `titleKeyword` | string | Post-fetch filter: keep only jobs whose title contains this text. |
| `locationKeyword` | string | Post-fetch filter: keep only jobs whose location label contains this text. |
| `remoteOnly` | boolean | Keep only jobs inferred as remote. Default `false`. |
| `workType` | string | Full time / Part time / Contract / Casual. |
| `classificationId` | string | Seek industry classification ID, e.g. `6281` for ICT. |

See [`sample_output.json`](./sample_output.json) for a real-shaped output record.

## Output — one row per job

| Field | Description |
|---|---|
| `job_id` | Seek numeric job ID |
| `title` | Job title |
| `company` | Employer name |
| `location` | Full location label |
| `area` | Broader area (e.g. `"All Sydney NSW"`) |
| `country_code` | `AU` or `NZ` |
| `remote_type` | `remote` / `hybrid` / `onsite` / `null` |
| `seniority` | intern / entry / mid / senior / lead / staff / principal / manager / director / vp / executive |
| `salary` | Salary label, e.g. `"$80,000 – $95,000 per year"` |
| `work_type` | Full time / Part time / Contract / Casual |
| `listing_date` | ISO 8601 date when posted |
| `url` | Job listing URL |
| `teaser` | Short job description teaser |
| `classification`, `subclassification` | Industry category, sub-category |
| `is_featured` | `true` if promoted/sponsored listing |
| `bullet_points` | Up to 3 key selling points from the listing |
| `description_html`, `description_text` | Full description (only when `includeDescriptions=true`) |
| `global_id` | `seek:<job_id>` |
| `parse_confidence` | Data quality score 0.0–1.0 |
| `warnings` | Machine-readable parse warning codes |
| `scraped_at` | ISO 8601 run timestamp |

## License

MIT — see [LICENSE](./LICENSE).
