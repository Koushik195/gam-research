// CYIENT report, part 2b: DET units in depth (quarterly table), Cyient DLM, Cyient Semiconductors, deals and acquisitions
// (with goodwill), people and the margin bridge. Re-exported by CYIENT.part2.js.
const X = require('./CYIENT.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, DET, SQ, C, SEG, R, AS, ASJ, CAP } = X;
const d = (v, f = n1) => (v == null ? '–' : f(v)), p = v => (v == null ? '–' : `${(+v).toFixed(1)}%`);
const B = ASJ.segBuild, dlmPx = 914.1, dlmMcap = dlmPx * 7.934;

const segments = {
  id: 'segments', nav: 'DET services', kicker: 'DET services', title: 'DET services: flat in dollars for two years; aerospace and rail up, energy and mining down; margins edging up from a low',
  blocks: [
    { exhibit: { type: 'table', title: 'Quarterly: group and DET', head: ['Quarter', 'Group revenue (₹ cr)', 'Group EBITDA margin', 'DET revenue (US$ mn)', 'DET revenue (₹ cr)', 'DET EBITDA margin', 'DET EBIT margin', 'Semis (US$ mn)', 'DLM revenue (₹ cr)'], rows: SQ.map(q => [q.q, n0(q.revenueCr), p(q.ebitdaPct), d(q.detUsdM), d(q.detRevCr, n0), p(q.detEbitdaPct), p(q.detEbitPct), d(q.semisUsdM), d(q.dlmRevCr, n0)]), source: 'Screener.in (group; EBITDA = Screener operating profit); company presentations (DET normalised margins, semiconductors); Cyient DLM results. – = not disclosed on the post-carve-out basis in the decks we read.' } },
    { p: `**Transportation & Mobility** (US$${DET.buUsdM.FY26['T&M']} mn in FY26, 41% of DET) is the engine: +${DET.buYoyCcPct.FY26['T&M']}% cc in FY26 and +${DET.buYoyCcPct.Q1FY27['T&M']}% YoY in Q1FY27 on aerospace supplier consolidation (Q4FY26: won a mid-size airframe maker's consolidation deal) and a multi-year rail signalling framework. The risk is the West Asia war, which management says is cutting flying hours and hence aftermarket engineering. **Networks & Infrastructure** (US$${DET.buUsdM.FY26['N&I']} mn) is flat: telecom network design wins in the US and Europe offset weak utility spending. **Strategic Units** (US$${DET.buUsdM.FY26.SU} mn) is the problem: −${Math.abs(DET.buYoyCcPct.FY26.SU)}% in FY26 and −${Math.abs(DET.buYoyCcPct.Q1FY27.SU)}% YoY in Q1FY27 as a large energy project rolled off and mining clients cut spending.` },
    { callout: `**Our view:** DET has stopped falling but has not started growing: US$161-167 mn a quarter for the last six quarters. We assume US$${B.detOrganicUsdM[0]} mn organic in FY27 (−0.9%), then +5% and +6%; TAO adds US$${B.taoUsdM.join(' / ')} mn. Management's "above-peer" growth aim would need Strategic Units to stop shrinking first.` },
  ],
};

const dlm = {
  id: 'dlm', nav: 'Cyient DLM', kicker: 'Cyient DLM', title: `Cyient DLM: a 52% stake worth ₹${n0(R.base.dlmCr / 0.8)} cr at market, a third of Cyient's market value, in a business earning ~₹80 cr`,
  blocks: [
    { p: `Cyient DLM builds printed circuit boards, cables and box assemblies for aerospace and defence, medical and industrial clients; ~80% of its customers are also Cyient customers. It listed in Jul-2023 at ₹265; Cyient sold 14.5% in Aug-2024 for ₹${n0(CAP.dlmSelldown.proceedsCr)} cr (stake 66.67% → 52.17%; 52.11% at Jun-2026). FY26 revenue fell 17% to ₹${n0(FY26.segRevenue.DLM)} cr and recovered to ₹${n0(Q1.dlm.revenue)} cr in Q1FY27 (+35% YoY) with EBITDA of ₹${Q1.dlm.ebitda} cr (10.4%).` },
    { exhibit: { type: 'table', title: 'Cyient DLM: results and what the stake is worth', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue (₹ cr)', '1,192', '1,520', '1,261', n0(Q1.dlm.revenue), ...B.dlmRev.map(n0)],
      ['EBITDA margin', '9.3%', '9.0%', '10.1%', '10.4%', ...B.dlmMarginPct.map(v => `${(+v).toFixed(1)}%`)],
      ['Net profit (₹ cr)', '61', '68', '73', String(Q1.dlm.pat), ...X.TX.map(t => n0(t.dlmPat))],
      ['Cyient\'s share of profit (₹ cr)', '41', '40', '38', '8', ...X.TX.map(t => n0(t.dlmAttrib))],
    ], source: 'Cyient DLM results via Screener.in (consolidated); GAM estimates FY27-29E. Stake value: 52.11% × 7.934 cr shares × ₹914.1 (30-Sep-2026 close).' } },
    { callout: `**How we value it:** at market, less 20% (PLAYBOOK listed-stake rule): ₹${n0(R.base.dlmCr)} cr, ₹${n0(R.base.dlm)} per Cyient share. Cyient DLM's market value of ₹${n0(dlmMcap)} cr is ~${Math.round(dlmPx / 10.34)}x its trailing earnings; at a more normal 35x FY28E the stake would be worth roughly half. We do not double count: DLM's profit is taken out of the earnings we capitalise for services. Management has no plan to merge or demerge DLM.` },
  ],
};

