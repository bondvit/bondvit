"""
LinkedIn Company Scraper — Python example (apify-client)

Scrapes LinkedIn's public company pages for exact employee counts, company
type, size range, specialties, tagline, industry, full headquarters address,
description, website, founded year, funding rounds, logo, and featured
employee IDs. No login required.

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
# companies, maxCompanies, enrichEmployees, proxyConfiguration
run_input = {
    "companies": ["microsoft", "stripe", "openai"],
    "enrichEmployees": False,
}

run = client.actor("bovi/linkedin-company-scraper").call(run_input=run_input)

print(f"Run finished: {run['status']}")
print(f"Dataset: https://api.apify.com/v2/datasets/{run['defaultDatasetId']}/items")

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(f"{item.get('company_name')} — {item.get('employee_count')} employees "
          f"({item.get('employee_count_source')}) — {item.get('industry')}")
