// Leela Palaces report, part 2: business, history and the IPO, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./THELEELA.ctx');
const { C, D, ROOT, n0, n1, Q1, FY26 } = X;
const PF = C.portfolio, IN = D.industry;

const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables;
const q1g = sym => { const q = scr(sym).quarters, r = q.rows.Sales, i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i >= 0 && j >= 0 ? Math.round((r[i] / r[j] - 1) * 1000) / 10 : null; };
const margin26 = sym => { const t = scr(sym)['profit-loss'], i = t.periods.indexOf('Mar 2026'); return Math.round(t.rows['Operating Profit'][i] / t.rows.Sales[i] * 1000) / 10; };
const IND = ['THELEELA', 'INDHOTEL', 'ITCHOTELS', 'EIHOTEL', 'CHALET', 'LEMONTREE'];

const business = {
  id: 'business', nav: 'What Leela does', kicker: 'The business', title: 'Five palaces make most of the money; the brand earns fees from hotels that others own',
  blocks: [
    { p: `Leela is a pure luxury hotel company. **It owns hotels:** palaces in Bengaluru, Chennai, New Delhi, Jaipur and Udaipur (1,224 keys) and, since March 2026, a 71-key resort in Coorg. A key is a hotel room. Guests pay for rooms (₹${n0(FY26.streams.room)} cr, ${Math.round(FY26.streams.room / FY26.revenue * 100)}% of FY26 revenue) and for food, drinks and banquets (₹${n0(FY26.streams.fnb)} cr, ${Math.round(FY26.streams.fnb / FY26.revenue * 100)}%). **It runs hotels for others** under "The Leela" name and earns a share of their revenue and profit (₹${n0(FY26.streams.fees)} cr, ${Math.round(FY26.streams.fees / FY26.revenue * 100)}%). **The rest** (₹${n0(FY26.streams.others)} cr) is staff services, shop rents in the hotels and similar. It also holds shares in three ventures that are not in revenue: 25% of a hotel on The Palm in Dubai, 50% of a planned hotel in Mumbai's BKC business district and 50% of one being rebuilt in Srinagar. At 30-Jun-2026 the portfolio was ${PF.jun26.operatingHotels} open hotels with ${n0(PF.jun26.operatingKeys)} keys and ten more signed (${n0(PF.jun26.pipelineKeys)} keys incl. extensions), about half owned (counting the ventures in full) and half managed.` },
    { exhibit: { type: 'table', title: 'The five owned palaces (FY25, the last year with hotel-by-hotel figures)', head: ['Hotel', 'Keys', 'Occupancy', 'Average room rate (₹)', 'RevPAR (₹)'], rows: PF.owned.map(r => [r[0], n0(r[1]), `${r[2].toFixed(1)}%`, n0(r[3]), n0(r[4])]), source: 'Red Herring Prospectus, 20-May-2025, pp.41-42' } },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 revenue growth: the fastest of the listed hotel companies shown', unit: 'Consolidated revenue growth, Jun-2026 quarter, year on year (%)', x: IND.map(X.shortName), series: [{ name: 'Growth', values: IND.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'The Leela', source: 'Screener.in (Leela includes the Coorg resort bought in Mar-2026; Chalet\'s year-ago base included flat sales)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: Leela is at the top', unit: 'EBITDA margin, FY26 (%)', x: IND.map(X.shortName), series: [{ name: 'Margin', values: IND.map(margin26), fmt: 'pct' }], labels: 'all', highlight: 'The Leela', source: 'Screener.in (consolidated)' },
    ] },
    { callout: '**Why the mix matters:** three hotels (Bengaluru, New Delhi and Chennai) bring in more than ~70% of revenue (CRISIL, 8-Apr-2026). A bad year in one city matters. Fees need almost no capital but are only 6% of revenue today; they become important only when Dubai, Jaisalmer and the Mumbai residences are open.' },
  ],
};

