// Dabur report, part 3: one chapter per India vertical: Home & Personal Care, Healthcare, Foods & Beverages (seasonality, Badshah).
const X = require('./DABUR.ctx');
const { C, SQ, n0, n1, rup, YRS, build, BL, AS } = X;
const Q = C.q1fy27, AQ = C.acquisitions;
const qv = (k, from = 4) => SQ.slice(from).map(q => q[k] ?? null);
const QL5 = SQ.slice(4).map(q => q.q);
const fwd = k => [BL.base[k], ...build[k]].map(Math.round);

const hpc = {
  id: 'hpc', nav: 'Home & Personal Care', kicker: 'Core business', title: 'Home & Personal Care: the growth engine again, with hair oils gaining share; but half of today\'s hair-oil growth is price',
  blocks: [
    { p: `HPC is ₹${n0(BL.base.hpc)} cr (FY26), 51% of India FMCG sales: hair care 20% of India sales (Dabur Amla, Vatika, Anmol, Almond and shampoos), oral care 19% (Dabur Red, Meswak, Herb'l, Lal Dant Manjan), home care 8% (Odonil, Odomos, Sanifresh) and skin care 4% (Gulabari, OxyLife, Fem). Growth picked up through FY26: +5% (Q1), +8.9% (Q2), +10.6% (Q3), +16.8% (Q4) and +12.3% in Q1FY27. Hair oils did most of the work (+19% in Q3FY26, +28% in Q4FY26, +18% in Q1FY27) with Dabur's volume share at a record ~20% and Deepika Padukone's "shampoo se pehle oiling" campaign lifting penetration. The catch is the mix of that growth: in Q1FY27 hair oils grew 18% on 8% volume, with the rest price, because light liquid paraffin (a crude derivative) jumped after the war. Toothpaste grows on the herbal trend (herbal outgrew non-herbal by ~550bp in Q1FY27; Dabur gained share), while home care is steady (Odonil +HSD, Sanifresh +high teens) and skin care modest (+HSD).` },
    { pair: [
      { type: 'column', title: 'HPC revenue by quarter: ₹1,385 cr in Q1FY27 (+12.3%)', unit: 'India HPC revenue (₹ crore); Q1FY26 derived from Q1FY27 growth', x: QL5, series: [{ name: 'HPC', values: qv('hpcRev'), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly decks (Oct-2025 to Jul-2026)' },
      { type: 'column', title: 'Hair oils: +19% → +28% → +18% (Q1FY27: ~8% volume, ~10% price)', unit: 'Hair-oil revenue growth YoY (%), as disclosed', x: ['Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Hair oils', values: [19.1, 28, 18], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Q3FY26, Q4FY26 and Q1FY27 calls' },
    ] },
    { callout: `**Our view:** HPC is Dabur's best business: real share gains, a herbal tailwind in toothpaste and the strongest margins (inside Consumer Care, ~25% EBITDA). We model +${BL.growth.hpc[0]}% in FY27E (Q1's 12.3% slows against a +17% Q4FY26 base) and +${BL.growth.hpc[1]}% a year after (~5-6% volume, 3-4% price/mix): ₹${fwd('hpc').join(' → ₹')} cr for FY26-29E. If crude falls back, hair-oil prices will be cut and reported growth will slow even if volumes hold.` },
  ],
};

const healthcare = {
  id: 'healthcare', nav: 'Healthcare', kicker: 'Healthcare', title: 'Healthcare: the most profitable vertical, held back by glucose and the weather; GST at 5% is a slow tailwind',
  blocks: [
    { p: `Healthcare is ₹${n0(BL.base.hc)} cr (FY26), 29% of India FMCG sales: health supplements 14% (Chyawanprash, Honey, Glucose), digestives 6% (Hajmola, Pudin Hara, Isabgol) and OTC and ethicals 8% (Honitus, Lal Tail, health juices, classical Ayurvedic medicines, and the new D2C nutraceutical brand Siens). It grew only ~2-3% in FY26 (Q2 +1.3%, Q3 +3.3%, Q4 +3.2%) and +5.5% in Q1FY27, and the weak spot is one product: glucose, ~20-25% of the vertical in summer quarters, fell ~24-25% in Q4FY26 after unseasonal March rain; the rest of Healthcare grew ~12.5% (Q4FY26) and ~7% (Q1FY27). Chyawanprash is a winter product and had excess trade inventory in Q3FY26 (offtake +11%, secondary sales flat). Management calls Healthcare "margin accretive", and the GST cut on branded and classical Ayurveda (12% to 5%) narrows the price gap with unorganised vaids and generics.` },
    { pair: [
      { type: 'column', title: 'Healthcare revenue by quarter: winter-heavy (Q3), summer-dependent (glucose)', unit: 'India Healthcare revenue (₹ crore); Q1FY26 derived from Q1FY27 growth', x: QL5, series: [{ name: 'Healthcare', values: qv('hcRev'), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly decks' },
      { type: 'hbar', title: 'Inside Healthcare in Q4FY26: glucose fell, nearly everything else grew', unit: 'Growth YoY (%), Q4FY26', x: ['Isabgol', 'Honitus', 'Health juices', 'Honey', 'Hajmola', 'Lal Tail', 'Healthcare ex-glucose', 'Glucose'], series: [{ name: 'Growth', values: [53, 36, 29, 25, 12.7, 10, 12.5, -24], fmt: 'pct' }], labels: 'all', highlight: 'Glucose', source: 'Q4FY26 call (7-May-2026)' },
    ] },
    { callout: `**Our view:** Healthcare should do better in FY27 (easy base, GST at 5%, honey and digestives gaining share) but it will never be weather-proof while glucose is a fifth of summer sales. We model +${BL.growth.hc[0]}% / +${BL.growth.hc[1]}% / +${BL.growth.hc[2]}% (₹${fwd('hc').join(' → ₹')} cr). Siens (exit ARR ~₹50 cr targeted for FY27) is too small to matter for years.` },
  ],
};

const fnb = {
  id: 'fnb', nav: 'Foods & Beverages', kicker: 'Foods & Beverages', title: 'Foods & Beverages: a summer business that has lost two of the last three summers; culinary and Badshah are the bright spots',
  blocks: [
    { p: `F&B is ₹${n0(BL.base.fnb + BL.base.badshah)} cr (FY26) including Badshah, 20% of India FMCG sales: beverages 15% (Real nectars, Real Activ 100% juices, coconut water, Hajmola fizz) and foods 6% (culinary oils and fats, Hommade pastes, Badshah spices). Beverages are the most seasonal and least profitable part of Dabur: in Q1FY26 a wet, short summer cut consolidated growth to 1.7% (about 7% excluding the seasonal portfolio); in Q4FY26 March rain hit again; April-2026 was weak before May-June grew mid-to-high teens. Nectars also face low-price colas (Campa) and, after the GST cut to 5% on juices, a narrower gap with fizzy drinks. Premium is doing well: Real Activ juices +40% and coconut water +70% in Q1FY27, with share gains of ~600bp and ~344bp. The Food segment's EBITDA margin fell from 16.8% (FY24) to 15.7% (FY26), then its EBIT margin rose 326bp in Q1FY27 (PL).` },
    { pair: [
      { type: 'column', title: 'F&B (ex-Badshah) revenue by quarter: the summer quarters swing', unit: 'India F&B revenue ex-Badshah (₹ crore); Q1FY26 derived', x: QL5, series: [{ name: 'F&B', values: qv('fnbRev'), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly decks' },
      { type: 'column', title: 'Badshah: ₹189 cr (FY22) to ₹324 cr (FY26); ~₹400 cr run-rate', unit: 'Badshah Masala revenue (₹ crore); FY27-29E = GAM', x: ['FY22', 'FY26', ...YRS], series: [{ name: 'Badshah', values: [189.1, BL.base.badshah, ...build.badshah].map(v => Math.round(v)), fmt: 'num' }], labels: 'all', source: 'Business Today (26-Oct-2022, FY22 turnover); AR FY26 note 54; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'Badshah Masala: what Dabur bought and what it earns', head: ['', 'Value', 'Note'], wide: [2], rows: [
      ['Price for 51% (Oct-2022)', '₹587.52 cr', '100% enterprise value ₹1,152 cr; remaining 49% to be bought after five years (control from 2-Jan-2023)'],
      ['FY26 revenue / net result (100%)', `₹${n0(BL.base.badshah)} cr / −₹57.90 cr`, 'Loss after the amortisation of acquired brands pushed down into Badshah; minorities take 49% (−₹28.37 cr)'],
      ['Q1FY27', '+13.3% (volume ~11%)', 'No price increase (spices deflationary); international +40%; e-commerce/QC ~6% of sales; MP, Rajasthan and Delhi NCR added'],
      ['Goodwill / brand amortisation', '₹154.21 cr / ~₹87.5 cr a year', 'Impairment test: 9-10% revenue growth, 10-12% discount rate (AR note 7D)'],
    ], source: rup(AQ.badshahSrc) } },
    { callout: `**Our view:** we model F&B (ex-Badshah) +${BL.growth.fnb[0]}% / +${BL.growth.fnb[1]}% / +${BL.growth.fnb[2]}% on an easy base and premiumisation, and Badshah +${BL.growth.badshah.join('% / +')}%. The honest point is that beverages make Dabur's quarters hard to forecast: a wet April or March can move consolidated growth by 3-5pp and the Q4 margin by a point. The Badshah buy-out of the remaining 49% (around early 2028) will be a ₹550 cr+ cash outflow at the original valuation and removes the minority add-back.` },
  ],
  _as: AS,
};

module.exports = { hpc, healthcare, fnb, _q: Q };
