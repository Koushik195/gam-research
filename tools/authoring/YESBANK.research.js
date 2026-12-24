// Yes Bank report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, loan book, spread and NIM, asset quality, deposits and funding, capital and SMBC, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in YESBANK.ctx.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./YESBANK.ctx');
const { F, V, SG, n0, n1, n2, pc, pc1, price, pbMult, bvSep28, PB22, fwdPb, fwdPbNow, trailPbNow, rating, ST, Q1, SM, mv, mv22, tpMed, tpLo, tpHi, underwrite, sens } = X;
const P2 = require('./YESBANK.part2'), P3 = require('./YESBANK.part3'), P4 = require('./YESBANK.part4'), P5 = require('./YESBANK.part5'), P6 = require('./YESBANK.part6');

const cover = {
  headline: `Yes Bank is safe again and SMBC is its anchor, but ROE is still ~8%; the house rule says ${rating} at {{dcf.tp|inr1}}, we would underwrite ~₹${n1(underwrite)}`,
  lead: `Yes Bank is a ₹4.6 lakh crore private bank that failed in March 2020 and was rebuilt under an RBI reconstruction scheme led by SBI. Six years on it lends ₹${n0(Q1.advances)} cr (45% retail, 24% commercial, 31% corporate), holds ₹${n0(Q1.deposits)} cr of deposits (CASA ${Q1.casaRatio}%), has gross NPAs of ${Q1.gnpa}% and earned ROA ${Q1.roa}% / ROE ${Q1.roe}% in Q1FY27. Japan's SMBC bought 24.9% in 2025 at ₹${SM.price} a share and is the largest holder, but not a promoter; no open offer was needed. The street values the stock on **price to book (about 1.1x FY28E; targets ₹${n1(tpLo)}-${n1(tpHi)}, median ₹${n1(tpMed)}, 8 of 12 tracked brokers Sell/Reduce in July)**. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. The house rule applies **${pbMult}x to Sep-28E book of ₹${n1(bvSep28)}** (own ${n2(PB22.med)}x forward P/B median since Apr-2022, the turnaround window, × the bank set's ${pc(mv22)} re-rating) and gives **{{dcf.tp|inr1}} ({{dcf.upside|chg}}): ${rating}.** We flag it: the move belongs to banks earning 12-19% ROE, and on the last 12 months' multiple we would underwrite only ~₹${n1(underwrite)} (${pc((underwrite / price - 1) * 100)}). Bull {{scen.bull.tp|inr1}}; bear {{scen.bear.tp|inr1}}.`,
  arguments: [
    { h: 'The clean-up is done; the earning power is not', p: `GNPA fell from 13.9% (Mar-22) to ${Q1.gnpa}% after the stressed loans went to the J.C. Flowers ARC, and net NPAs are ${Q1.nnpa}%. But ROA was 0.8% in FY26 and ${Q1.roa}% in Q1FY27, helped by security-receipt write-backs (₹1,559 cr in FY26, about a third of pre-tax profit). The bank's NIM of ${Q1.nim}% stays low because ~${Q1.pslDepositsPctAssets}% of assets sit in low-yield priority-sector deposits and CASA is ${Q1.casaRatio}%.` },
    { h: 'SMBC changes the risk, not yet the returns', p: `SMBC paid ₹${SM.price} (about 1.4x the then book of ~₹15.3) for 20% from SBI and seven banks and 4.2% from Carlyle, and has two board seats and a pre-emptive right in future raises. Ratings were upgraded (Moody's Ba1, CARE AA+, ICRA AA; S&P BB+). It stays below 25% (RBI approval up to 24.99%), so it is not a promoter and made no open offer: minority holders get an anchor, not a buyer.` },
    { h: 'Growth from margins and costs, while write-backs fade', p: `Management guides loans +15-17%, NIM "north of 3%" by FY28 and ROA "around 1%" in FY27. We assume NII ÷ advances up ~30bp, opex growing ~10% a year (cost-to-income ${n1(X.bankCI(X.fi('FY26')))}% FY26 to ~${n1(X.ciF[2])}% FY29E) and credit cost rising from 0.35% to {{F.creditCost.2|pct}} as security-receipt gains run off: profit +${pc(((F.pat[2] / X.fin.pat[X.fi('FY26')]) ** (1 / 3) - 1) * 100).slice(1)} a year to FY29E, ROE ~{{F.roe.2|pct}} by FY29E.` },
    { h: 'The rule and the street disagree', p: `At ₹${n1(price)} the stock trades at ${n2(trailPbNow)}x Jun-26 book and ${n2(fwdPbNow)}x our FY28E book, a little below its own ${n2(PB22.med)}x forward median since 2022; it has not shared in the 2025-26 re-rating of mid-size banks. The rule imports that ${pc(mv22)} re-rating and gives ${pbMult}x; the street (1.1x) and our returns checks (justified P/B ₹${n1(mv('jpb').value)}, residual income ₹${n1(mv('ri').value)}) say ROE of ~9-10% does not earn it. Pending: the Supreme Court's AT1 ruling (CARE: 2.5-3 points of CET1 if adverse).` },
  ],
  keyRows: [['Advances (₹ cr)', 'aum', 'num'], ['Advances growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NII ÷ avg advances', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Supreme Court judgment on the AT1 bond write-down (reserved after arguments ended on 26-Feb-2026): an adverse ruling would cut CET1 by ~2.5-3 points (CARE).',
    'Q2FY27 results (due by mid-November 2026): NIM (we expect ~2.8%), security-receipt gains against the ₹800-1,000 cr FY27 guidance, retail loan growth.',
    'Use of the enabling resolution to raise up to ₹7,500 cr of equity (dilution capped at 10%); SMBC has a pre-emptive right.',
    'Any move by SMBC above 24.99% (would need RBI approval and trigger an open offer) or a sale by SBI (10.8%) or Advent (8.5%).',
    'Expected-credit-loss provisioning for banks from Apr-2027 (RBI); Yes Bank has not disclosed the transition impact.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QQ = SG.quarterly, QK = X.QK;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Profit: a ₹16,433 cr loss in FY20, ₹3,512 cr in FY26', unit: 'Consolidated net profit (₹ crore); FY27-29E GAM', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'stacked', title: 'Corporate loans drive growth; retail is flat', unit: 'Net advances by segment (₹ \'000 crore), quarter-end', x: QQ.map(q => q.q), series: [
        { name: 'Retail', values: QQ.map(q => Math.round(q.retail / 100) / 10), fmt: 'n1' },
        { name: 'Commercial', values: QQ.map(q => Math.round(q.commercial / 100) / 10), fmt: 'n1' },
        { name: 'Corporate & institutional', values: QQ.map(q => Math.round(q.cib / 100) / 10), fmt: 'n1' },
      ], minLabel: 30, source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Bank-reported NIM: 2.5% to 2.7% in a year, still far below peers', unit: 'NII ÷ average interest-earning assets (%)', x: QK.map(q => q.q), series: [{ name: 'NIM', values: QK.map(q => q.nim), fmt: 'pct' }], labels: 'all', min: 0, max: 3.5, source: 'Company presentations' },
      { type: 'column', title: 'Credit cost is low, but flattered by write-backs', unit: 'Provisions ÷ average advances (%); FY27-29E GAM', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.4, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: 2-3% to FY24, ~10% by FY29E', unit: 'ROE and ROA on total assets (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 12, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Book per share: ₹116 before the collapse, ₹13-17 since', unit: 'Book value per share at March (₹)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ~1.2x since 2022, ${n2(fwdPbNow)}x now`, unit: `Price ÷ next full-year book (x), issue-neutral; orange line = the rule's ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, min: 0, lines: [{ v: Math.round(PB22.med * 100) / 100, text: `Median since Apr-2022: ${n2(PB22.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr1}} vs the street (Jul-Aug 2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM underwrite', 'GAM (rule)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), underwrite, V.tp], fmt: 'n1' }], labels: 'all', highlight: 'GAM (rule)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press roundups (19-Jul to 21-Aug 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
