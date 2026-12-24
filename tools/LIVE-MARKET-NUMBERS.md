# Live market numbers on the list pages

The home page (initiating coverage) and the coverage library show today's market numbers.
The reports themselves do not: each report keeps the price, market cap and P/E of its own date.
Code: `src/live-market.js`. Run `node src/live-market.js` to fetch the latest closes now and print the checks.

## Where the numbers come from

| Input | Source | Refreshed |
|---|---|---|
| CMP (₹) | Latest official closing price: NSE bhavcopy (equity series, plus REIT and InvIT units); BSE bhavcopy for BSE-only companies (numeric symbols, e.g. 544467 NSDL) | Every trading evening. The app looks for the file at start-up and then every hour, after 17:30 IST. The library's "Refresh prices" button looks straight away. |
| Shares (crore) | Screener market cap ÷ Screener price, both on the day of the last Screener fetch | With each Screener fetch |
| TTM EPS (₹) | EPS of the last four reported quarters added together (Screener quarterly results); bridged from the last fiscal year when a quarter is missing | With each Screener fetch, so after each results season |
| Book value per share (₹) | Screener "Book Value" (latest balance sheet) | With each Screener fetch |
| ROCE, quarter growth | Screener: ROCE; latest quarter's sales and net profit against the same quarter a year earlier | With each Screener fetch |

Stored in `data/market/latest-close.json` (closes) and `data/market/fundamentals.json` (per-company inputs, rebuilt automatically when a company's `screener.json` changes).

## Formulas

- **Market cap (₹ crore)** = CMP × shares (crore)
- **P/E** = CMP ÷ TTM EPS. Shown as **n.m.** when TTM EPS is zero or negative (a loss). When a quarter is missing from Screener's chain (common for recent listings), TTM EPS is bridged from the last fiscal year: FY EPS + this year's reported quarters − the same quarters a year earlier, all reported EPS (added 24-Dec-2026: NSE, SBIFUNDS, MANIPALHOS; ATHERENERG shows n.m.). Left blank only when the EPS data are faulty (VAML: pre-listing quarters on a tiny share count).
- **P/B** (lenders: banks, NBFCs, housing finance) = CMP ÷ book value per share
- **Upside (%)** = (target ÷ CMP − 1) × 100
- **Rating at today's price** (shown as "rule: X" when it differs from the published rating): BUY if upside ≥ +15%, HOLD from −5% to +15%, SELL below −5%. The published rating and target change only when we publish.

## Bonus issues and splits

After a bonus or split the price falls by the factor, so the old per-share numbers must be put on the new basis:

- **Target per share** = published target ÷ factor, for a target published before the ex-date. The page shows "restated", and the published figure appears on hover.
- **Shares** × factor, **EPS** and **book value** ÷ factor, only when Screener's data was fetched before the ex-date (Screener restates its history after it).

Factors are listed in `data/market/share-changes.json` (factor = shares after ÷ shares before; 1:1 bonus = 2, 1:10 split = 10). At 23-Dec-2026 it lists JSW Dulux (1:10 split, ex 22-Oct), Concord Biotech (1:1 bonus, ex 4-Nov), Tech Mahindra (1:1 bonus, ex 30-Nov) and Choice International (1:1 bonus, ex 18-Dec).
`node src/live-market.js` prints a CHECK line for a stock whose price no longer fits its published price or its Screener price, which usually means a bonus or split that is not yet on file. Confirm it, then add a line to the file.

Decided 23-Dec-2026: P/E stays on reported EPS. Note: Screener's own P/E leaves out exceptional (one-off) items, so for a company with a large one-off gain or loss in the last four quarters our P/E differs from Screener's (e.g. ABB: 53x on reported EPS vs about 101x excluding a ₹1,442 crore Mar-2026 gain).

## Website

The website is a static copy, so it shows the closes from its last export. A daily refresh there needs a daily deploy.