const semis = {
  id: 'semis', nav: 'Semiconductors', kicker: 'Cyient Semiconductors', title: 'Semiconductors: US$18 mn a quarter after Kinetic, still losing money; a US$500 mn funding mark that we do not put in the target',
  blocks: [
    { p: `Cyient Semiconductors designs custom chips (ASICs) on a turnkey basis and, since buying 74% of Kinetic Technologies (US$85 mn, closed Apr-2026, funded with Singapore-dollar debt), sells its own power-management chips (250+ products). FY26 revenue was US$25.7 mn (−26%) with a normalised loss of US$9.5 mn. Q1FY27 revenue was US$${Q1.semis.usdM} mn (Kinetic US$${Q1.semis.kineticUsdM} mn), EBITDA −₹${Math.abs(Q1.semis.ebitda)} cr and net loss ₹${Math.abs(Q1.semis.pat)} cr. Management targets 4x revenue by FY31 at >20% EBIT and breakeven in FY28; Cyient was L1 for India's SCL fab modernisation programme. In May-2026 EAAA agreed to invest US$30 mn (debt and equity) at a US$500 mn post-money valuation.` },
    { exhibit: { type: 'table', title: 'Semiconductors: our build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue (US$ mn)', '25.7', ...B.semisUsdM.map(String)], ['Revenue (₹ cr)', n0(FY26.segRevenue.Semis), ...SEG.map(s => n0(s.semis.rev))],
      ['EBITDA (₹ cr)', '−99', ...B.semisEbitda.map(v => n0(v))], ['Profit before tax (₹ cr; incl. Kinetic amortisation and debt)', 'n.c.', ...ASJ.taxBuild.semisPbt.map(n0)],
      ['Attributable to Cyient (₹ per share)', '–', ...R.base.semisEps.map(v => n1(v))],
    ], source: 'Company (Q4FY26 and Q1FY27 decks; AR FY26 segment note: FY26 segment result −₹108 cr); GAM estimates. n.c. = not compiled.' } },
    { callout: `**How we value it:** PLAYBOOK §7c values a start-up loss-maker at minus the present value of its losses to breakeven, not a multiple of losses: −₹${n1(Math.abs(R.base.semis))} per share. We give nothing for profits after breakeven, as PL, Emkay and Motilal Oswal do. At the EAAA round less 20% the unit would add ~₹${n0(X.SEMIS_ROWS[0].add)} per share (sensitivity, not the target): one small round, not a market price.` },
  ],
};

