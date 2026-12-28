# Storefront checks

Three standalone pages for reviewing store promotions and AI-edited product titles. Run locally by opening an HTML file in a modern desktop browser. No build, account, tracking script or API key required.

| File | What it checks | Try it online |
|---|---|---|
| index.html | Contribution, target price and affordable cost per click for one order | [English](https://price-ruler-tw-28.charchar.chatgpt.site/) |
| zh.html | 單筆折扣、廣告費與目標貢獻 | [繁體中文](https://price-ruler-tw-28.charchar.chatgpt.site/zh.html) |
| catalog.html | Two titles, selected measurements, protected term and claims | [Compare titles](https://price-ruler-tw-28.charchar.chatgpt.site/catalog.html) |

## Reproduce the examples

- A list price of 990 with a 10% discount and an 8% fee gives 819.72 before fixed costs. Subtract 650 including ad spend to get 169.72. At a target of 200 and 2% conversion, the maximum CPC rounded down is 1.79.
- Change “Nova+ 250 ml” to “Nova waterproof 500 ml”. With Nova+ protected, check that all three differences appear. Test the Chinese example too.

Run `node test.cjs` from the project folder for deterministic numerical and text regression checks. Uses Node built-ins and a simulated DOM. No browser rendering tests included.

## Limits

One currency and a flat fee rate per order. Title checks are heuristics, not a verification of product claims. Inputs stay on device. External store links use campaign parameters and never include your input values. Please use synthetic examples in issues. Do not upload customer data.

## Can the customer pick up the bundle today?

One gift box takes a mug and two tea packs. The shop has six mugs and no tea. A second location has twelve tea packs. Across both locations you have supplies for six boxes. At the pickup desk you can make zero. Move two tea packs to the shop and try again. Local capacity rises to one while total capacity stays at six.

[Try our free Pickup Check](https://price-ruler-tw-28.charchar.chatgpt.site/pickup.html?utm_source=github_readme&utm_campaign=pickup) · [Watch the 18-second walkthrough](https://youtube.com/shorts/_8mnQu0ZCMI)

Use available stock after reservations. Count only other locations under Elsewhere. If your recipe behaves differently, share a fictional example in Issues with the recipe, stock at each location and expected result. Leave out store and customer identifiers.

## Optional offline editions

We also sell [bulk promotion checks](https://marsbee.gumroad.com/l/likzno?utm_source=github_readme&utm_medium=owned&utm_campaign=margin_check) and [CSV title review](https://marsbee.gumroad.com/l/bovbcl?utm_source=github_readme&utm_medium=owned&utm_campaign=title_audit). Both are independent of these free pages.

This code was created with AI assistance. All examples are synthetic.
