// HUDCO report, part 2b: industry (who lends to the states, the government-financier group) and the tailwind test.
const X = require('./HUDCO.ctx');
const { n0, n1, n2, P, shortName, ASOF_TXT } = X;
const GOVP = ['PFC', 'RECLTD', 'IRFC', 'IREDA', 'HUDCO'].map(s => P[s]);
const f1 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n1(v));

const industry = {
  id: 'industry', nav: 'Industry: lending to the states', kicker: 'Industry', title: 'Lending to the states: a big, growing, crowded and price-driven market',
  blocks: [
    { p: `Indian states and their agencies are spending more on capital projects than ever, and much of it is borrowed off the state budget: water boards, urban development authorities, road and metro corporations and power distribution companies borrow against a state guarantee or an assured budget allocation. HUDCO is one of several lenders chasing this business. Commercial banks are the largest; NABARD lends for rural and, increasingly, urban infrastructure; NaBFID, set up in 2021, is a new government development-finance institution; PFC and REC, the power-sector financiers, have widened into other infrastructure; and the multilaterals (World Bank, ADB, JICA, KfW) fund the largest water and transport projects. The borrower is the same state, so pricing is the main way to win. HUDCO's CMD said on 28-Jul-2026 that competition from NABARD, NaBFID and banks had increased as rates fell.` },
    { p: 'Central schemes add to the pipeline but are mostly grants: PMAY-U 2.0 (housing), AMRUT 2.0 (water and sewerage), Swachh Bharat Mission-Urban, the Urban Infrastructure Development Fund and, from 2026, the ₹1 lakh cr Urban Challenge Fund, under which the Centre pays 25% of project cost as viability-gap funding, states 25%, and institutional lenders are expected to provide the other 50% (about ₹2 lakh cr). HUDCO lends the state share and the market-financed part.' },
    { exhibit: { type: 'table', title: `Government financiers at the ${ASOF_TXT} close`, head: ['Company', 'What it lends to', 'Market value (₹ cr)', 'P/B (x)', 'vs own median since 2021', 'P/E (x)', 'ROE FY26', 'ROA FY26'], wide: [1], rows: GOVP.map(p => [p.symbol === 'HUDCO' ? '**HUDCO**' : shortName(p.symbol), { PFC: 'Power utilities, now wider infrastructure', RECLTD: 'Power distribution and generation; wider infrastructure', IRFC: 'Rolling stock and projects leased to Indian Railways', IREDA: 'Renewable energy projects', HUDCO: 'State urban infrastructure and housing' }[p.symbol], n0(p.mcapCr), f1(p.pb), p.pbVs != null ? `${p.pbVs >= 0 ? '+' : '−'}${Math.abs(Math.round(p.pbVs))}%` : 'n.m. (listed 2023)', f1(p.pe), p.roe != null ? `${n1(p.roe)}%` : 'n.a.', p.roa != null ? `${n2(p.roa)}%` : 'n.a.']), source: `Screener.in (consolidated; IRFC standalone), trailing multiples scaled to the NSE close on ${ASOF_TXT}. HUDCO's Screener P/B is on reported book incl. perpetual bonds and its FY26 ROE includes the DTL write-back.` } },
    { callout: '**Our view:** HUDCO is small next to PFC and REC (each with books several times larger) and has none of IRFC\'s guaranteed margin from a single sovereign customer. Its niche is urban: water, sewerage, city roads, metro and housing, where it has the relationships. All five stocks fell in Aug-Sep 2026: on 30-Sep the four with five years of history each traded 13-23% below its own median P/B since 2021, which tells us the market was marking down the whole government-lender group (rate cycle, margin pressure, supply of PSU paper), not HUDCO alone.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach HUDCO?', title: 'Tailwind test: state capital spending reaches HUDCO; falling rates and housing schemes mostly do not',
  blocks: [
    { p: 'An industry trend matters to a shareholder only if the company turns it into profit. We score each one.' },
    { verdicts: [
      ['State capital spending on urban infrastructure', 'Yes', 'Sanctions ₹24,572 cr (FY23) → ₹1,64,758 cr (FY26); Q1FY27 ₹65,485 cr; ~₹2.5 lakh cr sanctioned but undisbursed; MoUs with Gujarat, Bihar and Mumbai bodies.', 'The main driver of the book; drawdowns depend on state execution (land, approvals, contracts).'],
      ['NBFC-IFC licence and Navratna status (2024)', 'Yes', 'Re-registered from housing finance company to infrastructure finance company (Aug-2024); can now fund power, roads, irrigation and industrial parks.', 'Opened the bigger-ticket market; also put HUDCO up against PFC, REC and NaBFID.'],
      ['Central urban schemes (AMRUT 2.0, SBM-U, Urban Challenge Fund, UIDF)', 'Partly', 'Q1FY27 sanctions under AMRUT 2.0 ₹1,638 cr, SBM-U ₹935 cr, UCF ₹754 cr; the ₹1 lakh cr UCF expects half its funding from lenders.', 'Mostly grants; HUDCO funds the state share and the market-financed part.'],
      ['Housing for all (PMAY-U 2.0)', 'No', 'Housing book ₹48,495 cr (FY25) → ₹43,790 cr (Jun-26); management: state counterparts\' demand for housing loans is low; housing lent at ~8.6%.', 'The legacy business is shrinking.'],
      ['Falling interest rates', 'Partly', 'Cost of funds 7.44% (FY25) → 6.95% (Q1FY27); but yield 9.50% → 8.78%: floating-rate loans to states reprice down faster and competitors pass cuts on.', 'Spread fell 23bp; no net tailwind in our model.'],
      ['Cheaper foreign money (RBI swap window)', 'Yes', '~$700m drawn, $2bn "minimum", 5.5-6.5% all-in; ECB could go from ~10% to ~20% of borrowings.', 'Worth ~10-20bp of cost of funds if used fully; we include part of it.'],
      ['More lenders for the same states', 'No', 'NABARD, NaBFID, banks and PFC/REC bid for the same projects; CMD: "domestic loans melting down" in cost.', 'Caps the spread near 2%.'],
    ], head: ['Trend', 'Reaches HUDCO?', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q1FY27 presentation and call (27-28 Jul 2026); AR FY2025-26; GAM Research' },
  ],
};

module.exports = { industry, tailwind };
