"""
Upwork Talent Scraper — Python example (apify-client)

Searches Upwork's public, logged-out talent directory and returns one
structured record per freelancer: exact lifetime earnings, hourly rate,
job counts, top-rated badges, granular location, and skills.

Install:
    pip install apify-client

Run:
    APIFY_TOKEN=<your token> python example.py
"""

import os
from apify_client import ApifyClient

APIFY_TOKEN = os.environ.get("APIFY_TOKEN", "<YOUR_APIFY_TOKEN>")

client = ApifyClient(APIFY_TOKEN)

# Real input fields from this actor's input schema (.actor/input_schema.json):
# searchQueries, searchUrls, maxProfiles, country
run_input = {
    "searchQueries": ["python developer", "shopify expert"],
    "maxProfiles": 50,
    "country": "us",
}

run = client.actor("bovi/upwork-talent-scraper").call(run_input=run_input)

print(f"Run finished: {run['status']}")
print(f"Dataset: https://api.apify.com/v2/datasets/{run['defaultDatasetId']}/items")

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    name = item.get("short_name") or item.get("first_name")
    rate = item.get("hourly_rate_usd")
    earnings = item.get("total_earnings_usd")
    print(f"{name} — ${rate}/hr — ${earnings} lifetime earnings — {item.get('country')}")
