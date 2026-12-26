---
title: "I built an app with AI. Is it ready for production?"
description: "Use two test accounts and sample data to check permissions, duplicate submissions and recovery before inviting your first users."
heroImage: '/blog/app-con-ia-a-produccion/portada-en.webp'
pubDate: '2026-12-25T17:00:00Z'
categories: ['software development', 'artificial intelligence']
tags: ['vibecoding', 'web development']
---

Your demo works. You can create an account and save your first entry. Now open a second browser and create another account.

That’s the first thing I’d do before sending the link to a customer.

Suppose you used [vibe coding](/en/blog/que-es-vibecodear-y-por-que-esta-tan-de-moda/) to build a dinner bill splitter. You just added a way to save each group’s expenses. Who can see them?

![Four checks before launching an AI-built app.](/blog/app-con-ia-a-produccion/portada-en.webp)

## 1. Try two accounts

![Luis can only see Ana’s private dinner while he has access.](/blog/app-con-ia-a-produccion/permisos-en.webp)

Use a test version of your app, two accounts you control and fictional data. Call the accounts Ana and Luis.

- Ana creates a dinner called Friday and adds a $90 expense.
- Luis signs in from another browser. His list should be empty.
- Ana shares the regular dinner URL without inviting Luis. If the group is private, he should still see no expenses.
- Ana invites Luis and later removes him. When Luis refreshes, the data should be unavailable again.

If any check fails, pause the launch. Review access rules on the server and in the database. Hiding a button only changes what appears on screen.

## 2. Save the same expense twice

![Retrying a $90 expense should leave the total at $90 instead of $180.](/blog/app-con-ia-a-produccion/reintento-en.webp)

Tap Save twice on a phone. Then retry as if the connection had dropped before the confirmation came back.

If the total is $180, give each operation an identifier and have the server recognize retries. Make sure you can still add two separate expenses of the same amount.

## 3. Find out what happens when AI fails

![Correct a blurry receipt or type the amount when AI is unavailable.](/blog/app-con-ia-a-produccion/manual-en.webp)

If your app reads receipts, try a blurry photo. Can you correct the amount before saving? Can you enter it manually if the service runs out of credits?

For this demo I’d make automatic scanning optional. People should still be able to split dinner when the provider takes too long to respond.

## 4. Rehearse a rollback

![Restore separately and check totals and permissions with the previous release.](/blog/app-con-ia-a-produccion/retorno-en.webp)

Back up the test data and restore it in a separate environment. Check the dinner total and both accounts’ permissions. Then try the previous release against the restored data and verify it can still read it.

Write down the steps and how long they took. That record will come in handy if a future release breaks expense history.

## When should you invite people?

Start with a small group once you’ve verified access, totals and recovery. Give them a way to report problems and check your cost per receipt before opening registration.

Still deciding what to include? Here’s [how to scope your MVP](/en/blog/como-cotizar-un-mvp/). If you want me to review your prototype with you, [explore GNDX Studio’s development services](/en/servicios/).
