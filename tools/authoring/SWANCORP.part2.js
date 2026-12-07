// Swan Corp report, part B-2: the story in charts, what Swan owns, history and corporate actions.
const X = require('./SWANCORP.ctx');
const { C, SA, SQ, n0, n1, price, ps, pSdhi, pLoan, pVer, pRest, pDisc, now, hist, derived, medPost, ltvBase, V, SC, mcap, PEERS, shipEvSalesMed, sdhiEvSales } = X;

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const DH = [...hist, now];
const wf = [pSdhi, pLoan, pVer, pRest, pDisc].map(p => Math.round(ps(p.value)));
wf.push(wf.reduce((s, v) => s + v, 0));
const QS = SQ.filter(q => q.shipRev != null);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: SDHI at market, the rest at book, less a ${derived.base}% discount`, unit: '₹ per Swan share (base case)', x: ['SDHI 89% at market', 'Hazel loan to SDHI', 'Veritas 55% at market', 'Other businesses at book', 'Holdco discount', 'SOTP value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; SDHI at its NSE close and Veritas at its last BSE weekly close before 30-Sep-2026' },
      { type: 'line', title: `Swan's discount to look-through value went from a 106% premium to a ${Math.round(now.disc)}% discount`, unit: 'Discount to look-through value (%)', x: DH.map(r => qlab(r.d)), series: [{ name: 'Discount', values: DH.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'all', min: -120, max: 60, lines: [{ v: derived.base, text: `Base ${derived.base}%: median since the SDHI OFS`, color: '#cf8f1f' }], source: 'GAM Research (method in Valuation); negative = premium' },
    ] },
    { pair: [
      { type: 'column', title: 'Swan\'s market value vs its 89% of SDHI at market', unit: '₹ crore at quarter-end', x: DH.map(r => qlab(r.d)), series: [{ name: 'Swan\'s SDHI stake at market', values: DH.map(r => Math.round(r.sdhiV)), fmt: 'num' }, { name: 'Swan market value', values: DH.map(r => Math.round(r.mcap)), fmt: 'num' }], labels: 'none', source: 'Screener.in weekly closes; NSE closes on 30-Sep-2026' },
      { type: 'column', title: `SDHI's share price: ₹${n0(DH[0].sdhi)} to ₹${n0(now.sdhi)} in 18 months`, unit: 'SDHI close at quarter-end (₹)', x: DH.map(r => qlab(r.d)), series: [{ name: 'SDHI', values: DH.map(r => r.sdhi), fmt: 'num' }], labels: 'all', source: 'Screener.in; NSE' },
    ] },
    { pair: [
      { type: 'column', title: 'Operating profit went negative once the FSRU was sold', unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'EBITDA', values: SA.map(a => a.consEbitda), fmt: 'num' }, { name: 'Profit attributable (incl. one-offs)', values: SA.map(a => a.patAttr), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY25-26' },
      { type: 'column', title: 'The shipyard is restarting: revenue and segment result by quarter', unit: '₹ crore', x: QS.map(q => q.q), series: [{ name: 'Shipyard revenue', values: QS.map(q => q.shipRev), fmt: 'num' }, { name: 'Shipyard result (PBIT)', values: QS.map(q => q.shipEbit), fmt: 'num' }], labels: 'all', source: 'Q1FY27 results (segment table)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'SDHI trades at ~9x the EV/sales of listed shipbuilders', unit: 'EV ÷ FY26 revenue (x), 30-Sep-2026', x: ['Mazagon Dock', 'Cochin Shipyard', 'GRSE', 'SDHI'], series: [{ name: 'EV/sales', values: ['MAZDOCK', 'COCHINSHIP', 'GRSE', 'SWANDEF'].map(s => Math.round(X.evSales(s) * 10) / 10), fmt: 'x' }], labels: 'all', highlight: 'SDHI', source: 'Screener.in (market value at NSE close, Mar-26 borrowings, FY26 revenue); SDHI borrowings include Hazel\'s loan' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against the price and the alternatives', unit: `₹ per share; price ₹${n0(price)}`, x: ['GAM bear', 'GAM base', 'GAM bull', 'Look-through value, no discount', 'SDHI at shipbuilders\' EV/sales (sensitivity)'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, Math.round(ltvBase / X.shReal), Math.round((ltvBase - now.sdhiV + X.sdhiAtPeers) * (1 - derived.base / 100) / X.shReal)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What Swan owns', kicker: 'The business', title: 'A 1909 textile mill that became a holding company for a shipyard',
  blocks: [
    { p: 'Swan Corp (Swan Energy until July 2025) is run by the Merchant family (MD Nikhil Merchant). The listed company itself is small: a textile mill and some real estate, ₹216 cr of standalone revenue in FY26. Almost everything else sits in subsidiaries: a petroleum-trading business in the UAE, an unfinished LNG terminal in Gujarat, and, since December 2024, the Pipavav shipyard it rescued from insolvency. NSE classifies it as Chemicals & Petrochemicals because trading is ~86% of revenue; that label says nothing about where its value is.' },
    { exhibit: { type: 'table', title: 'What Swan owns (30-Sep-2026 values)', head: ['Holding', 'What it does', 'Swan\'s stake', 'Value (₹ cr)', '₹ / Swan share', 'How we value it'], wide: [1, 5], rows: [
      ['**Swan Defence and Heavy Industries** (NSE: SWANDEF)', 'Pipavav shipyard (ex-Reliance Naval): India\'s largest dry dock; FY26 revenue ₹282 cr, EBITDA −₹309 cr', '89.0% (via Hazel Infra)', n0(pSdhi.value), n0(ps(pSdhi.value)), `Market price ₹${n0(now.sdhi)}`],
      ['Hazel Infra\'s loan to SDHI', 'Interest-free funding of SDHI\'s revival', '99%', n0(pLoan.value), n0(ps(pLoan.value)), 'Book (₹1,711 cr at Mar-26)'],
      ['**Veritas (India)** (BSE: 512229)', 'Petrochemical/polymer distribution, Hamriyah terminal; FY26 revenue ₹3,115 cr, PAT ₹20 cr', '55.01%', n0(pVer.value), n0(ps(pVer.value)), `Market price ₹${n1(now.ver)}`],
      ['Jafrabad LNG (Swan LNG, 63%) and Triumph Offshore', 'Terminal 92.86% built, no FSRU; Triumph sold the FSRU (US$399 mn) and has merged into SDHI for preference shares', 'see note', '', '', 'Book, inside "other businesses"'],
      ['Real estate, textiles, Ignivis trading, others', 'Leased parks, Bengaluru projects, Swan Mills, UAE trading', '100%', '', '', 'Book, inside "other businesses"'],
      ['**Other businesses at attributable book**', 'Owners\' equity less the shipyard and Veritas, Mar-26', '', n0(pRest.value), n0(ps(pRest.value)), 'Net of their debt and tax provisions'],
      { hl: true, cells: ['**Look-through value**', '', '', `**${n0(ltvBase)}**`, `**${n0(ps(ltvBase))}**`, `vs price ₹${n0(price)}: ${Math.round(now.disc)}% below`] },
    ], source: 'AR FY26 (BRSR subsidiary list, AOC-1, note 44), SDHI AR FY26, NSE/BSE closes, GAM Research' } },
    { p: `The arithmetic is stark. Swan's market value on 30-Sep-2026 was ₹${n0(mcap)} cr; its 89% of SDHI alone was worth ₹${n0(pSdhi.value)} cr at SDHI's price. **The market values everything else Swan owns, and part of SDHI, at less than nothing.** Either Swan is very cheap, or SDHI's price (set by a ~10% free float, ~${Math.round(sdhiEvSales)}x EV/sales against ~${n1(shipEvSalesMed)}x for listed defence yards) is not one the market believes. Our valuation has to take a view on both.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from cotton mill to LNG to shipbuilding',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.history.map(h => [h.date, h.event, {
        'Feb-2024': 'Share count 26.39 cr → 31.35 cr (+19%); debt cut; promoters diluted',
        'Oct-2024': '₹1,808 cr gain in FY25; FY25 EBITDA −₹141 cr as charter income ended',
        'Jan-2023': 'Revenue x3 in FY23-24 as trading was consolidated',
        'Dec-2024 / Jan-2025': 'SDHI consolidated from FY25; ₹321 cr capital reserve on consolidation (AR FY25)',
        '6-Aug-2026': 'No new SDHI equity; Swan swaps Triumph\'s ₹1,671 cr net worth for SDHI preference shares',
      }[h.date] || '']),
    ], source: 'AR FY24-26, SDHI AR FY26, exchange filings (QIP 29-Feb-2024; name change 29-Jul-2025; scheme 22-Nov-2024), NCLT order reported 8-Aug-2026' } },
    { callout: `**Corporate actions and the share count.** 31,34,56,886 shares since the Feb-2024 QIP; AR FY26 confirms no preferential issue, QIP or warrants in FY25-26, so no share-count adjustment is needed at 30-Sep-2026. Dividend ₹0.15 a share for FY26. The actions that matter happen one level down: SDHI's OFS (Mar-2026; Hazel 94.91% → 89.90%, and a further ~15% must be sold to reach 25% public float), and the Triumph Offshore merger into SDHI (Aug-2026), which pays Swan in SDHI redeemable preference shares rather than equity.` },
  ],
};

module.exports = { narrative, business, history };
