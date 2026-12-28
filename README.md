# Storefront checks

Four standalone pages for reviewing store promotions, AI-edited product titles and inventory. Run locally by opening an HTML file in a modern desktop browser. No build, account, tracking script or API key required.

| File | What it checks | Try it online |
|---|---|---|
| index.html | Contribution, target price and affordable cost per click for one order | [English](https://price-ruler-tw-28.charchar.chatgpt.site/) |
| zh.html | 單筆折扣、廣告費與目標貢獻 | [繁體中文](https://price-ruler-tw-28.charchar.chatgpt.site/zh.html) |
| catalog.html | Two titles, selected measurements, protected term and claims | [Compare titles](https://price-ruler-tw-28.charchar.chatgpt.site/catalog.html) |
| [inventario.html](inventario.html) | Reposición, datos faltantes y SKU duplicados en Excel | [Español](https://price-ruler-tw-28.charchar.chatgpt.site/inventario.html?utm_source=github_readme&utm_campaign=stock_es) |

## 20% off 翻成兩折，售價會差多少？

原價 NT$1,000，省 20% 後應付 NT$800。若寫成兩折，顧客會以為只要付 NT$200。打開[繁中試算](https://price-ruler-tw-28.charchar.chatgpt.site/taiwan.html?utm_source=github_readme&utm_campaign=tw_copy)，把英文折扣改成 15% off，確認售價為 NT$850。再切換到「最高折扣」，看看漏掉「指定商品」會多承諾什麼。

[25 秒折數教學](https://youtube.com/shorts/a4ePfBUR9ik) · [校稿實錄](https://youtu.be/jOgwAczCtcQ)（示範我們另售的離線工具）

如果你的賣場常遇到其他折扣寫法，歡迎在 [Issues](https://github.com/marsb03/storefront-checks/issues) 留一組虛構原文、譯文、預期售價和大致筆數。請勿提供客戶資料、真實折扣碼或未公開活動。

## ¿Cuánto cuesta reponer el inventario?

Pega cuatro columnas sin encabezado desde Excel o Google Sheets. Usa SKU, existencias, mínimo y costo unitario en ese orden. Se admiten hasta 500 filas en una moneda. Centavos con coma o punto, sin separador de miles.

El ejemplo deja fuera dos filas con el mismo SKU y otra sin existencias registradas. Para las tres filas válidas faltan **7 unidades** y el costo parcial es **18,75**. Cambia la celda vacía de 0015 a 0 y pulsa **Revisar**. Ahora faltan **10 unidades** y el costo parcial es **42,75**. Revisa los duplicados antes de hacer un pedido.

¿Usas el mismo SKU en varios almacenes? [Cuéntanos cómo los distingues](https://github.com/marsb03/storefront-checks/issues) con filas ficticias. No compartas archivos de clientes ni datos reales.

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
