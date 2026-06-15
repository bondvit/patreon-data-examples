# Patreon Data — examples

Runnable examples for the **[Patreon Scraper – Profiles, Tiers & Posts | $1.50/1K](https://apify.com/bovi/patreon-scraper)** on Apify.

Scrape **Patreon creator profiles**, **membership tiers**, **patron counts**, **earnings estimates**, and **public posts with media** — no login, no API key, no proxy. Four modes: creator, posts, search, post-by-URL. Data from Patreon's own JSON:API, with an SSR fallback for resilience.

## What you get per record
`avatar_url` · `campaign_id` · `comment_count` · `content_text` · `cover_url` · `created_at` · `creation_count` · `creation_name` · `creator_name` · `currency` · `data_source` · `edited_at` · `est_monthly_cents` · `is_monthly` · `is_nsfw` · `is_paid` · `is_public` · `like_count` · `max_tier_cents` · `media` · `min_tier_cents` · `one_liner` · `paid_member_count` · `parse_confidence` · `patron_count` · `pledge_url` · `post_id` · `post_type` · `post_url` · `published_at` · `published_at_post` · `record_type` · `scraped_at` · `social_links` · `summary` · `teaser_text` · `tier_count` · `tiers` · `title` · `url` · `vanity` · `warnings`

## Quickstart
1. Get your Apify token: <https://console.apify.com/account/integrations>
2. Run a language example below. Both call the actor and print the results.

| Example | File |
|---|---|
| Python (`apify-client`) | [`examples/python/run.py`](examples/python/run.py) |
| JavaScript (`apify-client`) | [`examples/javascript/run.js`](examples/javascript/run.js) |
| Sample output (real records) | [`examples/sample_output.json`](examples/sample_output.json) |

## Example input
```json
{
  "mode": "creator",
  "creatorUrls": [
    "https://www.patreon.com/cgpgrey"
  ],
  "searchQuery": "true crime podcast",
  "maxItems": 100,
  "proxyConfiguration": {
    "useApifyProxy": false
  }
}
```

## Links
- **Actor on Apify Store:** <https://apify.com/bovi/patreon-scraper>
- **Apify client docs:** [Python](https://docs.apify.com/api/client/python/) · [JavaScript](https://docs.apify.com/api/client/js/)

---
_MIT-licensed examples. The actor runs on the caller's Apify account (you pay platform compute + per-result)._