const deals = {
  id: 'deals', nav: 'Deals & acquisitions', kicker: 'Acquisitions', title: 'Acquisitions: ₹1,972 cr of goodwill before 2026; ~₹1,900 cr more spent on Kinetic and TAO, mostly with debt',
  blocks: [
    { exhibit: { type: 'table', title: 'What Cyient bought', head: ['Deal', 'When', 'What we know'], wide: [2], rows: C.acquisitions.map(a => [a.name, a.year, a.note]).map(r => r.map(rup)), source: 'AR FY26 notes 4 and 29A; TAO deal deck (1-Jun-2026); NSE filing (4-Sep-2026); Q4FY26 and Q1FY27 decks' } },
    { exhibit: { type: 'table', title: 'Goodwill by cash-generating unit, Mar-2026 (₹ crore)', head: ['Segment', 'Unit', 'Mar-25', 'Mar-26'], rows: [
      ['DET', 'Energy (Citec)', '612', '686'], ['DET', 'Mining & Minerals (Grit and others)', '287', '334'], ['DET', 'Connectivity (Celfinet and others)', '273', '306'], ['DET', 'Transportation and other units', '105', '114'],
      ['Semiconductors', 'Semiconductors', '167', '187'], ['DLM', 'Cyient DLM and Altek', '326', '333'], ['Others', 'Tooling (after ₹27.8 cr impairment) and CSSL', '36', '12'],
      { hl: true, cells: ['**Total**', '', '**1,804**', '**1,972**'] },
    ], source: 'AR FY26 note 4 (₹ mn converted). The Jun-2026 balance sheet shows goodwill of ₹2,455 cr after Kinetic; TAO adds more from Sep-2026.' } },
    { callout: '**Our view:** the FY23 deals bought Cyient into energy and mining just before those clients cut spending; the energy unit carries the most goodwill and is shrinking fastest. The 2026 deals are bigger (TAO alone is ~13% of DET revenue in a full year) and debt-funded. TAO\'s ~20% EBITDA margin helps; its earn-outs (up to US$88 mn) and the purchase-price amortisation decide whether it adds to EPS.' },
  ],
};

const people = {
  id: 'people', nav: 'People', kicker: 'People', title: 'People: ~14,200 in DET plus ~3,500 from TAO; attrition down to 14%; a new CEO, CFO, COO and growth chief in 18 months',
  blocks: [
    { pair: [
      { type: 'column', title: 'DET headcount: 13,777 (Mar-25) to 14,175 (Jun-26)', unit: 'People', x: ['Q4FY25', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Headcount', values: ['Q4FY25', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => C.people.detHeadcount[q]), fmt: 'num' }], labels: 'all', min: 0, source: 'Company presentations' },
      { type: 'line', title: 'Voluntary attrition (last twelve months): 16.5% to 14.4%', unit: '%', x: ['Q4FY25', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Attrition', values: ['Q4FY25', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => C.people.attritionPct[q]), fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Company presentations' },
    ] },
    { p: 'Revenue per DET employee is ~US$46,000 a year, low for ER&D because much of the work is drafting, network design and documentation done in India. The FY27 wage hike was deferred to H2 (decision at the start of H2), which helps H1 margins and hurts H2. Leadership has turned over: Sukamal Banerjee (CEO from Feb-2025), Shrinivas Kulkarni (CFO from Apr-2026; Prabhakar Atla moved to COO), Raj Ravindranathan (Chief Growth Officer) and new heads for Europe, avionics and alliances.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins', kicker: 'Margins', title: `Margins: group EBITDA 12.4% in FY26 (Screener basis) to ${AS.ebitdaMargin.map(v => (+v).toFixed(1)).join('% / ')}% in FY27-29E; DET drives it, chip losses drag`,
  blocks: [
    { exhibit: { type: 'table', title: 'EBITDA by segment (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['DET (normalised; FY26 statutory ₹915 cr)', n0(DET.fy26.ebitdaNorm), ...SEG.map(s => n0(s.det.ebitda))], ['  margin', `${DET.fy26.ebitdaPct}%`, ...SEG.map(s => `${n1(s.det.ebitda / s.det.rev * 100)}%`)],
      ['Cyient DLM', n0(FY26.segEbitda.DLM), ...SEG.map(s => n0(s.dlm.ebitda))], ['Semiconductors', n0(FY26.segEbitda.Semis), ...SEG.map(s => n0(s.semis.ebitda))],
      ['Others and associates (FY26 incl. the ₹27.8 cr tooling impairment)', n0(FY26.segEbitda.Others - FY26.associateLoss), ...SEG.map(s => n0(s.oth.ebitda + s.assoc))],
      { hl: true, cells: ['**Group EBITDA (Screener basis = model)**', `**${n0(FY26.screenerEbitda)}**`, '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
      ['  margin', '12.4%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'AR FY26 note 31 (segment result + D&A − allocable other income); Q4FY26 deck (DET normalised); GAM estimates. FY26 DET statutory ₹915 cr vs MIS normalised ₹936 cr. Checked against the model in CYIENT.ctx.js.' } },
    { callout: 'Q1FY27 DET EBIT was 13.2% (normalised), up from 12.4% in Q3-Q4FY26; management\'s path to 15% relies on pricing, offshore mix and utilisation. We assume DET EBITDA (organic) of 16.6% / 17.2% / 17.5%, i.e. EBIT ~13.5-14%: a recovery, but not to the 15% target that has already slipped once.' },
  ],
};

module.exports = { segments, dlm, semis, deals, people, margins };
