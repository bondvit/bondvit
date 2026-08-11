"""
Seek Jobs Scraper — Python example (apify-client)

Searches Seek.com.au (Australia) and Seek.co.nz (New Zealand) via Seek's
public v5 search API and returns one structured record per job listing:
title, company, location, salary, seniority, work type, and more.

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
# searchQueries, siteKey, where, maxItems, includeDescriptions,
# titleKeyword, locationKeyword, remoteOnly, workType, classificationId
run_input = {
    "searchQueries": ["software engineer", "data analyst"],
    "siteKey": "AU-Main",
    "where": "Sydney NSW",
    "maxItems": 200,
    "includeDescriptions": False,
}

run = client.actor("bovi/seek-jobs-scraper").call(run_input=run_input)

print(f"Run finished: {run['status']}")
print(f"Dataset: https://api.apify.com/v2/datasets/{run['defaultDatasetId']}/items")

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(f"{item.get('title')} — {item.get('company')} — {item.get('salary')} — {item.get('location')}")
