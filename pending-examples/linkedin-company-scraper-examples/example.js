/**
 * LinkedIn Company Scraper — JavaScript example (apify-client)
 *
 * Scrapes LinkedIn's public company pages for exact employee counts, company
 * type, size range, specialties, tagline, industry, full headquarters
 * address, description, website, founded year, funding rounds, logo, and
 * featured employee IDs. No login required.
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
// companies, maxCompanies, enrichEmployees, proxyConfiguration
const input = {
    companies: ['microsoft', 'stripe', 'openai'],
    enrichEmployees: false,
};

const run = await client.actor('bovi/linkedin-company-scraper').call(input);

console.log(`Run finished: ${run.status}`);
console.log(`Dataset: https://api.apify.com/v2/datasets/${run.defaultDatasetId}/items`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();

for (const item of items) {
    console.log(`${item.company_name} — ${item.employee_count} employees (${item.employee_count_source}) — ${item.industry}`);
}
