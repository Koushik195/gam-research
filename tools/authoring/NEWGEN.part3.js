// NEWGEN report, part 3: moat, management record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./NEWGEN.ctx');
const { n0, n1, A, b, Q1, FY26, FY25, BS, BS25, REC, C, D, MG, mcap, recDays, esopSwingPp, fcf5, yld26, PROF, ASOF_TXT, shortDate } = X;
const OH = D.ownership, SHP = X.M.shareholding, shAt = (k, p) => SHP.rows[k][SHP.periods.indexOf(p)];
const ffVal = mcap * (100 - OH.jun26.promoters) / 100, OI = C.otherIncome26, OX = C.otherExpenses26;
const verdict = s => (s >= 4 ? 'Strong' : s === 3 ? 'Fair' : 'Thin');
const pay = MG.pay26Cr, promDiv = 38.1;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: hard to rip out once installed, but a small vendor selling by tender against global platforms, with AI as an open question',
  blocks: [
    { p: `Newgen's software sits inside a bank's daily work: opening accounts, approving loans, handling trade documents, storing records. Replacing it means re-building those workflows and re-training staff, so customers stay. That shows in the numbers: annual maintenance and support revenue (₹${n0(FY26.annuityCr - 198.95)} cr, about half of revenue) grew in FY26 even as new licence sales fell 18%. What the company lacks is size and pricing power. It wins business through tenders (RFPs) at fixed prices, it is a fraction of the size of the global platforms it meets in the US and Europe, and its margin has stayed in a 22-26% band for five years while revenue doubled.` },
    { exhibit: { type: 'table', title: 'Where Newgen is strong, and where the moat is thin', head: ['Factor', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(m => [m.factor, m.why.replace(/Rs/g, '₹'), verdict(m.score)]), source: 'Q4FY26 and Q1FY27 presentations and calls; AR FY26; analyst-firm placements as quoted by the company; GAM Research' } },
    { callout: '**Our view:** the installed base is the asset. It makes about 60% of revenue recurring and gives Newgen a customer list to sell AI and cloud versions to. It does not give pricing power: the company itself says pricing of AI features "will remain work in progress". We score the competitive position as middling: revenue is protected, growth and margins are not.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Management record', kicker: 'Credibility', title: 'Management record: no numeric guidance, a 23-25% margin habit that has held, and growth talk that FY26 did not bear out',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'What was said', 'Outcome so far'], wide: [1, 2], rows: [
      ['Q4FY26 call (30-Apr-2026)', '"We are very hopeful that we should be able to push back our growth very fast" after a year of +5.9%.', `Q1FY27 revenue +${n1(Q1.revenueYoyPct)}% YoY: back in double digits, on a weak base (Q1FY26 +2%).`],
      ['Q1FY27 call (16-Jul-2026)', 'No formal guidance; "hopeful that we will maintain a double-digit growth".', 'Open. We model +${n1(X.F.salesGrowth[0])}% for FY27E.'],
      ['Q1FY27 call', '"We usually have 23% to 25% EBITDA margin for the entire year."', `Held: ${A.ebitdaMargin.slice(b - 4, b + 1).map(n1).join('%, ')}% in FY22-FY26 (Screener basis). FY26 was helped by the share-based-pay credit.`],
      ['Q1FY27 call', `The Q1 shortfall in implementation revenue (−${Math.abs(Q1.implementationYoyPct)}% YoY) should be recovered in later quarters.`, 'Open; Q2FY27 results fall after our as-of date.'],
      ['Q4FY26 and Q1FY27 calls', 'A buyback was suggested by an analyst; management said the input has been "given to Board". An acquisition has been "deliberated for last couple of years".', 'No buyback or acquisition announced in the filings we read up to 30-Sep-2026. Cash and investments stood at ₹${n0(FY26.cashCo)} cr at Mar-2026 (₹${n0(FY25.cashCo)} cr a year earlier).'],
      ['Q1FY27 call', 'Asked for an order-book number, management said "we have to wait for some time more".', 'Bookings are still given once a year as a growth rate (+13% in FY26).'],
    ], source: 'Q4FY26 call (30-Apr-2026) and Q1FY27 call (16-Jul-2026) transcripts; Screener.in. Earlier call transcripts were not read, so the record before FY26 is judged on results only.' } },
    { p: `Newgen does not publish targets, so there is little to hold it to. The pattern we can check is the margin: it has stayed inside or just above the 23-25% the CFO describes for four of the last five years (FY23 was 21.8%). On growth, the record is weaker. Revenue grew 25-28% a year in FY23-FY24, 20% in FY25 and 5.9% in FY26, and management did not signal the slowdown in advance in anything we read. **The CEO changed on 1-Aug-2026**: Virender Jeet, with Newgen since 1992, "decided to step down" and Tarun Nandwani (33 years at the company, previously COO) took over; no reason beyond that was given. It is an internal hand-over between long-serving people, so we do not read a change of strategy into it, but the new CEO has no public record of forecasts to judge.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: the profit is real, but customers pay slowly; receivables are ${REC.debtorDays['Mar-26']} days of revenue and ₹${n0(REC.over12mGrossCr)} cr is over a year old`,
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / FY26.patCr * 100)}% of reported profit; over FY22-FY26 ₹${n0(fcf5.cfo)} cr against profit of ₹${n0(fcf5.pat)} cr (${Math.round(fcf5.cfo / fcf5.pat * 100)}%). Capex is small (₹${n0(fcf5.capex)} cr in five years).`, 'Adequate'],
      ['Receivables', `Net ₹${n0(BS.receivablesNetCr)} cr (₹${n0(BS25.receivablesNetCr)} cr a year earlier, +${Math.round((BS.receivablesNetCr / BS25.receivablesNetCr - 1) * 100)}% on revenue +5.9%); company debtor days ${REC.debtorDays['Mar-26']} (${REC.debtorDays['Mar-25']}). With unbilled revenue (₹${n0(BS.contractAssetsCr)} cr): ${n0(recDays(BS))} days (${n0(recDays(BS25))}). EMEA is the largest block (₹${n0(REC.byRegion26.EMEA)} cr gross, ₹${n0(REC.byRegion25.EMEA)} cr a year earlier).`, 'Weak'],
      ['Old receivables and provisions', `₹${n0(REC.over12mGrossCr)} cr gross is more than 12 months past the invoice date (₹${n0(REC.over12mGrossFy25Cr)} cr). Loss allowance ₹${n0(BS.lossAllowanceCr)} cr = ${REC.allowancePct}% of gross (${REC.allowancePctFy25}%); ₹${n1(REC.impairmentChargeCr)} cr charged in FY26 (₹${n1(REC.impairmentChargeFy25Cr)} cr), 3.0% of revenue.`, 'Provided for; watch'],
      ['Share-based pay', `A credit of ₹${n1(Math.abs(FY26.esopCostCr))} cr in FY26 against a charge of ₹${n1(FY26.esopCostFy25Cr)} cr in FY25: a swing worth ${n1(esopSwingPp)} points of margin. Without it FY26's margin would have been about ${n1(FY26.ebitdaPct - esopSwingPp)}%, below FY25's.`, 'Flatters FY26'],
      ['Exceptional items', `₹${n1(FY26.exceptionalCr)} cr in FY26: ₹${n1(FY26.labourCodesCr)} cr for the new Labour Codes (gratuity and leave) and ₹${n1(FY26.legalClaimCr)} cr for a refund and costs after a bank in Qatar won a court case over deliverables it said were not delivered. We value on EPS before these (₹${n1(FY26.epsPreExc)}); the legal claim is a real cost of fixed-price work.`, 'One-off, mostly'],
      ['Other income', `₹${n1(OI.total)} cr (₹${n1(OI.fy25.total)} cr): deposit and bond interest ₹${n1(OI.depositInterest + OI.bondInterest)} cr, mutual-fund gains ₹${n1(OI.mfGains + OI.fairValueGains)} cr. About ${n1(yld26)}% on average cash; it is ${Math.round(OI.total / FY26.pbtBeforeExcCr * 100)}% of profit before tax and exceptional items.`, 'Fine; large share'],
      ['Capitalised development', 'None of note: R&D (8.5% of revenue) is expensed. No goodwill beyond ₹2.8 cr.', 'Clean'],
      ['Audit', `${PROF.auditor}; unmodified opinion. One key audit matter: revenue on fixed-price implementation contracts (recognised by stage of completion). Contingent tax demands ₹${n1(BS.contingentTaxCr)} cr.`, 'Clean'],
    ], source: 'AR FY26 (cash-flow statement; notes 10, 17, 27, 28, 31, 31A, 41; auditor\'s report); Q4FY26 and Q1FY27 presentations; Screener.in; GAM Research' } },
    { callout: `**Our read:** there is nothing here that says profit is overstated: development is expensed, the audit is clean and the company provides for old debts (${REC.allowancePct}% of gross receivables). The weak point is collection. Receivables grew more than four times as fast as revenue in FY26, with the Gulf slow to pay (the Q4FY26 call spoke of disrupted collections), and debtor days only eased to ${Q1.debtorDays} by Jun-2026. Operating cash flow was ${Math.round(fcf5.cfo / fcf5.pat * 100)}% of profit over five years. We hold working capital at about ${Math.round(X.F.owcPct)}% of revenue in our forecasts and do not assume it improves.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The two founders and one family member hold ${OH.jun26.promoters}% (Jun-2026): ${OH.promoterDetail.map(h => `${h.holder} ${h.pctMar26}%`).join(', ')} at 31-Mar-2026. ${OH.pledge} The promoter share has come down from ${shAt('Promoters', 'Dec 2023')}% (Dec-2023). The founders' share counts in the annual report are almost unchanged between Mar-2025 and Mar-2026, so the FY26 part of that fall is dilution from shares issued to the employee-share trusts, not selling; we have not traced the FY25 part (55.0% to 53.8%) to a disclosure and do not call it a sale. ${OH.largeHolders[0].holder} held ${OH.largeHolders[0].pctMar26}% at Mar-2026. Free float is about ₹${n0(ffVal)} cr at the ${ASOF_TXT} close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Dec-2023 to Jun-2026', head: ['Holder', 'Dec-2023', 'Dec-2024', 'Mar-2026', 'Jun-2026'], rows: [['Promoters', 'Promoters'], ['Foreign institutions', 'FIIs'], ['Domestic institutions', 'DIIs'], ['Public (incl. retail)', 'Public'], ['Others (incl. employee-share trusts)', 'Others']].map(([n, k]) => [n, ...['Dec 2023', 'Dec 2024', 'Mar 2026', 'Jun 2026'].map(p => `${shAt(k, p)}%`)]).concat([['Number of shareholders', ...['Dec 2023', 'Dec 2024', 'Mar 2026', 'Jun 2026'].map(p => n0(shAt('No. of Shareholders', p)))]]), source: 'BSE shareholding patterns via Screener.in' } },
  { callout: `**Our read:** founders with over half the company and no pledge are well aligned with other shareholders. The weak spot is who has been on the other side of the fall: foreign holdings went from ${shAt('FIIs', 'Dec 2024')}% (Dec-2024) to ${OH.jun26.fii}% and domestic funds hold only ${OH.jun26.dii}%, while the number of shareholders has doubled since Dec-2023 to ${n0(OH.jun26.shareholders)}. Institutions have been leaving and small investors buying, which usually means few natural buyers if results disappoint again.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-controlled, clean audit and no related-party dealings beyond pay; the board is promoter-heavy and senior pay jumped in a flat year',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'FY26 pay (₹ cr)'], wide: [1], rows: [
      ['Diwakar Nigam', 'Chairman and Managing Director; co-founder; holds 22.0%', n1(pay['Diwakar Nigam (CMD)'])],
      ['T.S. Varadarajan', 'Vice Chairman and whole-time director; co-founder; holds 22.3%', n1(pay['T.S. Varadarajan (WTD)'])],
      ['Priyadarshini Nigam', 'Whole-time director; promoter; spouse of Diwakar Nigam; holds 9.2%', n1(pay['Priyadarshini Nigam (WTD)'])],
      ['Tarun Nandwani', 'Chief Executive Officer from 1-Aug-2026 (COO before); 33 years at Newgen', `${n1(pay['Tarun Nandwani (COO)'])} (of which share-based ₹9.3 cr)`],
      ['Virender Jeet', 'CEO until 31-Jul-2026; with Newgen since 1992', `${n1(pay['Virender Jeet (CEO)'])} (of which share-based ₹6.6 cr)`],
      ['Arun Kumar Gupta', 'Chief Financial Officer', n1(pay['Arun Kumar Gupta (CFO)'])],
    ], source: 'AR FY26 (Rule 5(2) statement of remuneration; notes 17A and 35); Q1FY27 presentation and call. Shareholdings at 31-Mar-2026.' } },
    { verdicts: [
      ['Board', 'Medium', 'Eight directors: three promoters in executive roles, Shubhi Nigam, daughter of Diwakar and Priyadarshini Nigam, as a non-executive, non-independent director (from 26-Nov-2025), and four independent directors. The Chairman is also the Managing Director.', 'Half independent, as the rules require, but three of the eight are one family and the chair sits with a founder.'],
      ['Succession', 'Watch', 'Both founders are still executives after 34 years; the CEO changed on 1-Aug-2026 with no reason given beyond "decided to step down". The successor is an insider of 33 years.', 'Orderly on the surface; the reason for the change is a gap.'],
      ['Related parties', 'Good', 'The related-party note lists only key management personnel: pay, sitting fees and dividends. No promoter companies trade with Newgen.', 'Nothing to adjust.'],
      ['Pay', 'Watch', `The CMD earned ₹${n1(pay['Diwakar Nigam (CMD)'])} cr, 79 times the median employee; the three promoter directors together ₹${n1(pay['Diwakar Nigam (CMD)'] + pay['T.S. Varadarajan (WTD)'] + pay['Priyadarshini Nigam (WTD)'])} cr plus ₹${n1(promDiv)} cr of dividends. The then COO and CEO received ₹12.2 cr and ₹10.1 cr (₹3.8 cr and ₹4.8 cr in FY25), mostly share-based, in a year revenue grew 5.9%.`, 'Promoter pay is 5% of profit: not small. Share awards vested as growth stalled.'],
      ['Accounts and audit', 'Good', `${PROF.auditor}; unmodified opinion; one key audit matter (fixed-price contract revenue). Development cost expensed.`, 'Clean.'],
      ['Disclosure', 'Medium', 'Detailed quarterly revenue splits, but no order book, no numeric guidance, and the Q4FY26 call quoted operating cash flow of ₹302 cr against ₹232 cr in the accounts.', 'Adequate; forecasting is harder than it should be.'],
      ['Capital allocation', 'Medium', `₹${n0(FY26.cashCo)} cr of cash (${Math.round(FY26.cashCo / mcap * 100)}% of market value) earning about 5%; dividends ₹${n0(fcf5.div)} cr in five years (₹${FY26.dps} a share for FY26); no acquisition, no buyback yet.`, 'Safe, but idle cash holds ROE near 18%.'],
      ['Promoter pledge and legal', 'Good', `${OH.pledge.split(';')[0]}. One customer dispute lost in Qatar (₹${n1(FY26.legalClaimCr)} cr); contingent tax demands ₹${n1(BS.contingentTaxCr)} cr.`, 'Small.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard: overall AMBER (medium)', source: 'AR FY26 (board\'s report, corporate governance report, notes 17, 31A, 35, 41, auditor\'s report); Q4FY26 and Q1FY27 calls; GAM Research. Verdicts are ours.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./NEWGEN.part3b') };
