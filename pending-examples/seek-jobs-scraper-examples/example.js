/**
 * Seek Jobs Scraper — JavaScript example (apify-client)
 *
 * Searches Seek.com.au (Australia) and Seek.co.nz (New Zealand) via Seek's
 * public v5 search API and returns one structured record per job listing:
 * title, company, location, salary, seniority, work type, and more.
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
// searchQueries, siteKey, where, maxItems, includeDescriptions,
// titleKeyword, locationKeyword, remoteOnly, workType, classificationId
const input = {
    searchQueries: ['software engineer', 'data analyst'],
    siteKey: 'AU-Main',
    where: 'Sydney NSW',
    maxItems: 200,
    includeDescriptions: false,
};

const run = await client.actor('bovi/seek-jobs-scraper').call(input);

console.log(`Run finished: ${run.status}`);
console.log(`Dataset: https://api.apify.com/v2/datasets/${run.defaultDatasetId}/items`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();

for (const item of items) {
    console.log(`${item.title} — ${item.company} — ${item.salary} — ${item.location}`);
}
