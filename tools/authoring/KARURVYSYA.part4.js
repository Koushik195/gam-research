// Karur Vysya Bank report, part 4: funding and deposits, capital, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./KARURVYSYA.ctx');
const { F, fin, fi, n0, n1, n2, pc, Q1, G, AK, SG, cti, ctiF, epsCagrFwd } = X;
const AKc = AK.filter(r => r.casa != null);
const ta = i => (fin.totalAssets[i] + fin.totalAssets[i - 1]) / 2;
const tree = l => { const i = fi(l), a = ta(i), p = v => n2(v / a * 100); return [fin.nii[i], fin.otherIncome[i], fin.opex[i], fin.nii[i] + fin.otherIncome[i] - fin.opex[i], fin.provisions[i], fin.pbt[i] - fin.pat[i], fin.pat[i]].map(p); };
const TL = ['FY22', 'FY24', 'FY26', 'FY27E', 'FY29E'], TR = TL.map(tree);
const ak = fy => AK.find(r => r.fy === fy) || {};
const DM = SG.deposits.mix;

const funding = {
  id: 'funding', nav: 'Funding & deposits', kicker: 'Funding', title: 'Deposits +15%, but CASA has slid from 35% to 27.6% as growth outran savings accounts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Deposits: ₹59,868 cr (FY19) to ₹1.23 lakh cr (Jun-26)', unit: 'Deposits at March (₹ \'000 crore); Q1FY27 at June', x: [...AK.filter(r => r.deposits).map(r => r.fy), 'Q1FY27'], series: [{ name: 'Deposits', values: [...AK.filter(r => r.deposits).map(r => Math.round(r.deposits / 100) / 10), Math.round(Q1.deposits / 100) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations (Q4FY19-Q1FY27)' },
      { type: 'line', title: 'CASA ratio: ~35% (FY22) to 27.6% (Jun-26)', unit: 'CASA ÷ deposits (%)', x: [...AKc.map(r => r.fy), 'Q1FY27'], series: [{ name: 'CASA ratio', values: [...AKc.map(r => r.casa), Q1.casaRatio], fmt: 'pct' }], labels: 'all', min: 20, max: 38, source: 'Q4FY23-Q4FY26 presentations; Q1FY27 presentation p13' },
    ] },
    { p: `Deposits grew ${Q1.depositGrowth}% YoY to ₹${n0(Q1.deposits)} cr at Jun-2026 (13% in FY26), against advances +${Q1.advancesGrowth}%. Current accounts are ${DM.Current}% of deposits, savings ${DM.Savings}% and term ${DM.Term}%; 80% of term deposits are below ₹5 cr, so the book is retail and granular. The CASA ratio (${Q1.casaRatio}%) has fallen from ~35% in FY22 as term deposits funded the faster loan growth. The company's cost of deposits was ${Q1.costOfDeposits}% in Q1 and is guided 5-10bp higher in Q2; liquidity (LCR ${n1(Q1.lcr)}%) is to be run down to 115-120%, which helps the margin a little.` },
    { callout: `**So what:** KVB funds itself without paying up like a newer bank, but it is not a low-cost franchise: a 27-28% CASA ratio is below the large private banks. Loan growth above deposit growth cannot continue for long at a ~85% loan-to-deposit ratio (${n0(Q1.netAdvances / Q1.deposits * 100)}% at Jun-2026). We hold cost of funds at {{F.costOfFunds.0|pct}}.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Tier-I 18%: enough to grow ~17% a year without new equity',
  blocks: [
    { p: `At Jun-2026 Tier-I capital was ${Q1.tier1}% and total capital adequacy (CRAR) ${Q1.crar}% of risk-weighted assets (₹${n0(Q1.rwa)} cr, ~56% of total assets), against an 11.5% minimum including buffers. CRAR fell to 16.7% in FY24 as loans grew 17% and has rebuilt to ~18.6% on ROE near 18-20%. KVB has not raised equity in our forecast window and pays out ~10-11% of profit; the 2025 bonus issue changed the share count, not the capital. Management says buffers already built (~1.7% of advances in total provisions) cover the ECL transition in Apr-2027.` },
    { exhibit: { type: 'table', title: 'Capital ratios (%)', head: ['', 'FY19', 'FY21', 'FY23', 'FY24', 'FY26', 'Q1FY27'], rows: [
      ['CRAR', ...['FY19', 'FY21', 'FY23', 'FY24', 'FY26'].map(y => n2(ak(y).crar)), n2(Q1.crar)], ['Tier-I', '–', '–', n2(ak('FY23').tier1), n2(ak('FY24').tier1), n2(ak('FY26').tier1), n2(Q1.tier1)],
      ['Equity ÷ total assets', ...['FY19', 'FY21', 'FY23', 'FY24', 'FY26'].map(y => n1(100 / fin.assetsToEquity[fi(y)])), n1(14932 / 144364 * 100)],
    ], source: 'Q4FY19-Q4FY26 presentations; Q1FY27 presentation p10-11; Screener.in balance sheet' } },
    { callout: '**So what:** capital is not a constraint. At ~17% loan growth and an 11% payout the Tier-I ratio should hold near 17-18% (we do not model risk-weighted assets); the ROE of 16-18% is earned with ~10x leverage, not borrowed from thin capital.' },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA tree: provisions fell from 0.9% of assets (FY22) to 0.6% (FY26); ROA ~2% in FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree (% of average total assets, our basis)', head: ['', ...TL], rows: [
      ['Net interest income', ...TR.map(r => r[0])], ['Other income', ...TR.map(r => r[1])], ['Operating expenses', ...TR.map(r => r[2])], ['Pre-provision profit', ...TR.map(r => r[3])],
      ['Provisions', ...TR.map(r => r[4])], ['Tax', ...TR.map(r => r[5])], { hl: true, cells: ['**ROA**', ...TR.map(r => `**${r[6]}**`)] }, ['ROE', ...TL.map(l => n1(fin.roe[fi(l)]))],
    ], source: 'Screener.in; GAM estimates (FY27-29E)' } },
    { p: `Profit rose from ₹673 cr (FY22) to ₹2,510 cr (FY26) mostly because provisions fell and the NIM widened. FY26 also had unusually high other income: recoveries from written-off loans and a ₹139 cr interest recovery. Management guides FY27 ROA at 1.7-1.8% and cost-to-income at 45-50%. Our forecasts give ROA of {{F.roa.0|pct}} / {{F.roa.1|pct}} / {{F.roa.2|pct}} and ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}: margins drift down, other income grows slower than loans and ECL lifts credit cost from FY28. Reported cost-to-income moves from ${n1(cti(fi('FY26')))}% (FY26) to ${n1(ctiF[0])}% / ${n1(ctiF[1])}% / ${n1(ctiF[2])}%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real edge in small secured loans in its home region; average in funding and fees',
  blocks: [
    { verdicts: [
      ['Underwriting gold, MSME and property loans', 'Strong', `GNPA ${Q1.gnpa}%, NNPA ${Q1.nnpa}%; gold LTV ${n1(Q1.goldLtv)}%; 66% of commercial loans below ₹5 cr`, 'The core of the franchise'],
      ['Deposit franchise', 'Moderate', `Granular retail deposits (80% of term deposits below ₹5 cr) but CASA ${Q1.casaRatio}%, falling`, 'Funds growth, not cheaply'],
      ['Cost', 'Moderate', `Reported cost-to-income ${n1(cti(fi('FY26')))}% in FY26 (helped by one-offs); 50 new branches planned in FY27`, 'Average for a mid-size bank'],
      ['Fees and cross-sell', 'Moderate', `Fees ₹${n0(ak('FY26').fees)} cr in FY26 (~1.1% of advances); Q1 fees +8% vs loans +17%`, 'Other income lags the balance sheet'],
      ['Geographic reach', 'Weak-Moderate', `${Q1.branches} branches; 492 of 888 in Tamil Nadu at Mar-2025`, 'Growth tied to its region'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Honest verdict:** KVB has a narrow moat in knowing small secured borrowers in its region, rebuilt since the FY19-FY21 bad-loan cycle (GNPA 7.8% in FY21). It has no funding or fee moat. A ROE of 16-18% clearly above a ~12.5% cost of equity earns a premium to book; the question for valuation is how much of today\'s 1.6x forward P/B is already that premium.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: record profit (+45%) on NII +32%; credit cost 0.33%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'QoQ'], rows: [
      ['Net interest income', '1,423', '1,080', '+32%', '1,359', '+5%'], ['Other income', '442', '447', '−1%', '616', '−28%'], ['  of which fees', '270', '251', '+8%', '280', '−4%'], ['  of which other (recoveries, treasury)', '172', '196', '−12%', '336', '−49%'],
      ['Operating expenses', '769', '721', '+7%', '728', '+6%'], ['Pre-provision profit', '1,096', '805', '+36%', '1,247', '−12%'], ['Provisions', '90', '118', '−24%', '258', '−65%'], ['Tax', '250', '166', '+51%', '264', '−5%'],
      { hl: true, cells: ['**Net profit**', '**756**', '**521**', '**+45%**', '**725**', '**+4%**'] }, ['Net advances', '1,04,099', '88,944', '+17%', '98,191', '+6%'], ['Deposits', '1,22,587', '1,06,650', '+15%', '1,15,666', '+6%'],
    ], source: 'Q1FY27 presentation p8-10 (20-Jul-2026)' } },
    { bullets: [`**Growth:** ${G.growth}`, `**Margins:** ${G.nim}`, `**ROA:** ${G.roa}`, `**Costs:** ${G.costToIncome}`, `**Asset quality:** ${G.assetQuality}`, `**Recoveries:** ${G.recoveries}`, `**ECL:** ${G.ecl}`] },
    { p: `Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for the rest of the year, ${pc(((F.pat[0] - Q1.pat) / 3 / Q1.pat - 1) * 100)} vs Q1: we assume the margin moves towards the guided 3.7-3.8% and credit cost normalises from Q1's 0.33%. FY27E EPS is ₹{{F.eps.0|n2}} ({{F.epsGrowth.0|pct}}); we forecast an EPS CAGR of ${n1(epsCagrFwd)}% over FY26-29E.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative provisioning, but other income leans on recoveries',
  blocks: [
    { bullets: [
      `**Recoveries in other income:** recoveries from written-off loans (₹${Q1.twoRecoveries} cr in Q1, ₹${Q1.twoRecoveriesQ4} cr in Q4FY26; ₹500-600 cr targeted for FY27) are booked in other income. Non-fee other income was ₹${n0(ak('FY26').otherNonFee)} cr in FY26; it shrinks as the written-off pool is collected.`,
      '**One-off interest:** ₹139 cr interest recovery on written-off loans in Q2FY26 and ₹24.6 cr in Q1FY27; the company reports NIM excluding them.',
      `**Treasury:** ₹${Q1.treasury} cr in Q1FY27; small relative to profit (HTM ${n0(Q1.htmShare)}% of investments).`,
      `**Provisions:** total provisions ~${Q1.totalProvToAdv}% of advances incl. a ₹163 cr prudential buffer (West Asia) and floating provisions; provision cover ${Q1.pcr}% excl. technical write-offs.`,
      '**Tax rate:** ~25% (Q1FY27 24.9%); we use 25%.',
    ] },
    { callout: '**Accounting flag: AMBER.** Provisioning is conservative and NPAs are at a cycle low, but one-off recoveries made up a large part of FY26 other income, and we have not read the FY26 annual report and auditor\'s report (gap). We do not treat the FY26 earnings base as repeatable in full.' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
