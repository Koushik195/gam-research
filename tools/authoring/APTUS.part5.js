// Aptus report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view and critiques.
const X = require('./APTUS.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, CONS, SE, tpHi, tpLo, emkay, stx } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter group held ${OW.promoter}%, essentially founder M. Anandan (19.20% at Mar-2026) and his wife Padma Anandan (2.69%). Foreign investors held ${OW.fii}% and domestic institutions ${OW.dii}%; retail and other public holders ${OW.public}% through ${n1(OW.shareholders / 1e5)} lakh shareholders. Two years earlier the picture was very different: WestBridge Capital, a promoter-group investor, held 28.59% (Mar-2025) and the promoter group 62% (Dec-2023). WestBridge sold out between June and September 2025 (see History); the buyers included Goldman Sachs, Allianz Global, Kotak, ICICI Prudential, Aditya Birla Sun Life and Quant mutual funds, Tata AIG and ICICI Prudential Life (PTI, September block).` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Named shareholders above 5%, 31-Mar-2026', head: ['Holder', 'Mar-2026', 'Mar-2025'], rows: [
      ['M Anandan (founder, Executive Chairman)', '19.20%', '19.24%'],
      ['Padma Anandan (promoter group)', '2.69%', '3.20%'],
      ['Westbridge Cross Over Fund LLC (promoter group until its exit)', '0.00%', '28.59%'],
      ['Smallcap World Fund, Inc', 'below 5%', '5.49%'],
    ], source: 'Annual Report FY2025-26, notes 19(d)-(e) (standalone financial statements)' } },
    { callout: '**So what:** the register has turned over. A founder with ~22% and a broad base of long-only institutions (~60%) replaced a private-equity backer that had been selling for two years. No large seller is left; on the other hand, the founder is now the only anchor, and institutions that bought at ~₹330 in Sep-2025 were sitting on ~30% losses on 30-Sep-2026.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: founder-led, conservative, and now without a private-equity board member',
  blocks: [
    { p: 'Aptus is run by its founder M. Anandan (Executive Chairman), P. Balaji (Managing Director), C.T. Manoharan (Executive Director and Chief Business Officer) and Sanjay Mittal (CFO). WestBridge\'s two nominee directors (Sumir Chadha and K P Balaraj) left the board on 25-Sep-2025 after its exit; independent director V G Kannan completed his term in Mar-2026 and Mukul Mathur joined on 18-Mar-2026. The auditors (Sundaram & Srinivasan) gave an unmodified opinion for FY26. Management has met its growth, spread, cost and credit-cost guidance for FY26, but it is guarded on detail: on the Q1FY27 call it declined to give loan volumes or slippage numbers and referred the questions to investor relations.' },
    { verdicts: [
      ['Promoter', 'Strong', 'Founder-led since 2009; founder\'s 19.2% stake unchanged through the PE exit.', 'Skin in the game; continuity.'],
      ['Management execution', 'Strong', 'ROE up every year FY21-FY26 (14.5% → 20.1%); FY26 guidance met; Q1FY27 broadly in line.', 'Delivery is good; growth has slowed by choice.'],
      ['Related-party dealings', 'Strong', 'No parent or group lending; WestBridge was an investor, not a business partner. The NBFC is a wholly owned subsidiary.', 'Simple structure.'],
      ['Minority-shareholder alignment', 'Moderate', 'Founder family 21.9%; Padma Anandan\'s holding fell 0.51pp in FY26 (annual report; no disclosure of the route found). ~25% payout.', 'Aligned, but the founder family is now the only anchor holder.'],
      ['Board independence', 'Moderate', 'Two PE nominees gone; one independent director replaced in Mar-2026.', 'Board refresh under way; watch independence as the founder\'s influence grows.'],
      ['Disclosure', 'Moderate', 'Good history and stage-wise data; separate HFC/NBFC data only from Sep-2026; some questions on the Q1FY27 call not answered.', 'Adequate; could be fuller on the NBFC.'],
      ['Overall governance', 'Green', 'No red flags found in filings to 30-Sep-2026.', 'Matches the GREEN cover flag.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY2025-26 (directors\' report, corporate governance, note 19); Q1FY27 call; GAM Research' },
    { callout: '**Our view:** clean, founder-led and conservative. The changes to watch are a thinner board after the PE exit and the push into new NBFC products.' },
  ],
};

const E = SE.emkay;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS +16-18% a year, ROE ~20%; a little below the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Net total income ÷ avg AUM (%)', ref: 'fin.ntiPct', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Payout 25%.' } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct}}) needs ~₹${n0((F.pat[0] - 261) / 3)} cr a quarter for the rest of the year against ₹261 cr in Q1FY27, as AUM grows ~5% a quarter and the June collection slip unwinds. Our numbers sit 1-5% below Emkay's because we assume a faster fade in assignment gains and a slightly higher credit cost.` },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', `${E.eps.FY27E}`, 'Emkay (2-Aug-2026)'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', `${E.eps.FY28E}`, 'Emkay'],
      ['FY29E EPS (₹)', '{{F.eps.2|n2}}', `${E.eps.FY29E}`, 'Emkay'],
      ['FY28E BVPS (₹)', '{{F.bvps.1|n1}}', `${E.bvps.FY28E}`, 'Emkay'],
      ['FY27E PAT (₹ cr)', '{{F.pat.0|num}}', n0(E.pat.FY27E), 'Emkay'],
      ['FY28E ROE (%)', '{{F.roe.1|pct}}', `${SE.systematix.roe.FY28E}-${E.roe.FY28E}%`, 'Systematix 20.2%, Emkay 20.5%'],
      ['AUM growth FY27E', '{{F.aumGrowth.0|pct}}', `${E.aumGrowth.FY27E}%`, 'Emkay; Systematix ~22% CAGR FY26-29E'],
    ], source: 'Emkay (2-Aug-2026), Systematix via Business Upturn (31-Aug-2026). No consensus EPS was available to us (gap).' } },
    { callout: '**Where we differ:** only at the margin. We are 1-2% below the street on FY27 and 4-5% below on FY29 profit, because we fade the assignment margin as management said and hold credit cost at 0.55-0.6%. Book value is within ~2%, so the gap hardly moves a P/B-based target.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all Buy, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(CONS.medianTp)}`,
  blocks: [
    { p: `Every broker we found rates Aptus Buy. The five targets we could date to before 30-Sep-2026 run from ₹${tpLo} (IDBI Capital, May-2026) to ₹${tpHi} (Systematix, initiating on 31-Aug-2026); the median is ₹${CONS.medianTp}, ${pc((CONS.medianTp / price - 1) * 100)} above the 30-Sep price. Emkay (₹${emkay.tp}, 2.6x FY28E book) called Q1 a "temporary collection weakness; growth outlook intact". Systematix (₹${stx.tp}, residual income ≈ 2.7x FY28E book) said Aptus has the highest NIM among the affordable lenders it covers and that the sector trades 11-57% below long-term average valuations. Citi put the stock on a 30-day positive catalyst watch before Q1 (₹350). The stock nonetheless fell from ~₹261 at Emkay's note to ₹${n0(price)} by 30-Sep.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques, source: 'Broker notes (Emkay 2-Aug-2026; Systematix 31-Aug-2026); Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
