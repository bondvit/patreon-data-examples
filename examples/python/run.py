"""
patreon-scraper — Python example.

    pip install apify-client
    export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
    python run.py

Docs: https://apify.com/bovi/patreon-scraper
"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {   'mode': 'creator',
    'creatorUrls': ['https://www.patreon.com/cgpgrey'],
    'searchQuery': 'true crime podcast',
    'maxItems': 100,
    'proxyConfiguration': {'useApifyProxy': False}}

run = client.actor("bovi/patreon-scraper").call(run_input=run_input)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
