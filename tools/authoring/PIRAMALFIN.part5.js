// Piramal Finance report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street,
// street view and critiques.
const X = require('./PIRAMALFIN.ctx');
const { C, D, F, fin, n0, n1, n2, pc, ST, se, tpHi, tpLo, tpMed, Q1, shortDate } = X;
const SH = X.M.shareholding.rows;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the Piramal family (promoter group) held ${SH.Promoters.at(-1)}%, unchanged since the listing, with no pledge reported. Domestic institutions (mutual funds and insurers) rose from ${SH.DIIs[0]}% in Sep-2025 to ${SH.DIIs.at(-1)}%, foreign investors held ${SH.FIIs.at(-1)}% and retail and others ${n1(SH.Public.at(-1) + SH.Others.at(-1))}%. The number of shareholders fell from ${n0(SH['No. of Shareholders'][0])} to ${n0(SH['No. of Shareholders'].at(-1))}, consistent with retail holders who came with PEL selling to funds. We could not obtain the named holders above 1% (gap).` },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a committed family promoter and a retail banker as CEO; the real-estate years still weigh',
  blocks: [
    { p: `Ajay Piramal is group chairman; his son Anand Piramal became chairman of Piramal Finance at the merger (Sep-2025). Jairam Sridharan, a retail banker and former Axis Bank CFO, is MD & CEO and has run the retail build-out. The family has kept its 46% through the demerger, the buyback and the merger. The main governance questions come from the past: the wholesale real-estate book built before 2021 (₹43,500 cr in 2022) was concentrated and lost heavily; AIF investments drew the RBI's Dec-2023 circular provisions; and the Q4FY26 exceptional gains were used to absorb legacy provisions in the same quarter. We found no regulatory action against the company in our sources.` },
    { verdicts: [
      ['Promoter and sponsor', 'Good', '46% stake held through three restructurings (diluted to ~44% by the Aug-2026 QIP until the warrants convert); no pledge reported.', 'Aligned with minority holders; subscribing ₹1,750 cr of warrants at the QIP price.'],
      ['Management quality', 'Good, recent', 'Retail franchise built from ~₹5,300 cr (FY21) to ₹91,000 cr; legacy book run down as promised.', 'Delivery on the retail plan is credible; returns still low.'],
      ['Capital allocation history', 'Weak', 'Concentrated real-estate lending (before 2021) and AIF structures led to FY23-FY24 losses; the buyback (2023) and demerger returned value.', 'The main reason for a discount in the past; mostly behind.'],
      ['Accounting and disclosure', 'Moderate', 'Q4FY26 gains and legacy provisions netted in one quarter; growth vs legacy split disclosed quarterly.', 'See earnings quality (AMBER).'],
      ['Related parties and group structure', 'Moderate', 'Insurance JV and alternatives business inside the lender; Piramal Pharma and the family\'s other businesses outside it.', 'Watch transactions with group entities.'],
      ['Regulatory record', 'Moderate', 'No action found in our sources; the 2025 merger was driven by RBI listing rules.', 'Neutral.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Business Standard (Sep-2025); Motilal Oswal, Arihant and Emkay notes (Apr-Jul 2026); GAM Research' },
    { callout: '**Our view: AMBER.** The promoter is committed and the current management has done what it said. But the real-estate book showed how much risk the group was once willing to take, and the clean-up was paid for partly with one-off gains rather than earnings. We need a few years of steady retail-led results before rating governance GREEN.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const MO = fy => se('Motilal Oswal', fy), EM = fy => se('Emkay Global', fy), AR = fy => se('Arihant Capital', fy);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit nearly triples by FY29E on the FY26 reported base, but ROE stays below 11%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%, excl. fees)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Screener.in (merged basis); GAM estimates. FY26 profit incl. ₹1,326 cr Q4 exceptional gains. FY25 EPS on the merged share count. Shares: 22.66 cr (FY26), ${n2(F.sharesOut[0])} cr (FY27E, after the Aug-2026 QIP), ${n2(F.sharesOut[1])} cr (FY28E, after the warrants convert). No tax in FY27-29E (tax losses); payout 15%.` } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (notes dated 17-Jul-2026, standing on 30-Sep)', head: ['Metric', 'GAM', 'Motilal Oswal', 'Emkay', 'Arihant'], rows: [
      cmpRow('FY27E PAT (₹ cr)', '{{F.pat.0|num}}', n0(MO('FY27E').pat), n0(EM('FY27E').pat), n0(AR('FY27E').pat)),
      cmpRow('FY28E PAT (₹ cr)', '{{F.pat.1|num}}', n0(MO('FY28E').pat), n0(EM('FY28E').pat), n0(AR('FY28E').pat)),
      cmpRow('FY29E PAT (₹ cr)', '{{F.pat.2|num}}', '–', n0(EM('FY29E').pat), n0(AR('FY29E').pat)),
      cmpRow('FY28E EPS (₹)', '{{F.eps.1|n2}}', n1(MO('FY28E').eps), n1(EM('FY28E').eps), n1(AR('FY28E').eps)),
      cmpRow('FY28E BVPS (₹)', '{{F.bvps.1|n1}}', n0(MO('FY28E').bvps), n1(EM('FY28E').bvps), n1(AR('FY28E').bvps)),
      cmpRow('FY28E ROE (%)', '{{F.roe.1|pct}}', `${MO('FY28E').roe}%`, '–', '–'),
    ], source: 'Motilal Oswal, Emkay and Arihant results updates (17-Jul-2026). No dated consensus EPS was available to us (gap).' } },
    { callout: `**Where we differ:** we sit between Arihant (the most cautious) and Motilal Oswal / Emkay. On FY28E PAT we are ${pc((F.pat[1] / MO('FY28E').pat - 1) * 100)} vs Motilal Oswal and ${pc((F.pat[1] / AR('FY28E').pat - 1) * 100)} vs Arihant. The difference with the bulls is mostly credit cost (we hold ~1.6% vs their path toward the growth book's level), opex (we cut ~${Math.round((fin.opexPct[1] - F.opexPct[1]) * 100)}bp of AUM by FY28E; they assume faster operating leverage) and new equity (Emkay built in ₹4,000 cr; the July notes predate the QIP and warrants, so none of the three has the final ₹3,850 cr at ₹2,110). Our FY28E book per share (₹{{F.bvps.1|num}}) is close to Emkay's for that reason.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: positive but cooling after a re-rating, targets ₹${n0(tpLo)}-${n0(tpHi)}`,
  blocks: [
    { p: `On 30-Sep-2026 the three dated notes we could open were all positive: ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${shortDate(s.date)}; ${s.method} ${s.multiple})`).join(', ')}. The median target was ₹${n0(tpMed)}. Targets have risen with the price: Motilal Oswal from ₹2,220 (Apr) to ₹2,620, Arihant from ₹2,460 to ₹2,545 while downgrading to Accumulate after a ~65% re-rating in 12 months, Emkay from ₹2,000 to ₹2,250. S&P Global's consensus on 22-Jun-2026 (eight analysts) was ₹1,966, before the July upgrades. We could not find dated views from other brokers (gap).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Our view'], wide: [0, 1], rows: D.critiques.map((a, i) => [a, [
      'Agree: we use FY27E as the first clean year; FY26 earnings say little.',
      'Agree: hence the ₹3,850 cr QIP and warrants (Aug-Sep 2026), which are in our base case.',
      `Agree: taxed at 25% our FY28E ROE would be ~${n1(X.taxedRoe28)}%; the multiple should reflect that the shield ends.`,
      'Watch: not yet in Stage 3; one reason we hold credit cost at ~1.6-1.7%.',
      'Agree: legacy is small now; after FY27 it should not matter.',
    ][i] || '–']), source: 'Broker notes (Apr-Jul 2026); GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
