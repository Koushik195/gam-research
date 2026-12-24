// FSL report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./FSL.ctx');
const { n0, n1, rup, A, b, Q1, FY26, FY25, C, PR, PG, GD, mcap, qq, SQ, cr, B = X.BS } = X;
const SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const pr = shAt('Promoters', 'Jun 2026'), ffVal = mcap * (100 - pr) / 100, q1 = qq('Q1FY27'), q125 = qq('Q1FY25');
const cc = i => Math.round(A.cfo[i] / A.pat[i] * 100), lease26 = cr(FY26.leasePaymentsMn), gw = cr(B.goodwill), nw = cr(B.equity);
const exQ1 = -cr(Q1.exceptionalMn), ex26 = -cr(FY26.exceptionalMn), GF = C.governanceFacts;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: deep process knowledge in regulated US and UK industries; no pricing power, and a business model that AI could compress',
  blocks: [
    { verdicts: [
      ['Domain depth in regulated processes', 'Medium', 'Mortgage servicing, collections, health-plan claims and provider revenue-cycle work need licences, compliance records and trained staff; management cites AI platforms in production at large US lenders and health plans.', 'Switching a running regulated process is costly and risky for the client.'],
      ['Client relationships', 'Medium', `${q1.clients10m} clients above US$10m (Q1FY27; ${q125.clients10m} two years earlier); top ten ${PR.top10PctQ1Fy27}% of revenue (${PR.top10PctQ1Fy25}% in Q1FY25).`, 'Broader than two years ago; but one healthcare client\'s leadership change removed 1-1.5% of FY27 revenue.'],
      ['Delivery footprint', 'Medium', `Twelve countries incl. India, the Philippines, South Africa and Mexico; offshore/nearshore ${PR.offshorePctQ1Fy27}% of revenue.`, 'Lets it bid onshore, nearshore or offshore; also what every large BPM rival offers.'],
      ['Scale', 'Medium', `US$${FY26.usdRevM}m of revenue against ₹${n0(PG.SAGILITY.salesFy26)} cr at Sagility and ₹${n0(PG.IKS.salesFy26)} cr at IKS Health (FY26); far smaller than global BPM firms.`, 'Large enough for large deals (four signed in Q1FY27).'],
      ['Pricing power', 'Weak', `Employee cost ${X.M.annual.employeePct.at(-1)}% of revenue; attrition ${PR.attritionTtmQ1Fy27Pct}%; EBIT margin ${FY26.ebitPct}% in FY26 against IT-services peers at 15-25% EBITDA margins.`, 'A people business that competes on cost and quality, not on price.'],
      ['AI exposure', 'Weak', 'Revenue is mostly billed people-time; management pitches outcome-based contracts and its Kairos platform, with no AI revenue disclosed.', 'The moat question for the next five years: AI could cut the hours clients buy.'],
      ['Capital needs', 'Strong', `Capex ${n1(A.capex[b] / A.sales[b] * 100)}% of revenue (plus ₹${n0(lease26)} cr of lease payments in FY26); ROE ${Math.round(A.roe[b])}% in FY26 with goodwill of ₹${n0(gw)} cr.`, 'Cash-generative; acquisitions are the main use of capital.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM Research compilation (company filings, presentations and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** Firstsource has a position in hard-to-move regulated processes, not a moat. It wins on domain depth and delivery mix, and clients can and do re-scope work (Medicare Advantage in Q1FY27). That supports a multiple at or below the IT sector\'s, not above it.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: the targets set in FY24 were met early; the FY27 range was held after a contract loss, and the tax guide moved within a quarter',
  blocks: [
    { exhibit: { type: 'table', title: 'What was said and what happened', head: ['When', 'Said', 'Outcome'], wide: [1, 2], rows: [
      ['FY24 (as recalled by the CEO on 6-May-2026)', '"We\'d hit a billion-dollar run rate by Q4 of FY26"', `Crossed in Q4FY25 (US$${qq('Q4FY25').usdM}m a quarter)`],
      ['FY24 (same source)', 'Margins flat in FY25, then 50-75 bp of EBIT expansion a year', `EBIT ${FY25.ebitPct}% (FY25), ${FY26.ebitPct}% (FY26, about +70 bp); Q1FY27 ${Q1.ebitPct}%`],
      ['6-May-2026 (Q4FY26)', `FY27: ${GD.fy27CcGrowthPct.join('-')}% CC growth incl. ${GD.fy27InorganicPct.join('-')} points inorganic; EBIT ${GD.fy27EbitPct.join('-')}%; tax ${GD.fy27TaxPct_may.join('-')}%`, `Q1FY27: CC +${Q1.ccYoyPct}% YoY, +${Q1.ccQoqPct}% QoQ; EBIT ${Q1.ebitPct}%`],
      ['6-Aug-2026 (Q1FY27)', 'Growth and margin guidance held although the original range "had factored in roughly about 1% to 1.5% of growth" from the healthcare BPaaS programme now being wound down', 'To be tested from Q2FY27 (results due by mid-November 2026); Emkay and ICICI Direct expect the middle or lower half'],
      ['6-Aug-2026', `Tax rate raised to ${GD.fy27TaxPct_aug.join('-')}% after a move to the new tax regime`, `Q1FY27 ${Q1.etrPct}%; we use 23%`],
      ['6-Aug-2026', 'Q1 exceptional charges described as "non-recurring in nature"; insurance and client recoveries being pursued', `FY26 also had ₹${n0(ex26)} cr of exceptional items: two of the last five quarters`],
    ], source: 'Q4FY26 call (6-May-2026, published 12-May) and Q1FY27 call (6-Aug-2026, published 11-Aug); company presentations' } },
    { callout: `**Our read:** the medium-term targets set when the CEO arrived have been met or beaten, which earns management some credit. FY27 is harder: guidance was held after losing 1-1.5 points of growth, relying on deals signed in Q1 to ramp quickly. We sit near the middle of the growth range and at the top of the margin range (our arithmetic, Screener basis).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: cash conversion looks high only because rent is outside operating cash flow; exceptional charges of ₹${n0(ex26 + exQ1)} cr in five quarters`,
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${cc(b)}% of profit; FY25 ${cc(b - 1)}%, FY24 ${cc(b - 2)}%. Under Ind AS 116 lease payments (₹${n0(lease26)} cr in FY26) sit in financing; after them FY26 conversion was ${Math.round((A.cfo[b] - lease26) / A.pat[b] * 100)}%. Q1FY27 operating cash flow was only ₹${n0(cr(Q1.cfoMn))} cr after a ₹${n0(-cr(Q1.wcChangeMn))} cr working-capital build`, 'Good over a year; Q1 weak'],
      ['Exceptional items', `FY26 ₹${n0(ex26)} cr before tax (Labour Codes ₹${n0(-cr(FY26.exceptionalParts.labourCodesMn))} cr, impairments ₹${n0(-cr(FY26.exceptionalParts.associateImpairmentMn + FY26.exceptionalParts.intangibleImpairmentMn))} cr, less an earn-out fair-value gain of ₹${n0(cr(FY26.exceptionalParts.contingentConsiderationFvGainMn))} cr). Q1FY27 ₹${n0(exQ1)} cr (BPaaS termination ₹36 cr, regulatory-penalty indemnity ₹28 cr, Ascensos earn-out ₹8 cr)`, 'Watch: two quarters in five; Q1\'s items are operating in nature'],
      ['Other income', `₹${n1(cr(FY26.otherIncomeMn))} cr in FY26 (company basis), about 1% of PBT; Screener's "other income" row includes the exceptional items`, 'Clean'],
      ['Receivables', `₹${n0(cr(B.receivables))} cr at Mar-2026; days of sales outstanding ${Q1.dsoDays} in recent quarters; a provision for dues on the terminated programme in Q1FY27`, 'Watch'],
      ['Acquisition accounting', `Goodwill ₹${n0(gw)} cr = ${Math.round(gw / nw * 100)}% of net worth; the auditor's key audit matter. Earn-outs are revalued through exceptional items both ways (+₹24 cr FY26, −₹8 cr Q1FY27)`, 'Watch'],
      ['Tax', `Effective rate ${FY26.etrPct}% in FY26, ${Q1.etrPct}% in Q1FY27; guidance moved from ${GD.fy27TaxPct_may.join('-')}% to ${GD.fy27TaxPct_aug.join('-')}% within a quarter`, 'Stable, but guided twice'],
      ['EPS basis', `Basic ₹${FY26.epsBasic} (excludes ESOP-trust shares), diluted ₹${FY26.epsDiluted}, Screener ₹${X.EPS26}; before exceptional items ₹${X.n2(X.EPS26ADJ)} (company normalised profit ₹${n0(cr(FY26.patNormalisedMn))} cr)`, 'Four EPS figures for one year: we say which each time'],
    ].map(r => r.map(rup)), source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls; Screener.in; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter, ${C.profile.promoter}, owns ${pr}% (unchanged since at least Dec-2023). The free float (~${n1(100 - pr)}%) was worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price. Domestic institutions rose from ${shAt('DIIs', 'Dec 2023')}% (Dec-2023) to ${shAt('DIIs', 'Jun 2026')}% (Jun-2026); foreign investors fell from ${shAt('FIIs', 'Dec 2023')}% to ${shAt('FIIs', 'Jun 2026')}%. The Q1FY27 presentation names HDFC Mutual Fund, LIC, SBI Mutual Fund, Vanguard, Tata Mutual Fund, Aditya Birla Sun Life MF, BlackRock, White Oak, ADIA and SBI Life among key holders (no percentages). Promoter pledging is not covered in the sources we read.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Dec-2023 to Jun-2026', head: ['Holder', 'Dec-2023', 'Mar-2025', 'Mar-2026', 'Jun-2026'], rows: [['Promoter (RPSG Ventures)', 'Promoters'], ['Foreign portfolio investors', 'FIIs'], ['Domestic institutions', 'DIIs'], ['Public and others', 'Public']].map(([n, k]) => [n, ...['Dec 2023', 'Mar 2025', 'Mar 2026', 'Jun 2026'].map(p => `${Number(shAt(k, p)).toFixed(2)}%`)]), source: 'BSE shareholding pattern via Screener.in (Jun-2026 is the last pattern public by 30-Sep-2026)' } },
  { callout: '**Our read:** domestic funds own a quarter of the company and have kept buying; the promoter has not sold. A 53.66% listed-holding-company promoter with no executive role means management runs the company.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional CEO under a group-controlled board; nothing suggests money leaving the company, but one-off charges keep arriving',
  blocks: [
    { p: `**People.** ${GF[2].wording.replace(/Dr /, 'Dr ')}. Auditor: ${GF[1].wording.split(',')[0]}; key audit matter: ${GF[1].kam}.` },
    { verdicts: [
      ['Board and promoter', 'Medium', 'Chairman Dr Sanjiv Goenka and Vice-Chairman Shashwat Goenka (his son) are non-executive; a third non-independent director (P K Khaitan); MD & CEO Ritesh Idnani runs the business.', 'Group control of the board; professional management.'],
      ['Related parties', 'Good', '"All the contracts/arrangements/transactions ... with related parties were on an arm\'s length basis and in the ordinary course of business" (AR FY26). We did not compile the amounts in the related-party note.', 'No issue found; amounts not checked by us.'],
      ['Regulators', 'Good', 'RBI compounding order of 29-Jul-2025 under FEMA: ₹2,65,912 for delayed Form ESOP filings (AR FY26, BRSR).', 'Procedural; immaterial.'],
      ['Customer claims', 'Watch', 'Q1FY27: ₹28 cr to indemnify a healthcare customer for a regulatory penalty "arising from a ... contractual performance matter"; ₹36 cr provided for dues on a terminated programme. Customer not named; an insurance claim filed.', 'Operational lapses that cost money; the process "has since been remediated" (CEO).'],
      ['One-off charges', 'Watch', `₹${n0(ex26)} cr in FY26 and ₹${n0(exQ1)} cr in Q1FY27; adjusted profit is the company's headline measure.`, 'Two of the last five quarters; we use reported numbers for forecasts.'],
      ['Auditor and accounts', 'Good', 'Deloitte Haskins & Sells LLP re-appointed; key audit matter on goodwill.', 'No qualification found in the sources read.'],
      ['Shareholder returns', 'Good', `Interim dividend ₹${FY26.dpsInterim} a share for FY26 (₹${n0(cr(FY26.dividendDeclaredMn))} cr); no equity raised for acquisitions.`, 'More than half of profit paid out.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (published 14-Jul-2026); Q1FY27 call (published 11-Aug-2026); GAM Research' },
    { callout: '**Governance flag: AMBER.** Nothing we read suggests money leaving the company or misleading accounts. The amber is for exceptional charges in two of five quarters, two of them from service failures in healthcare, and a board where the promoter family holds the chair and vice-chair.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./FSL.part3b') };
