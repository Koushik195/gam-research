// AFFLE report, part 2: what the company does (CPCU model, platforms, OEM/on-device), history, the ad-tech industry and the
// internet peers. The CPCU engine, gross margin and acquisitions are in part2b (re-exported here).
const X = require('./AFFLE.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, A26, PG, P, shortName, mcap, price, D, C, INT } = X;
const usdRev26 = FY26.revenueCr / 88.6 * 10; // US$ m at the FY26 average ~Rs88.6 (same rate as our IT reports)

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Affle does: gets apps and brands paying users, and is paid only when a user converts',
  blocks: [
    { p: `Affle runs a set of advertising platforms that find people likely to install an app, register or buy, show them an ad on their phone (inside other apps, on the phone's set-up screens or app store, on connected TVs), and charge the advertiser **only for a converted user** (cost per converted user, **CPCU**). In FY26 it delivered **${n1(FY26.conversionsM)} m conversions at an average ₹${FY26.cpcuRs}** each: CPCU revenue ₹${n0(FY26.cpcuRevenueCr)} cr, ${FY26.cpcuSharePct}% of revenue (${Q1.cpcuSharePct}% in Q1FY27). To deliver them it buys ad space and data from app publishers, phone makers (OEMs), telecom operators and ad exchanges: these **inventory and data costs** were ₹${n0(FY26.inventoryCr)} cr, ${FY26.inventoryPct}% of revenue. What is left (the gross margin, 38%) pays for 626 employees, cloud and sales; EBITDA was ₹${n0(FY26.ebitdaCr)} cr (${FY26.ebitdaPct}%). Because Affle takes the risk that an ad does not convert, its edge is predicting who will convert and filtering out fake (bot) traffic.` },
    { exhibit: { type: 'table', title: 'The platforms (all inside one CPCU business; no separate disclosure)', head: ['Platform', 'What it does', 'Where it came from'], wide: [1, 2], rows: [
      ['Affle MAAS (mobile advertising as a service)', 'In-app ads and app discovery; the original India platform', 'Built in-house (Affle, founded 2005)'],
      ['Appnext', 'On-device app recommendations with phone makers: suggestions at phone set-up, in app stores and system screens ("Dynamic Installs", "First Day Starter Kits")', 'Bought 66.67% for US$17.25 m (2020), the rest for US$8.21 m (from Feb-2022); Israel'],
      ['Jampp', 'Programmatic buying to win back lapsed app users (re-engagement)', 'Bought for US$41.3 m incl. earn-out (Jun/Jul-2021); Argentina/Ireland'],
      ['Mediasmart', 'Programmatic demand-side platform (DSP), incl. connected TV and digital out-of-home', 'Bought for €5.12 m (2020); Spain'],
      ['RevX', 'Retargeting DSP for apps and e-commerce', 'Platform and business assets bought in Jun-2019; US'],
      ['YouAppi', 'Gaming-focused programmatic DSP', 'Bought for US$45 m incl. earn-out (SPA May-2023); US/Israel'],
      ['Vizury', 'Commerce retargeting and push notifications', 'Commerce business bought in 2018; India'],
      ['Newton', 'iOS app growth (incl. Apple Search Ads)', 'Affle platform (AR FY26)'],
      ['AdColony assets', 'Advertising SDK, mediation and publisher integrations: ~100,000 apps, reach of 500 m+ devices in Developed Markets', 'Bought from Digital Turbine for US$4.7 m (Jun-2026)'],
    ].map(r => r.map(rup)), source: 'AR FY26 (platforms, subsidiaries list); company and exchange filings; press (Economic Times, Business Standard, PR Newswire) for deal values; Q1FY27 call (AdColony)' } },
    { pair: [
      { type: 'column', title: `Converted users: 105 m (FY21) to ${n0(FY26.conversionsM)} m (FY26)`, unit: 'Conversions (million)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Conversions', values: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => C.history.conversionsM[y]), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'hbar', title: `Where revenue comes from, FY26: India and emerging markets ${FY26.indiaEmPct}%`, unit: 'FY26 revenue (₹ crore)', x: ['India and Global Emerging Markets', 'Developed Markets'], series: [{ name: 'FY26', values: [FY26.revenueCr * FY26.indiaEmPct / 100, FY26.revenueCr * FY26.dmPct / 100].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 (chairman\'s letter); Q4FY26 presentation' },
    ] },
    { p: `**On-device and OEM (the "3i" push).** The most distinctive part of Affle is the phone itself: through Appnext and its OEM and telecom partnerships, Affle places app suggestions where a new phone is set up and where users search for apps, before Google's or Meta's ads are seen. The company renamed itself **Affle 3i** in Apr-2025 for its "third decade" and describes the plan as "verticalised intelligence": deeper first-party data with direct advertisers, more verticals and more devices (connected TVs, digital out-of-home screens and what it calls "Agentic and Autonomous Intelligent Connected Devices"). Direct advertisers bring ~75-79% of revenue (₹${n0(FY26.directRevCr)} cr in FY26); large agency groups the rest. No customer is above 10% of revenue.` },
    { callout: `**Why this matters for the valuation:** the CPCU model makes Affle look like a performance-marketing utility: revenue moves with the number of conversions advertisers buy, and the margin depends on what Affle pays for inventory and data. That is very different from the IT-services companies whose sector move sets our factor; the internet sensitivity in the valuation chapter shows the answer does not change much.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: from an Indian mobile-ads start-up to a seven-platform global ad-tech group, bought with shareholders\' money',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['2005', 'Anuj Khanna Sohum founds Affle; the Indian listed entity dates from 1994 (CIN)', 'Founder-run ever since'],
      ['2018-2019', 'Buys Vizury\'s commerce business (2018) and RevX\'s assets (Jun-2019)', 'First retargeting platforms'],
      ['Aug-2019', 'IPO at ₹745 (₹149 split-adjusted); listed 8-Aug-2019', '~₹1,900 cr of market value at the IPO price'],
      ['2020', 'Mediasmart (Spain) and 66.67% of Appnext; Covid lifts app use and e-commerce', 'Stock from ₹189 (Mar-2020) to ₹772 (Dec-2020)'],
      ['May-Jul 2021', 'QIP ₹600 cr at ₹5,200 (pre-split); Jampp bought for US$41.3 m', 'The "biggest acquisition to date"; FY22 revenue doubles'],
      ['Oct-2021', '1:5 share split (record date 8-Oct-2021)', 'Per-share data are split-adjusted'],
      ['Jan-May 2022', 'Peak weekly close ₹1,480 (14-Jan-2022), then the growth-stock sell-off to ₹937 (May-2022)', 'Forward P/E from ~60x to ~45x'],
      ['May-Nov 2023', 'YouAppi (US$45 m); Gamnat Pte Ltd invests ₹749 cr at ₹1,085.54', 'Gaming and Developed Markets reach; more cash'],
      ['May/Jun-2024', 'Bobble stake (₹135 cr) classified held for sale; promoter sells 25 lakh shares (~₹322 cr)', 'Bobble later files for insolvency'],
      ['Apr-2025', 'Renamed Affle 3i Ltd (effective 11-Apr-2025)', 'The "third decade" and 10x ambition'],
      ['Aug-2025', 'India bans real-money gaming (RMG) and its advertising', 'A vertical lost; growth ~20% since'],
      ['Sep-2025', 'All-time high weekly close ₹2,145 (19-Sep-2025)', 'Forward P/E ~50x'],
      ['May/Jun-2026', 'Promoter takes a US$170 m bank facility backed by a non-disposal undertaking on its 54.91%; ₹1,100 cr of warrants issued to it at ₹1,487; AdColony assets bought', 'Cash for a "larger" acquisition'],
      ['30-Sep-2026', `Close ₹${n0(price)}`, `~30% below the Sep-2025 peak; ~${Math.round(price / X.epsSep28)}x our Sep-28E EPS`],
    ].map(r => r.map(rup)), source: 'AR FY26; company and exchange filings; press; Screener.in weekly prices (split-adjusted)' } },
  ],
};

const intRows = ['AFFLE', ...INT].map(s => { const g = PG[s], p = P[s], ok = v => (Number.isFinite(v) ? pc1(v) : '–'); return [s === 'AFFLE' ? '**Affle 3i**' : shortName(s), Number.isFinite(g.salesFy26) ? n0(g.salesFy26) : '–', ok(g.fy26), ok(g.cagr3), ok(g.q1yoy), g.opm != null ? `${g.opm}%` : '–', n0(s === 'AFFLE' ? mcap : p.mcapCr), n1(p.pe), n1(p.evEbitda)]; });
const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: a ~US$470 bn mobile-ads market run by Google and Meta; Affle is a niche performance player with ~0.07% of it',
  blocks: [
    { p: `Global advertising is ~US$1 trillion a year, of which ~US$690 bn is digital and ~70% of that (~US$470 bn) on mobile, according to the industry review in Affle's AR FY26; India's total ad spend is ~0.4% of GDP and is expected to grow 10-15% a year. Affle's FY26 revenue (~US$${n0(usdRev26)} m) is a rounding error in that market. Most mobile ad money goes to the "walled gardens" (Google, Meta, Amazon and, in India, also the big apps), which own both the users and the measurement. Independent ad-tech companies compete for the rest: app-install and re-engagement networks and DSPs (AppLovin, Unity/ironSource, Moloco, Liftoff, Digital Turbine on phones; InMobi/Glance in India), plus agencies' own trading desks. Affle's answers are the CPCU model (it carries the conversion risk), the OEM and telecom inventory that the walled gardens do not control, and a 72-73% tilt to India and emerging markets, where these rivals are thinner.` },
    { exhibit: { type: 'table', title: 'Indian listed internet/platform companies (the sensitivity set) and Affle, at the 30-Sep-2026 close', head: ['Company', 'FY26 revenue (₹ cr)', 'FY26 growth', '3-yr CAGR', 'Q1FY27 YoY', 'Q1FY27 EBITDA margin', 'Market value (₹ cr)', 'P/E (trailing)', 'EV/EBITDA'], rows: intRows, source: 'Screener.in (consolidated; P/E and EV/EBITDA from Screener\'s charts at the 30-Sep-2026 close); Just Dial\'s Screener tables end in FY24 (growth not shown); Affle market value on 14.09 cr shares' } },
    { callout: '**No listed Indian peer does what Affle does.** Info Edge, IndiaMART, Just Dial and Matrimony.com are listings and subscription businesses with 20-40% margins and almost no inventory cost; the global ad-tech companies are larger and listed abroad. We use the Indian internet names only as a valuation sensitivity (PLAYBOOK §7c sends a company outside the IT set to the IT set\'s median).' },
  ],
};

module.exports = { business, history, industry, ...require('./AFFLE.part2b') };
