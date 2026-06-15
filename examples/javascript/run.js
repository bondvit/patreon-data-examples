/**
 * patreon-scraper — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/patreon-scraper
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
    "mode": "creator",
    "creatorUrls": [
        "https://www.patreon.com/cgpgrey"
    ],
    "searchQuery": "true crime podcast",
    "maxItems": 100,
    "proxyConfiguration": {
        "useApifyProxy": false
    }
};

const run = await client.actor('bovi/patreon-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
