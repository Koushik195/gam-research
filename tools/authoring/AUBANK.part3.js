// AU SFB report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./AUBANK.ctx');
const { F, fin, fi, n0, n1, n2, pc, Q1, AK, QK, ak, SG, SRC } = X;
const Qs = SG.quarterly, keys = ['retailSecured', 'commercial', 'inclusive', 'digitalUnsecured', 'others'];
const names = { retailSecured: 'Retail secured', commercial: 'Commercial banking', inclusive: 'Inclusive (MFI)', digitalUnsecured: 'Digital unsecured', others: 'Others' };
const AKn = AK.filter(r => r.gnpa != null);

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Loans', title: 'Secured loans are 89% of the book and growing fastest; unsecured is recovering from a low base',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Gross loan portfolio by business: +23% in a year', unit: '₹ \'000 crore', x: Qs.map(q => q.q), series: keys.map(k => ({ name: names[k], values: Qs.map(q => Math.round(q[k] / 100) / 10), fmt: 'n1' })), minLabel: 6, source: 'Q1FY27 presentation p30' },
      { type: 'hbar', title: 'Commercial banking and retail secured lead growth', unit: 'Growth YoY to Jun-2026 (%)', x: keys.map(k => names[k]), series: [{ name: 'YoY', values: keys.map(k => Math.round((Qs[2][k] / Qs[0][k] - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p30' },
    ] },
    { p: `Retail secured loans (wheels, mortgages, gold) were ₹${n0(Qs[2].retailSecured)} cr, ${n1(Qs[2].retailSecured / Qs[2].glp * 100)}% of the book, and grew 22.5%. Inside it, wheels (₹48,600 cr) grew ${Q1.wheelsGrowth}% on new-vehicle demand and new geographies, gold loans grew ${Q1.goldGrowth}% to ₹4,500 cr after a roll-out to 400 more branches, and mortgages lagged at +${Q1.mortgageGrowth}% (disbursements +28%). Commercial banking (₹${n0(Qs[2].commercial)} cr) grew 34%: lending to SMEs, emerging enterprises, real estate and renewable energy at ~10% yields, where AU is trying to fund itself with the clients' current accounts. Microfinance grew 15% with 99.5% collection efficiency; personal loans grew 24% and cards issued 1 lakh+ new cards in Q1.` },
    { callout: '**So what:** the mix is moving toward lower-yield, lower-loss loans (commercial banking at 10% yields, gold) and away from the 25%-yield microfinance book that hurt FY25. That protects credit cost but caps the loan yield: yield on gross advances fell from 14.1% to 13.7% in a year. AU is becoming more like a mid-size private bank and less like a high-yield SFB, which is the right direction for a universal-bank licence but not for margins.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM held up because deposit costs fell; the next leg depends on deposits, not loan pricing',
  blocks: [
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances vs cost of funds', unit: 'Interest earned ÷ avg advances; interest expended ÷ avg (deposits + borrowings); NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Yield on advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 4, max: 19, source: 'Screener.in, company; GAM estimates. FY25 distorted: Fincare in closing, not opening, advances' },
      { type: 'column', title: 'Company NIM: 5.9% in Q1FY27, +47bp YoY', unit: 'NIM on interest-earning assets incl. off-book (%), company basis', x: [...AK.filter(r => r.nimCo).map(r => r.fy), 'Q1FY27'], series: [{ name: 'NIM', values: [...AK.filter(r => r.nimCo).map(r => r.nimCo), Q1 && 5.9], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Q4FY22-Q4FY26 and Q1FY27 presentations' },
    ] },
    { p: `AU reports NIM on all interest-earning assets (incl. investments and off-book loans): 6.1% in FY23, 5.45% in FY24 (funding costs up 84bp), 5.94% in FY25 (the high-yield Fincare book), 5.65% in FY26 and 5.9% in Q1FY27. Cost of funds fell from 7.08% in Q1FY26 to 6.48% as the RBI cut rates and retail term deposits repriced, while loan yields fell less because 68% of the book is fixed-rate. That gap is now closing: the CFO said in April that cost of funds "may have bottomed" after the bank raised deposit rates, and Q1's NIM fell 7bp QoQ as seasonal Q4 benefits reversed. Management gives no NIM guidance.` },
    { p: `On our basis (all interest income ÷ average net advances, because the engine has one asset line), NII was ${n2(fin.nim[fi('FY26')])}% of average advances in FY26 and ${n2(2695 * 4 / ((134276 + 138572) / 2) * 100)}% annualised in Q1FY27. We forecast {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: yield on advances {{F.yieldOnAum.0|pct}} drifting to {{F.yieldOnAum.2|pct}} as the mix moves to secured and commercial loans, cost of funds flat at {{F.costOfFunds.0|pct}} (a 5bp gain in FY29E for the universal-bank transition). The bull case takes 20bp off funding costs; the bear case takes 20bp off yields.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'The microfinance shock has passed; specific provision cover is thin and ECL is coming',
  blocks: [
    { pair: [
      { type: 'line', title: 'GNPA back to ~2% after the FY25 spike', unit: 'Gross and net NPA (% of advances)', x: [...AKn.map(r => r.fy), 'Q1FY27'], series: [{ name: 'GNPA', values: [...AKn.map(r => r.gnpa), Q1 && 2.1], fmt: 'n2' }, { name: 'NNPA', values: [...AKn.map(r => r.nnpa ?? null), 0.76], fmt: 'n2' }], labels: 'all', min: 0, max: 5, source: 'Q4FY21-Q4FY26 and Q1FY27 presentations (FY21 GNPA 4.3%, Covid restructuring era)' },
      { type: 'column', title: 'Loan losses: 2.0% of advances in FY25, 1.1% annualised in Q1', unit: 'Provisions ÷ average net advances (%), our basis', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
    ] },
    { p: `Gross NPAs were ₹2,948 cr (${Q1.gnpa ?? 2.1}% of gross advances) and net NPAs ₹1,060 cr (0.76%) at Jun-2026. Slippages (new bad loans) fell 22% YoY to ₹${n0(Q1.slippages ?? 798)} cr, led by unsecured loans: digital-unsecured GNPA fell from 8.3% to 3.5% and microfinance from 4.2% to 3.6% in a year, while retail secured (2.4%) and commercial banking (0.9%) were stable. Provisions for the quarter (₹371 cr) included a one-time ₹23 cr from tightening provisioning in MFI, personal and business loans, EEFI and two-wheelers. Credit cost including the CGFMU guarantee fee was 0.8% of assets annualised (1.4% a year earlier; 1.0% in FY26).` },
    { p: 'Two weaknesses. First, specific provision cover is only 64% of gross NPAs (85% including technical write-offs; ~71% including contingency provisions and government guarantees), below larger private banks; Emkay calls it "sub-par". Second, RBI\'s expected-credit-loss norms apply from 1-Apr-2027. Other banks have indicated +12-20bp on steady-state credit cost (as an analyst put it on AU\'s Q1 call); AU said it could not quantify its impact. We build credit cost of {{F.creditCost.0|pct}} of advances in FY27E and {{F.creditCost.1|pct}} from FY28E (ECL), against 1.34% in FY26; the bear case adds 50bp, roughly a return to the FY25 cycle.' },
    { exhibit: { type: 'table', title: 'Asset-quality markers', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Gross NPA (%)', '2.47', '2.03', '2.10'], ['Net NPA (%)', '0.88', '0.74', '0.76'], ['Slippages (₹ cr)', '1,027', '659', '798'], ['Write-offs (₹ cr)', '435', '259', '240'],
      ['PCR excl. technical write-offs', '65%', '64%', '64%'], ['Credit cost incl. CGFMU (% of assets, annualised)', '1.4%', '0.6%', '0.8%'], ['Standard restructured (Covid) book (₹ cr)', 'n.d.', '231', '217'],
    ], source: 'Q1FY27 presentation p13, p16-17 (25-Jul-2026)' } },
  ],
};

module.exports = { franchise, spread, quality };
