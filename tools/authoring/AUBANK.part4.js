// AU SFB report, part 4: funding and deposits, capital, ROA tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./AUBANK.ctx');
const { F, A, fin, fi, n0, n1, n2, pc, Q1, G, AK, QK, ak, SG, cti, ctiF, epsCagrFwd } = X;
const AKc = AK.filter(r => r.casa != null);

const funding = {
  id: 'funding', nav: 'Funding & deposits', kicker: 'Funding', title: 'Deposits grow 24% a year, but CASA has slipped to 29% and a fifth comes from government and banks',
  blocks: [
    { pair: [
      { type: 'column', title: 'Deposits: ₹0.36 to ₹1.58 lakh crore in five years', unit: 'Deposits at March (₹ \'000 crore); Q1FY27 at June', x: [...AK.filter(r => r.deposits).map(r => r.fy), 'Q1FY27'], series: [{ name: 'Deposits', values: [...AK.filter(r => r.deposits).map(r => Math.round(r.deposits / 100) / 10), Math.round(Q1.deposits / 100) / 10], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations' },
      { type: 'line', title: 'CASA ratio: 38% in FY23, 29% now; cost of funds 6.5%', unit: 'CASA ÷ deposits and cost of funds (%), company basis', x: [...AKc.map(r => r.fy), 'Q1FY27'], series: [{ name: 'CASA ratio', values: [...AKc.map(r => r.casa), Q1.casa], fmt: 'pct' }, { name: 'Cost of funds', values: [...AKc.map(r => r.cofCo ?? null), 6.48], fmt: 'n2' }], labels: 'ends', min: 0, max: 42, source: 'Company presentations' },
    ] },
    { p: `Deposits grew ${Q1.depositGrowth}% YoY to ₹${n0(Q1.deposits)} cr in Q1FY27 (private banks ~14%), CASA grew ${Q1.casaGrowth}% and the CASA ratio was ${Q1.casa}%. "Stable" deposits (CASA, retail term deposits and non-callable bulk deposits) are ${Q1.stableDeposits}% of the total. The weaker parts: ${Q1.govtInterbankShare}% of deposits come from government bodies and other banks and ${Q1.figShare}% from financial institutions, money that moves with price; the CASA ratio has fallen from 38% in FY23. Loans to deposits (excl. refinance) were 80%, the liquidity coverage ratio 119%.` },
    { p: 'The MD\'s long-run aim is a cost of funds near the repo rate ("at this time the repo rate is 5.25% and my cost is around 6.75%... any mid-sized bank, they are around 6.25% and the old three-four banks are around 5.25%"), which he ties to becoming a universal bank. That is the core of the bull case: 50bp off funding costs on ~₹1.7 lakh cr of deposits and borrowings is ~₹850 cr a year before tax, ~20% of FY27E profit. We assume none of it in the base case and 20bp in the bull case.' },
    { callout: '**So what:** AU wins deposits mainly by paying for them and by opening ~100 branches a year. That works, but it means margin gains from loan mix get competed away, and in a tight-liquidity year (as FY27 is) growth costs more. The licence would help; it is not certain or dated.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital', kicker: 'Capital', title: 'Tier-I 17.1%: enough for ~3 years of 20%+ growth without new equity',
  blocks: [
    { p: `At Jun-2026 Tier-I capital was 17.1% and total capital adequacy (CRAR) 18.9% of risk-weighted assets, against a 15% CRAR minimum for SFBs; risk-weighted assets were ~${Q1.rwaToAssets}% of total assets. Tier-I has fallen from 21.8% (FY23) and 18.8% (FY24) as the book grew faster than profit; the bank raised ₹770 cr of Tier-II bonds in Mar-2025 rather than equity. Our forecasts take assets ÷ equity from {{fin.assetsToEquity.11|n1}}x (FY26) to {{F.assetsToEquity.2|n1}}x (FY29E); at an unchanged risk-weight density that implies Tier-I of roughly 15% by FY29E (our arithmetic; the engine does not model risk-weighted assets).` },
    { exhibit: { type: 'table', title: 'Capital ratios (%)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Tier-I', '19.7', '21.8', '18.8', '18.1', '16.9', '17.1'], ['CRAR', '21.0', '23.6', '20.1', '20.1', '18.7', '18.9'],
      ['Equity ÷ total assets', n1(100 / fin.assetsToEquity[fi('FY22')]), n1(100 / fin.assetsToEquity[fi('FY23')]), n1(100 / fin.assetsToEquity[fi('FY24')]), n1(100 / fin.assetsToEquity[fi('FY25')]), n1(100 / fin.assetsToEquity[fi('FY26')]), n1(20885 / 197125 * 100)],
    ], source: 'Company presentations; Screener.in balance sheet' } },
    { callout: '**So what:** no equity is needed in our base case, but the margin is not wide for a bank growing 21-23% a year at a ~16% ROE. A universal licence brings a higher-growth ambition, and possibly a capital raise to fund it; we flag dilution as a risk rather than model it.' },
  ],
};

const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA tree: 1.6% ROA × ~9x leverage = 14% ROE; the 1.8% target needs lower costs',
  blocks: [
    { exhibit: { type: 'table', title: 'Company ROA tree (% of average total assets)', head: ['', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Net interest income', '5.4', '5.2', '5.6', '5.6'], ['Other income', '1.8', '2.1', '1.6', '1.4'], ['Cost to assets', '4.2', '3.9', '4.3', '4.1'], ['Pre-provision profit', '3.0', '3.3', '2.9', '3.0'],
      ['Credit cost', '1.0', '1.4', '0.6', '0.8'], ['Tax', '0.5', '0.5', '0.5', '0.6'], { hl: true, cells: ['**ROA**', '**1.6**', '**1.5**', '**1.8**', '**1.7**'] }, ['ROE', '14.2', '13.3', '17.0', '15.6'],
    ], source: 'Q1FY27 presentation p15 (monthly average total assets)' } },
    { p: `The tree shows why AU's ROE is mid-teens, not 20%: its cost to assets (4.1-4.3%) is high for a bank, because it is building branches, technology and new products, and it pays more for deposits than established banks. Management wants ~1.8% ROA for FY27 from lower opex and credit cost, not margin; "we are just looking a 10 bps from here". Our forecasts give ROA of {{F.roa.0|pct}} / {{F.roa.1|pct}} / {{F.roa.2|pct}} on average assets (we do not reach 1.8% because we add ECL from FY28E) and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} as leverage rises. Reported cost-to-income falls from ${n1(cti(fi('FY26')))}% (FY26) to ${n1(ctiF[0])}% / ${n1(ctiF[1])}% / ${n1(ctiF[2])}%.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A real edge in secured lending to the self-employed; no edge in funding yet',
  blocks: [
    { verdicts: [
      ['Underwriting the self-employed (wheels, micro-business loans)', 'Strong', '25+ years; secured retail GNPA 2.4% at 14% yields through Covid and the MFI cycle; 9-year average ROA ~1.6% (Sep-2026 presentation)', 'The core of the franchise'],
      ['Deposit franchise', 'Weak-Moderate', 'CASA 29%; cost of funds ~50bp above mid-size banks (MD, Apr-2026: 6.75% vs ~6.25%); 21% government/inter-bank', 'The licence is meant to fix this'],
      ['Distribution', 'Moderate', '2,920 touchpoints, ~100 new liability branches a year, 90% of transactions digital (AU 0101)', 'Scale helps, but rivals have more'],
      ['Cost', 'Weak', 'Cost-to-income 57%, cost to assets 4.1%', 'Below average; improving slowly'],
      ['Brand and regulatory position', 'Moderate', 'Largest SFB, first with in-principle universal approval', 'Optionality, not yet value'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Honest verdict:** AU has a narrow moat in one place, underwriting small secured loans in semi-urban India, and that is why it has never had a loss year. It does not have a funding moat; it buys growth on the liability side, and its returns (ROE 13-16% since FY23) are at or slightly above a ~13% cost of equity. A premium to book is earned; a large premium depends on the universal-bank transition delivering cheaper deposits.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +37% on lower losses and wider margins; treasury income vanished',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'QoQ'], rows: [
      ['Net interest income', '2,695', '2,045', '+32%', '2,582', '+4%'], ['Core other income (fees)', '680', '511', '+33%', '748', '−9%'], ['Treasury income', '9', '300', 'n.m.', '−17', 'n.m.'],
      ['Operating expenses', '1,949', '1,543', '+26%', '1,962', '−1%'], ['Pre-provision profit', '1,435', '1,312', '+9%', '1,352', '+6%'], ['Provisions', '371', '533', '−30%', '269', '+38%'],
      { hl: true, cells: ['**Net profit**', '**796**', '**581**', '**+37%**', '**832**', '**−4%**'] }, ['Net advances', '1,38,572', '1,09,834', '+26%', '1,34,276', '+3%'], ['Deposits', '1,57,727', '1,27,696', '+24%', '1,52,661', '+3%'],
    ], source: 'Q1FY27 presentation p11-14 (25-Jul-2026)' } },
    { bullets: [
      `**Growth:** ${G.growth}`,
      `**ROA:** ${G.roa}`,
      `**Margins:** ${G.nim}`,
      `**Credit cost:** ${G.creditCost}`,
      `**Costs:** ${G.opex}`,
      `**ECL:** ${G.ecl}`,
    ] },
    { p: `Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - 796) / 3)} cr a quarter for the rest of the year, ${pc(((F.pat[0] - 796) / 3 / 796 - 1) * 100)} above Q1, which is plausible because Q1 is seasonally AU's weakest quarter for provisions and fees (Q4FY26 profit was ₹832 cr). FY27E EPS is ₹{{F.eps.0|n2}} ({{F.epsGrowth.0|pct}}), and we forecast an EPS CAGR of ${n1(epsCagrFwd)}% over FY26-29E.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean but flattered at times by treasury and one-offs',
  blocks: [
    { bullets: [
      '**Treasury income swings:** ₹389 cr in FY26 (13% of other income) incl. ₹300 cr in Q1FY26 from RBI liquidity operations, then ₹9 cr in Q1FY27. We normalise it at ₹150 cr a year; core PPoP grew 41% in Q1 while reported PPoP grew 9%.',
      '**Restatements:** bad-debt recoveries were moved from other income to provisions from FY24 (FY24 other income restated from ₹1,746 cr to ₹1,697 cr); FY21 provisions restated from ₹560 cr to ₹669 cr. We use the restated figures.',
      '**One-offs:** Aavas stake-sale gains in FY20-21 (₹651 cr in FY21), Fincare merger costs (₹57 cr post-tax, FY24), labour-code provision (₹20 cr pre-tax, FY26), provisioning-policy tightening (₹23 cr, Q1FY27).',
      '**Provision cover:** specific PCR 64%, below larger banks; contingency and floating provisions are small (₹78 cr). Under ECL from Apr-2027 the transition charge (likely through reserves) is not disclosed.',
      '**Off-book loans:** ₹3,789 cr of assigned loans (Q1FY27) are in GLP but not in advances; down from ₹6,010 cr, so net advances (+26%) grew faster than GLP (+23%).',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing we read suggests aggressive accounting, and AU has been tightening provisioning. The amber is for thin specific provision cover going into ECL, the swing in treasury income, and our not having read the FY26 auditor\'s report (gap).' },
  ],
};

module.exports = { funding, capital, roaTree, moat, guidance, earningsQuality };
