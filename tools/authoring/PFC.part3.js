// Power Finance Corporation report, part 3: the loan book (mix, disbursements, new areas, guidance vs delivery) and
// spread and NIM.
const X = require('./PFC.ctx');
const { C, SG, F, n0, n1, n2, pc, AK, Q1 } = X;
const LM = SG.loanMix, DB = SG.disbursements, NA = SG.newAreas, MX = SG.mixFy26;
const bp = v => `${v < 0 ? '−' : '+'}${n0(Math.abs(v))}bp`;
const tot = LM.total, shr = (v, i) => n1(v / tot[i] * 100);

const franchise = {
  id: 'franchise', nav: 'Loan book & disbursements', kicker: 'The loan book', title: 'The loan book: three-quarters government, and growth has stalled',
  blocks: [
    { p: `PFC's ₹${n0(tot[1])} cr book (Jun-26) is ${n0(LM.byOwner.government[1] / tot[1] * 100)}% to government-owned borrowers (state utilities, central PSUs, state joint ventures) and ${n0(LM.byOwner.private[1] / tot[1] * 100)}% to private developers (renewable, transmission and infrastructure projects). Distribution (₹${n0(LM.rows[4].v[1])} cr) and conventional generation (₹${n0(LM.rows[0].v[1])} cr) are two-thirds of it. Distribution loans shrank 2% in the year to June as utilities repaid short-term (6-month revolving) loans, transmission grew 16% and "others" 65%. The FY26 mix by purpose: transmission & distribution ${MX.tdPct}%, conventional generation ${MX.convGenPct}%, renewables incl. large hydro ${MX.rePct}%, infrastructure ${MX.infraPct}%.` },
    { exhibit: { type: 'table', title: 'Loan book by segment (₹ crore)', head: ['Segment', 'Jun-25', 'Share', 'Jun-26', 'Share', 'YoY'], rows: [
      ...LM.rows.map(r => [r.name, n0(r.v[0]), `${shr(r.v[0], 0)}%`, n0(r.v[1]), `${shr(r.v[1], 1)}%`, pc((r.v[1] / r.v[0] - 1) * 100)]),
      ['**Total**', `**${n0(tot[0])}**`, '100%', `**${n0(tot[1])}**`, '100%', `**${pc((tot[1] / tot[0] - 1) * 100)}**`],
      ['of which government borrowers', n0(LM.byOwner.government[0]), `${shr(LM.byOwner.government[0], 0)}%`, n0(LM.byOwner.government[1]), `${shr(LM.byOwner.government[1], 1)}%`, pc((LM.byOwner.government[1] / LM.byOwner.government[0] - 1) * 100)],
      ['of which private borrowers', n0(LM.byOwner.private[0]), `${shr(LM.byOwner.private[0], 0)}%`, n0(LM.byOwner.private[1]), `${shr(LM.byOwner.private[1], 1)}%`, pc((LM.byOwner.private[1] / LM.byOwner.private[0] - 1) * 100)],
    ], source: 'Q1FY27 presentation (E&M funding reclassified into infrastructure & logistics)' } },
    { pair: [
      { type: 'column', title: 'Sanctions run far ahead of disbursements', unit: 'Sanctions and disbursements (₹ \'000 crore; excl. RDSS/IPDS grants)', x: AK.map(a => a.fy), series: [{ name: 'Sanctions', values: AK.map(a => Math.round(a.sanctions / 1000)), fmt: 'num' }, { name: 'Disbursements', values: AK.map(a => Math.round(a.disbursements / 1000)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26' },
      { type: 'column', title: 'Q1FY27 disbursements fell 44%, led by distribution', unit: 'Disbursements (₹ \'000 crore)', x: DB.rows.map(r => r.name), series: [{ name: 'Q1FY26', values: DB.rows.map(r => Math.round(r.v[0] / 100) / 10), fmt: 'n1' }, { name: 'Q1FY27', values: DB.rows.map(r => Math.round(r.v[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { h: 'New areas: renewables, infrastructure, nuclear, storage' },
    { exhibit: { type: 'table', title: 'Cumulative sanctions and disbursements in the new areas, to 31-Mar-2026 (₹ crore)', head: ['Area', 'Sanctioned', 'Disbursed', 'Disbursed %'], rows: [
      ...NA.reCumulative.rows.map(r => [`Renewables: ${r[0].toLowerCase()}`, n0(r[1]), n0(r[2]), `${n0(r[2] / r[1] * 100)}%`]),
      ...NA.infraCumulative.rows.slice(0, 6).map(r => [`Infrastructure: ${r[0].toLowerCase()}`, n0(r[1]), n0(r[2]), `${n0(r[2] / r[1] * 100)}%`]),
      ['**Infrastructure total**', `**${n0(NA.infraCumulative.sanctioned)}**`, `**${n0(NA.infraCumulative.disbursed)}**`, `${n0(NA.infraCumulative.disbursed / NA.infraCumulative.sanctioned * 100)}%`],
    ], source: 'AR FY2025-26 directors\' report' } },
    { p: `Renewables are the growth engine (book ₹${n0(MX.reBookCr)} cr, +11% in FY26, 32% of generation loans). Infrastructure is newer and slower: of ₹${n0(NA.infraCumulative.sanctioned)} cr sanctioned only ₹${n0(NA.infraCumulative.disbursed)} cr has been paid out, and roads (₹64,284 cr sanctioned, ₹6,206 cr disbursed) barely started; the infrastructure book grew 7.5% to ₹${n0(MX.infraBookCr)} cr. In FY26 PFC sanctioned ₹26,000 cr to NPCIL for a ₹37,142 cr nuclear project, and ~₹16,000 cr for battery and pumped storage (Q4FY26 meet).` },
    { exhibit: { type: 'table', title: 'Guidance vs delivery', head: ['What was promised', 'When', 'What happened'], wide: [0, 2], rows: [
      ['FY26 loan growth 10-11%', 'FY26 calls', 'Delivered 6.8%: ₹1.28 lakh cr of repayments (refinancing by banks, DISCOMs repaying short-term loans)'],
      ['FY27 loan growth ~10%', 'Q4FY26 meet, 13-May-2026', `Q1FY27: +${n1(Q1.loanGrowthYoY)}% YoY, ${X.pc1(Q1.loanGrowthQoQ)} QoQ; disbursements −44%; management now points to 2HFY27`],
      ['FY27 spread 2.40-2.50%', 'Q4FY26 meet', `Q1FY27 ${n2(Q1.spreadCo)}% (in range); yield −45bp YoY, cost of funds −33bp`],
      ['No new stress; recoveries from legacy Stage 3', 'Q4FY26 meet', 'Q1FY27: Stage 3 flat at ₹6,315 cr; ~₹560 cr write-back on a state utility rating upgrade'],
    ], source: 'Q4FY26 investor meet transcript; Q1FY27 presentation; Motilal Oswal (8-Aug-2026)' } },
    { callout: `**So what:** PFC has the sanctions (an undisbursed pipeline of ₹2.5-3 lakh cr) but not the drawdowns, and repayments are high because its best borrowers can now borrow elsewhere. We assume ${n0(F.aumGrowth[0])}% / ${n0(F.aumGrowth[1])}% / ${n0(F.aumGrowth[2])}% loan growth for FY27-29E, below management's ~10% and close to Motilal Oswal and Morgan Stanley (6-7%).` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: the spread holds, but yields are falling faster than costs',
  blocks: [
    { exhibit: { type: 'table', title: 'Company basis (% of average interest-earning assets; cost of funds includes FX costs)', head: ['', 'Q1FY26', 'FY26', 'Q1FY27', 'Change YoY'], rows: [
      ['Yield on earning assets', '10.01', '9.96', n2(Q1.yieldCo), bp((Q1.yieldCo - 10.01) * 100)],
      ['Cost of funds', '7.40', '7.50', n2(Q1.cofCo), bp((Q1.cofCo - 7.40) * 100)],
      ['Spread', '2.61', '2.46', n2(Q1.spreadCo), bp((Q1.spreadCo - 2.61) * 100)],
      ['NIM', '3.68', '3.55', n2(Q1.nimCo), bp((Q1.nimCo - 3.68) * 100)],
    ], source: 'Q1FY27 presentation; Q4FY26 investor meet' } },
    { pair: [
      { type: 'line', title: 'Our basis: NIM ~3.7%, spread ~2.65%', unit: '% of average loans (yield, NIM) or average borrowings (cost of funds)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'Spread', ref: 'fin.spread', fmt: 'pct' }, { name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 2, max: 11, source: 'Screener.in (standalone), annual reports; GAM estimates' },
      { type: 'column', title: 'NII growth: +13% in FY26, flat in FY27E', unit: 'Net interest income growth (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NII growth', ref: 'fin.niiGrowth', fmt: 'pct' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates' },
    ] },
    { p: `Two bases are in play. The company quotes yield, cost of funds and NIM on average interest-earning assets, with FX translation costs inside the cost of funds (that is why its cost of funds fell from 7.50% in FY26 to 7.07% in Q1FY27: FX costs were small in the quarter). Our model uses interest income ÷ average loans and interest expense ÷ average borrowings; the FX loss (₹1,588 cr in FY26) sits in operating costs, where Screener puts it. Either way the story is the same: about 65% of borrowings are fixed-rate bonds with a 5-6 year life, while many loans reset with market rates, so the 2025 rate cuts (repo 5.25%) cut yields faster than funding costs. We take yields to {{F.yieldOnAum.0|pct}} / {{F.yieldOnAum.1|pct}} and cost of funds to {{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}} (FY27E / FY28E), a spread of ~{{F.spread.0|pct}} on our basis: the Q1FY27 run-rate, and consistent with management's 2.40-2.50% on theirs once ~0.2% of FX costs are counted.` },
    { callout: '**The honest read:** a 10bp change in spread is worth ~₹600 cr of pre-tax profit (~2.6% of FY27E profit). The bigger risk is not the spread but competition for the best borrowers: state utilities with RDSS-improved finances, and commissioned renewable projects, can now borrow from banks for less, so PFC keeps the riskier, longer and newer loans.' },
  ],
};

module.exports = { franchise, spread };
