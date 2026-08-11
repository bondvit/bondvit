"""
Yahoo Finance Scraper — Python example (apify-client)

Scrapes live stock quotes and historical OHLCV price data from Yahoo Finance
for stocks, ETFs, crypto, indices, and forex. No API key, no account.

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
# mode, symbols, range, interval, maxItems, adjustedClose, includePrePost

# Example 1: live quote snapshot
quote_input = {
    "mode": "quote",
    "symbols": ["AAPL", "MSFT", "GOOGL", "BTC-USD"],
}

run = client.actor("bovi/yahoo-finance-scraper").call(run_input=quote_input)
print(f"Quote run finished: {run['status']}")
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(f"{item.get('symbol')}: ${item.get('regular_price')} ({item.get('price_change_pct')}%)")

# Example 2: 1-year daily OHLCV history
history_input = {
    "mode": "history",
    "symbols": ["AAPL"],
    "range": "1y",
    "interval": "1d",
    "adjustedClose": True,
}

run = client.actor("bovi/yahoo-finance-scraper").call(run_input=history_input)
print(f"History run finished: {run['status']}")
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(f"{item.get('date')}: close ${item.get('close')} (adj ${item.get('adj_close')})")
