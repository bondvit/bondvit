/**
 * Yahoo Finance Scraper — JavaScript example (apify-client)
 *
 * Scrapes live stock quotes and historical OHLCV price data from Yahoo
 * Finance for stocks, ETFs, crypto, indices, and forex. No API key.
 *
 * Install:
 *   npm install apify-client
 *
 * Run:
 *   APIFY_TOKEN=<your token> node example.js
 */

import { ApifyClient } from 'apify-client';

const client = new ApifyClient({
    token: process.env.APIFY_TOKEN || '<YOUR_APIFY_TOKEN>',
});

// Real input fields from this actor's input schema (.actor/input_schema.json):
// mode, symbols, range, interval, maxItems, adjustedClose, includePrePost

// Example 1: live quote snapshot
const quoteInput = {
    mode: 'quote',
    symbols: ['AAPL', 'MSFT', 'GOOGL', 'BTC-USD'],
};

let run = await client.actor('bovi/yahoo-finance-scraper').call(quoteInput);
console.log(`Quote run finished: ${run.status}`);
let { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
    console.log(`${item.symbol}: $${item.regular_price} (${item.price_change_pct}%)`);
}

// Example 2: 1-year daily OHLCV history
const historyInput = {
    mode: 'history',
    symbols: ['AAPL'],
    range: '1y',
    interval: '1d',
    adjustedClose: true,
};

run = await client.actor('bovi/yahoo-finance-scraper').call(historyInput);
console.log(`History run finished: ${run.status}`);
({ items } = await client.dataset(run.defaultDatasetId).listItems());
for (const item of items) {
    console.log(`${item.date}: close $${item.close} (adj $${item.adj_close})`);
}
