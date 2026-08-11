/**
 * Upwork Talent Scraper — JavaScript example (apify-client)
 *
 * Searches Upwork's public, logged-out talent directory and returns one
 * structured record per freelancer: exact lifetime earnings, hourly rate,
 * job counts, top-rated badges, granular location, and skills.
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
// searchQueries, searchUrls, maxProfiles, country
const input = {
    searchQueries: ['python developer', 'shopify expert'],
    maxProfiles: 50,
    country: 'us',
};

const run = await client.actor('bovi/upwork-talent-scraper').call(input);

console.log(`Run finished: ${run.status}`);
console.log(`Dataset: https://api.apify.com/v2/datasets/${run.defaultDatasetId}/items`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();

for (const item of items) {
    const name = item.short_name || item.first_name;
    console.log(`${name} — $${item.hourly_rate_usd}/hr — $${item.total_earnings_usd} lifetime earnings — ${item.country}`);
}
