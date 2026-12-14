// KPITTECH report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./KPITTECH.ctx');
const { n0, n1, rup, A, b, Q1, FY26, FY25, C, D, PG, mcap } = X;
const OH = D.ownership, SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const ffVal = mcap * (100 - OH.jun26.promoters) / 100;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: deep and narrow. KPIT is the specialist OEMs call for hard vehicle software, but the specialism is the risk when car R&D shrinks',
  blocks: [
    { p: `KPIT does one thing: vehicle software and engineering. Its edge is depth in the parts of a car where errors stop production (electric powertrains, battery management, AUTOSAR middleware, diagnostics, network validation) and long relationships (management says many OEMs have worked with it for 20 years; Q3FY26 call): ${Q1.strategicClientsPct}% of revenue comes from 21 strategic clients. That depth is why Honda chose KPIT for a multi-year programme it says runs to 2030 (Q3FY26 call), and why KPIT co-founded a middleware company with ZF (Qorix). The same narrowness is why a few programme decisions in Europe and Japan could take ${n1(Math.abs(Q1.ccQoQPct))}% off revenue in one quarter.` },
    { exhibit: { type: 'table', title: 'Where KPIT is strong, and where the moat is thin', head: ['Factor', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Specialisation', 'Pure automotive since the 2019 demerger; ~97% of revenue from cars, trucks and off-highway; listed peers are diversified (Tata Elxsi: media, healthcare; LTTS: plants, telecom)', 'Strong, but undiversified'],
      ['Client depth', `T-21 clients ${Q1.strategicClientsPct}% of revenue; two clients ${FY26.twoClientsPct}% (₹${n0(FY26.twoClientsCr)} cr)`, 'Sticky, concentrated'],
      ['Products and IP', 'Technica tools, Qorix middleware, N-Dream gaming (Tata Motors Sierra.ev, per-vehicle licence), Caresoft benchmarking, Beacon AI platform; FY26 licence and product revenue ₹575 cr (8.9%)', 'Growing, still small'],
      ['Delivery model', `Fixed price ${Q1.fixedPricePct}% of revenue (54% in Q1FY25); revenue per delivery employee US$61,716`, 'Improving'],
      ['Threats', 'OEM in-house software units, Chinese suppliers (faster, cheaper), AI coding tools, larger rivals (LTTS, Tata Technologies, Bosch and Continental software units)', 'Real and rising'],
    ], source: 'Company investor updates and AR FY26 (revenue note 47: licence and AMC ₹259.7 cr, product sales ₹315.3 cr); calls; GAM Research' } },
    { callout: '**Our view:** the moat is real but it protects share of a pie that is shrinking in Europe and Japan. KPIT does not lose deals to Indian rivals; it loses budgets when OEMs cancel programmes. The bull case needs either OEM R&D to recover or the new accounts (Korea, US, China, trucks) to grow faster than the old ones shrink.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: two years of missed hopes. FY26 started without guidance and ended at ~3% growth; the FY27 margin band was missed by 3.4 pts in the first quarter',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['Date', 'What was said', 'Outcome'], wide: [1, 2], rows: C.guidanceHistory.map(g => [g.date, g.said, g.outcome]).map(r => r.map(rup)), source: 'Earnings calls and investor meets (28-Apr-2025, 30-Jan-2026, 7-May-2026, 29-Jul-2026); 1-Jul-2026 business update (Business Today); company results' } },
    { p: 'The pattern matters for how much weight to put on "growth back by Q4FY27" and "22-24% EBITDA by FY29". In FY25 KPIT gave guidance and met it (18.7% CC growth, 21% EBITDA). Since then the company has twice given a direction that did not hold within a quarter or two: the Jan-2026 call promised FY27 growth "for sure" above FY26; the May-2026 meet guided a 20.5-21.2% EBITDA margin; eight weeks later it warned that Q1 revenue would fall and margins fall faster. To its credit, it warned early (1-Jul) rather than at the results. We discount management targets: our FY29E margin is ~20% on the company\'s basis, not 22-24%.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: good cash conversion, but acquisitions add noise: one-off gains in FY25-26, earn-outs, a loss-making JV and ₹2,800 cr of goodwill',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit; ₹${n0(A.cfo[b - 1])} cr in FY25 (${Math.round(A.cfo[b - 1] / A.pat[b - 1] * 100)}%); free cash flow ₹${n0(FY26.fcfCr)} cr`, 'Good'],
      ['One-off gains in other income', `FY25: Qorix ownership gain ₹${n1(FY25.qorixGainCr)} cr and insurance ₹45 cr (11% of PBT); FY26: N-Dream remeasurement ₹${n1(FY26.ndreamGainCr)} cr and earn-out gain ₹${n1(FY26.earnoutGainCr)} cr (5% of PBT)`, 'Strip them (we do)'],
      ['Exceptional item', `Labour Codes ₹${n1(FY26.labourCodesCr)} cr in Q3FY26 (₹${n1(FY26.labourCodesPostTaxCr)} cr after tax)`, 'One-off'],
      ['Acquisition accounting', `Caresoft: consideration ₹${n0(FY26.caresoftConsCr)} cr, goodwill ₹${n0(FY26.caresoftGoodwillCr)} cr; contribution in FY26 ₹${n1(FY26.caresoftRevCr)} cr revenue, ₹${n1(FY26.caresoftPatCr)} cr profit. Earn-outs revalued through profit`, 'Watch'],
      ['Joint venture', `Qorix (44.4% after a third investor took 11.1% in Mar-2025; ZF the other main owner): share of loss ₹${n1(FY26.qorixLossCr)} cr (FY26), ₹${n1(Q1.qorixLossCr)} cr (Q1FY27)`, 'Drag'],
      ['FX', `FX loss ₹${n1(FY26.fxLossCr)} cr in FY26 (1.4% of revenue) inside other expenses; hedges at ₹94.4/US$ and ₹110.9/€ (Q1FY27)`, 'Volatile'],
      ['Receivables', `DSO ${FY26.dsoDays} days (Mar-26) → ${Q1.dsoDays} (Jun-26)`, 'Fine'],
      ['Tax', `Effective rate ~26.6% in FY26 before exceptional items; ${Q1.etrPct}% in Q1FY27 (JV loss not deductible)`, 'Stable'],
    ].map(r => r.map(rup)), source: 'AR FY26 notes 36, 46, 48, 56; Q1FY27 investor update; Screener.in; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The founders hold ${OH.jun26.promoters}% (Jun-2026), mostly through Proficient Finstock LLP (32.41%). ${rup(OH.promoterDetail.split('. ').slice(1).join('. '))} Free float is ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Dec-2023 vs Jun-2026', head: ['Holder', 'Dec-2023', 'Mar-2026', 'Jun-2026'], rows: [['Founders (promoter group)', 'Promoters'], ['Foreign institutions', 'FIIs'], ['Domestic institutions', 'DIIs'], ['Public (incl. retail)', 'Public']].map(([n, k]) => [n, ...['Dec 2023', 'Mar 2026', 'Jun 2026'].map(p => `${shAt(k, p)}%`)]), source: 'BSE shareholding patterns via Screener.in' } },
  { callout: `**Our read:** foreign investors halved their stake (26.5% → 13.2%) as growth slowed; domestic funds bought until Mar-2026 and then trimmed. Retail shareholders rose to ${n0(OH.jun26.shareholders / 1e5 * 10) / 10} lakh. The founders have not sold; the Jun-2026 dip is a reclassification after the chairman's death. No pledges are reported.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-run with an independent chairman since May-2026; clean audit; one related-party link to watch',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], wide: [1], rows: [...C.management.map(m => [m.name, m.role]), ['Anant Talaulicar', 'Independent Director; Chairman of the Board (AR FY26)']], source: 'AR FY26 (board report dated 29-Jul-2026); Q1FY27 investor update' } },
    { verdicts: [
      ['Board', 'Medium', 'Independent chairman (Anant Talaulicar) after Ravi Pandit\'s death on 8-May-2026; founders Patil and Tikekar run the company; independent directors incl. Srinath Batni, Prof. Rajiv Lal, Bhavna Doshi, Prof. Alberto Sangiovanni Vincentelli; Dr. Nirmala Pandit joined the board from 29-Jul-2026.', 'Succession at the top is settled; founder-led execution continues.'],
      ['Related parties', 'Watch', 'Sentient Labs LLP (an entity where KMP have significant influence): KPIT paid ₹33.8 cr in FY25 for "non-lithium battery technology"; in FY26 it received a net advance of ₹18.4 cr and ₹15.6 cr as reimbursement of professional fees. Kirtane & Pandit LLP (also KMP-influenced) billed ₹0.3 cr of professional fees.', 'Small, but founder-linked R&D bets deserve scrutiny.'],
      ['Audit and accounts', 'Good', 'BSR & Co. LLP; key audit matters: revenue on fixed-price contracts and business-combination accounting (Caresoft, N-Dream).', 'No red flags found.'],
      ['Guidance', 'Weak', 'FY27 margin band missed in the first quarter; see Guidance record.', 'Discount targets.'],
      ['Pay', 'Fair', 'CEO & MD Kishor Patil 48.2x the median employee; Sachin Tikekar 44.2x; wage hikes for staff deferred in FY27.', 'Moderate for a founder-run firm.'],
      ['Capital allocation', 'Mixed', 'Dividends ~28-32% of profit; ₹1,722 cr of cash acquisitions in FY22-26 (Screener) and ₹733 cr still payable at Mar-2026 (Technica, PathPartner, Qorix, N-Dream, Caresoft), plus a US$10 m SAFE in Helm.ai; early returns are mixed.', 'Acquisitive; FY26 organic growth near zero.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board report, related parties note, remuneration ratios); calls; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./KPITTECH.part3b') };
