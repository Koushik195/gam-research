// City Union Bank report, part 4: funding and deposits, capital, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./CUB.ctx');
const { F, A, fin, fi, n0, n1, n2, pc, Q1, G, AK, cti, ctiF, epsCagrFwd } = X;
const AKc = AK.filter(r => r.casa != null);
const ta = i => (fin.totalAssets[i] + fin.totalAssets[i - 1]) / 2;
const tree = l => { const i = fi(l), a = ta(i), p = v => n2(v / a * 100); return [fin.nii[i], fin.otherIncome[i], fin.opex[i], fin.nii[i] + fin.otherIncome[i] - fin.opex[i], fin.provisions[i], fin.pbt[i] - fin.pat[i], fin.pat[i]].map(p); };
const TL = ['FY22', 'FY24', 'FY26', 'FY27E', 'FY29E'], TR = TL.map(tree);

const funding = {
  id: 'funding', nav: 'Funding & deposits', kicker: 'Funding', title: 'Deposits are retail and granular, but CASA has slipped from 33% to 27%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Deposits: ₹47,690 cr (FY22) to ₹79,342 cr (Jun-26)', unit: 'Deposits at March (₹ \'000 crore); Q1FY27 at June', x: [...AK.filter(r => r.deposits).map(r => r.fy), 'Q1FY27'], series: [{ name: 'Deposits', values: [...AK.filter(r => r.deposits).map(r => Math.round(r.deposits / 100) / 10), Math.round(Q1.deposits / 100) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations, Screener.in' },
      { type: 'line', title: 'CASA ratio: 32.6% (FY22) to 26.6% (Jun-26)', unit: 'CASA ÷ deposits (%)', x: [...AKc.map(r => r.fy), 'Q1FY27'], series: [{ name: 'CASA ratio', values: [...AKc.map(r => r.casa), Q1.casaRatio], fmt: 'pct' }], labels: 'all', min: 20, max: 36, source: 'Q4FY22 and Q1FY27 presentations; PL (29-Jul-2026)' },
    ] },
    { p: `Deposits grew ${Q1.depositGrowth}% YoY to ₹${n0(Q1.deposits)} cr in Q1FY27 (23% in FY26); CASA grew ${Q1.casaGrowth}% to ₹${n0(Q1.casa)} cr, and average CASA ${Q1.avgCasaGrowth}%. The book is granular: term deposits below ₹3 cr are 49% of deposits, savings 18%, current 8%; bulk deposits above ₹50 cr only 9%. The bank retired certificates of deposit in Q4FY26 for retail term deposits and keeps its loan-to-deposit ratio at 85-87%. Borrowings (mainly refinance) rose to ₹5,170-5,330 cr in FY26-Q1FY27 from ₹2,169 cr, adding cost.` },
    { callout: '**So what:** CUB does not buy deposits with price the way a newer bank must, but it is not a low-cost franchise either: a CASA ratio of ~27% is below most private banks, and as growth doubled, the cheaper current and savings deposits lagged. Deposit costs are guided to rise ~5bp; we hold our cost of funds at {{F.costOfFunds.0|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Tier-I 21%: more capital than it needs, which is good for safety and bad for ROE',
  blocks: [
    { p: `At Jun-2026 Tier-I capital was ${Q1.tier1}% and total capital adequacy (CRAR) ${Q1.crar}% of risk-weighted assets (₹${n0(Q1.rwa)} cr, ~52% of total assets) against an 11.5% minimum including buffers. CRAR rose from 15.6% (FY19) to 23.8% (FY24-25) because the bank grew slowly and paid out little; it fell to 21.9% in FY26 as loans grew 26%. The ₹500 cr QIP approved at the AGM is an enabling resolution; it was not used by 30-Sep-2026 and we do not model it. ECL would take ~65bp of capital ratio by the bank's estimate.` },
    { exhibit: { type: 'table', title: 'Capital ratios (%)', head: ['', 'FY19', 'FY21', 'FY23', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['CRAR', '15.55', '19.52', '22.34', '23.75', '21.92', String(Q1.crar)], ['Tier-I', '–', '18.45', '–', '–', '20.82', String(Q1.tier1)],
      ['Equity ÷ total assets', n1(100 / fin.assetsToEquity[fi('FY19')]), n1(100 / fin.assetsToEquity[fi('FY21')]), n1(100 / fin.assetsToEquity[fi('FY23')]), n1(100 / fin.assetsToEquity[fi('FY25')]), n1(100 / fin.assetsToEquity[fi('FY26')]), n1(11017 / 98389 * 100)],
    ], source: 'Q4FY26 presentation p8; Q4FY22 presentation p16; Q1FY27 presentation p13-14; Screener.in balance sheet' } },
    { callout: '**So what:** CUB could grow ~20% a year for several years without new equity. The flip side is that ~21% Tier-I against an 11.5% requirement dilutes ROE: an ROA of ~1.5% only becomes a 13-14% ROE. A higher payout or faster growth is the only route to a higher ROE.' },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA tree: ~1.5% ROA × ~9x leverage = 13-14% ROE',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA tree (% of average total assets, our basis)', head: ['', ...TL], rows: [
      ['Net interest income', ...TR.map(r => r[0])], ['Other income', ...TR.map(r => r[1])], ['Operating expenses', ...TR.map(r => r[2])], ['Pre-provision profit', ...TR.map(r => r[3])],
      ['Provisions', ...TR.map(r => r[4])], ['Tax', ...TR.map(r => r[5])], { hl: true, cells: ['**ROA**', ...TR.map(r => `**${r[6]}**`)] }, ['ROE', ...TL.map(l => n1(fin.roe[fi(l)]))],
    ], source: 'Screener.in; GAM estimates (FY27-29E)' } },
    { p: `The tree shows where FY22-FY26 profit growth came from: provisions fell from ~1.0% of assets to ~0.4%, while NII slipped from ~3.3% to ~3.2% of assets, other income from 1.3% to 1.2% and costs rose from ~1.9% to ~2.1%. Management guides FY27 ROA at 1.55-1.65% (exit 1.60-1.65%) and cost-to-income at 47-48%. Our forecasts give ROA of {{F.roa.0|pct}} / {{F.roa.1|pct}} / {{F.roa.2|pct}}, a little below guidance, because we keep liquidity at ~42% of advances and other income growing slower than loans; ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Reported cost-to-income moves from ${n1(cti(fi('FY26')))}% (FY26) to ${n1(ctiF[0])}% / ${n1(ctiF[1])}% / ${n1(ctiF[2])}%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real edge in underwriting small secured loans in Tamil Nadu; no edge in funding or fees',
  blocks: [
    { verdicts: [
      ['Underwriting MSMEs and gold in its home market', 'Strong', 'Profit in every year since 1904; GNPA back to 1.73%; 62% average gold LTV; top-20 groups 6.7% of loans', 'The core of the franchise'],
      ['Deposit franchise', 'Moderate', `Granular retail deposits (49% term deposits below ₹3 cr) but CASA ${Q1.casaRatio}%, below most private banks`, 'Funds growth, not cheaply'],
      ['Cost', 'Moderate', 'Cost-to-income 45-48%; ~75 branches a year', 'Average for a mid-size bank'],
      ['Fees and cross-sell', 'Weak', 'Fees ~1% of advances; Q1 fees +14% vs loans +26%', 'Other income lags the balance sheet'],
      ['Geographic reach', 'Weak-Moderate', 'Concentrated in Tamil Nadu; expanding branch by branch', 'Growth limited to its region'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Honest verdict:** CUB has a narrow moat in one thing, knowing its small borrowers well enough to lend secured and recover, and that is why it has never lost money. It has no funding or fee moat, and its returns (ROE 12-14% since FY22) are only at about a ~12.5% cost of equity. A premium to book is earned; a large premium is not.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: record profit (+25%) on NII +31%; fees lagged and growth slowed sequentially',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'QoQ'], rows: [
      ['Net interest income', '820', '625', '+31%', '786', '+4%'], ['Other income', '244', '244', '0%', '290', '−16%'], ['  of which fees (CEB)', '140', '123', '+14%', '174', '−19%'], ['  of which treasury', '53', 'n.d.', '', '29', ''],
      ['Operating expenses', '483', '418', '+16%', '497', '−3%'], ['Pre-provision profit', '581', '451', '+29%', '580', '0%'], ['Provisions', '78', '70', '+11%', '120', '−35%'], ['Tax', '120', '75', '+60%', '100', '+20%'],
      { hl: true, cells: ['**Net profit**', '**383**', '**306**', '**+25%**', '**360**', '**+6%**'] }, ['Net advances', '66,881', '53,038', '+26%', '65,875', '+2%'], ['Deposits', '79,342', '65,734', '+21%', '78,308', '+1%'],
    ], source: 'Q1FY27 presentation p10-13 (28-Jul-2026); PL quarterly table (29-Jul-2026)' } },
    { bullets: [`**Growth:** ${G.growth}`, `**Margins:** ${G.nim}`, `**ROA:** ${G.roa}`, `**Costs:** ${G.costToIncome}`, `**Credit cost:** ${G.creditCost}`, `**ECL:** ${G.ecl}`, `**Fees:** ${G.fees}`] },
    { p: `Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter for the rest of the year, ${pc(((F.pat[0] - Q1.pat) / 3 / Q1.pat - 1) * 100)} vs Q1, which allows for July salary hikes and fees catching up as guided. FY27E EPS is ₹{{F.eps.0|n2}} ({{F.epsGrowth.0|pct}}); we forecast an EPS CAGR of ${n1(epsCagrFwd)}% over FY26-29E.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative today, with a history of NPA divergence and recovery-dependent other income',
  blocks: [
    { bullets: [
      '**Recoveries in other income:** recoveries from technically written-off loans (₹229 cr in FY26 per the NPA table) flow through other income; they flatter the company\'s "credit cost" (0.04% in FY26) and will fade as the written-off pool shrinks.',
      '**Treasury swings:** ₹86 cr (FY25), ₹136 cr (FY26), ₹53 cr in Q1FY27 alone; we normalise at ₹125-140 cr a year. ₹12 cr of Q1 income came from mutual funds, booked in other income.',
      '**NPA divergence (history):** the RBI\'s Feb-2024 penalty order cites "significant divergence between the Non-performing Assets" reported and assessed. We have not read the annual-report divergence disclosures (gap).',
      '**Tax rate:** 17-21% in FY24-FY26, 23.9% in Q1FY27; we use 23%.',
      '**Provision cover:** 65% excl. technical write-offs, rising; ECL from Apr-2027 needs ~0.45% of loans (not in our P&L).',
    ] },
    { callout: '**Accounting flag: AMBER.** Today\'s accounts look conservative and NPAs are falling, but recoveries and treasury make up a meaningful part of other income, the RBI found NPA divergence as recently as its 2024 order, and we have not read the FY26 auditor\'s report (gap).' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