const history = {
  id: 'history', nav: 'History & the IPO', kicker: 'History', title: 'Bought out of a debt-heavy family company in 2019, listed in June 2025: what that does to the numbers',
  blocks: [
    { p: `The Leela brand dates from 1986. Its former owner, Hotel Leelaventure (now HLV Ltd), sold four palaces, the management business and the brand to a Brookfield property fund in October 2019; the Jaipur palace was added in 2021-23. Brookfield put these companies together under Schloss Bangalore Ltd, listed it on 2-Jun-2025 and renamed it Leela Palaces Hotels & Resorts. The IPO raised ₹3,500 cr at ₹435 a share: ₹2,500 cr of new shares for the company and ₹1,000 cr sold by the promoter. The stock opened below the issue price, at ₹406.` },
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'Event'], wide: [1], rows: [...C.history.map(h => [h[0], h[1]]), ['2025-10-14', 'Dubai purchase and the new BKC structure announced with Q2FY26 results'], ['2026-08-31', 'Jefferies initiates at ₹675; the stock rises as much as 5%']].sort((a, c) => (a[0].slice(0, 7) < c[0].slice(0, 7) ? -1 : 1)), source: `${C.historySrc}; Business Standard; Reuters via Zerodha` } },
    { callout: '**What this means for our numbers.** (1) Price history starts in June 2025: about 16 months, of which we use 13 for the multiple. That is thin, and we say so in the valuation chapter. (2) Profits before the IPO carried ₹360-460 cr a year of interest on the old debt: FY23-24 losses and FY25\'s ₹1.73 of EPS are no guide to earning power. (3) Screener\'s FY20-22 columns show one hotel only, so our history starts in FY23. (4) There are 33.40 crore shares; no split, bonus or buy-back since listing.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Demand for luxury rooms is still ahead of supply, but hotel stocks de-rated in 2026 and new rooms arrive from 2027-28',
  blocks: [
    { p: `Indian hotels are in a long upcycle. ICRA (29-Sep-2026) expects industry revenue growth of ${IN.icra.fy27RevGrowth} in FY27 after ~${IN.icra.fy26RevGrowthPct}% in FY26, with occupancy of ${IN.icra.fy27OccPct}. HVS Anarock's July-2026 monitor put the June-2026 average rate at ${IN.hvs.jun26Arr} and occupancy at ${IN.hvs.jun26Occ}. July was stronger still: India RevPAR +17.6% and Delhi +26.6% (STR data quoted by Morgan Stanley, 20-Aug-2026). Luxury does better than the average: in FY26 luxury RevPAR rose ~6% to ₹11,638, and Leela's own rose ${FY26.revparGrowthPct}%. Supply is the question for later: ${n0(IN.hvs.h1cy26SigningsKeys)} branded keys were signed in the first half of 2026 against ${n0(IN.hvs.h1cy26OpeningsKeys)} opened. The West Asia conflict hurt foreign arrivals from March 2026 and cut occupancy and rates at the Dubai hotel where Leela now has a stake (Q1FY27 call).` },
    { pair: [
      { type: 'line', title: 'Leela\'s RevPAR against the luxury market: 1.2x to 1.6x, highest in the peak season', unit: 'Leela owned-hotel RevPAR ÷ India luxury RevPAR (x)', x: ['Q1FY24', 'Q2FY24', 'Q3FY24', 'Q4FY24', 'Q1FY25', 'Q2FY25', 'Q3FY25', 'Q4FY25', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Premium', values: [1.2, 1.4, 1.4, 1.5, 1.2, 1.3, 1.4, 1.5, 1.3, 1.5, 1.6, 1.6, 1.4], fmt: 'x' }], labels: 'ends', min: 1, max: 1.8, source: 'Q4FY26 deck p.45; Q1FY27 deck p.37 (CoStar data)' },
      { type: 'hbar', title: 'Hotel stocks sit below their averages of the past year; Leela does not', unit: `Trailing EV/EBITDA on ${X.ASOF_TXT} vs median since 1-Sep-2025 (%)`, x: IND.map(X.shortName), series: [{ name: 'Move', values: IND.map(s => Math.round(X.drEv[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'The Leela', source: 'Screener.in; GAM Research' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the luxury upcycle reach Leela? Yes, fully; the open question is how much of it is already in the price',
  blocks: [
    { exhibit: { type: 'table', title: 'Industry tailwinds and whether they reach Leela', head: ['Tailwind', 'Reaches Leela?', 'Evidence'], wide: [2], rows: [
      ['More wealthy Indian travellers', 'Yes', `Q1FY27 RevPAR +${Q1.revparGrowthPct}% (same hotels +${Q1.sameStoreRevparGrowthPct}%) with foreign travel weak; domestic room revenue grew 25% (Q1FY27 deck)`],
      ['Few new luxury hotels in big cities', 'Yes, until ~2028', `RevPAR ${FY26.revparPremiumX}x the luxury market in FY26; Leela's own openings also come in CY27-30`],
      ['Weddings, events and dining', 'Yes', `Food and beverage +${Q1.streamGrowthPct.fnb}% in Q1FY27 incl. Coorg; 36% of FY26 revenue`],
      ['Owners want strong brands to run their hotels', 'Partly', `Fees +${Q1.streamGrowthPct.fees}% in Q1FY27, but only ${Math.round(FY26.streams.fees / FY26.revenue * 100)}% of FY26 revenue; few contracts at the luxury end`],
      ['Foreign tourists', 'Hurt in 2026', 'West Asia conflict; Dubai venture loss-making in Q1FY27'],
    ], source: 'Company decks and calls; CoStar via the company; GAM Research' } },
    { callout: '**Verdict:** the tailwind is real and Leela catches more of it than any listed peer we cover. That is why the stock re-rated from ~15x to ~21x forward EBITDA between April and September 2026. Our caution is about paying for it twice.' },
  ],
};

module.exports = { business, history, industry, tailwind };
