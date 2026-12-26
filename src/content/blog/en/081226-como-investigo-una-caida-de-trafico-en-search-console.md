---
title: 'My blog lost 45% of its Google clicks: where I started'
description: 'A real example from gndx.dev: find the page behind a traffic drop and check Search Console before changing your site.'
heroImage: '/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/portada-en.webp'
pubDate: '2026-12-08T19:00:00.000Z'
authors: ['gndx']
categories: ['tools']
tags: ['seo', 'search console', 'blog']
---

I went from 252 Google clicks in October to 139 in November. My first question wasn't “What do I need to redesign?” It was **did every page lose clicks, or did a few pages drive the drop?**

One guide gave me a place to start: my [English tutorial on installing NVM on Ubuntu 20.04](/en/blog/instalar-nvm-en-ubuntu-20-04/).

| What I measured | October | November | Change |
| --- | ---: | ---: | ---: |
| Google clicks to gndx.dev | 252 | 139 | −113 |
| Clicks to the English NVM tutorial | 76 | 27 | −49 |
| Clicks to the rest of the site | 176 | 112 | −64 |

That tutorial accounts for **43% of the lost clicks**, not the entire drop. Meanwhile, my [guide to making Reels with AI](/blog/141126-asi-hago-mis-reels-con-ia/) gained four clicks. A decline across the site doesn't mean every page is losing ground.

![Google clicks to gndx.dev fell 45%, from 252 to 139.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/portada-en.webp)

## Step 1 · Find the page that drove the drop

![The English NVM guide lost 49 clicks and the other pages lost 64, for a total of 113.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/perdida-en.webp)

In Search Console, open **Performance → Search results**, select **Web** as the search type, and compare October with November. In **Pages**, sort by the change in clicks, not just by which URLs got the most traffic.

If you prefer a spreadsheet, export both periods, join the rows by URL, and calculate November clicks minus October clicks. Sort from the steepest drop. Start with the page that accounts for a meaningful share of the loss, and compare it with a page that held steady.

## Step 2 · Check which searches showed that page

![Check demand, country mix and search results as impressions, position or CTR change.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/consultas-en.webp)

Filter by the exact URL and open **Queries**. For the queries that lost the most clicks, look at impressions, average position and click-through rate (CTR), the share of impressions that turned into clicks.

- **Fewer impressions at a similar position:** the page showed up less often. Demand or the mix of searches may have changed. It isn't proof that Google lowered your ranking.
- **Worse positions for the same queries:** that's a sign of lost visibility. Break the results down by country or device if the mix changed.
- **Similar position and impressions, lower CTR:** look at how your result appears and what else shows up on Google. Don't assume the title is at fault.

Then group the daily data into full weeks. If the decline started before a deployment, that deployment didn't start it. If the timing matches, it's a clue, not proof. If you suspect an indexing problem, use **URL Inspection** to see the current status and which URL Google considers the main one.

## What I could fix without waiting

![The NVM example moved from Node.js 14 to Node.js 24 LTS at the same URL.](/blog/081226-como-investigo-una-caida-de-trafico-en-search-console/version-en.webp)

The NVM guide still used Node.js 14 as its LTS example. That's something I could verify without more data, so I updated the commands and used Node.js 24 LTS without changing the URL people already find.

I still can't say **why** the page lost clicks or how many the update might bring back. My next step is to compare queries and weeks for that one tutorial before changing more pages. If you're dealing with a similar drop, start there: one URL, a few queries and a hypothesis you can test.

[Google's guide to debugging search traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
