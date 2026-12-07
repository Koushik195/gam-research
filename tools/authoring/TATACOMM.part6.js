// Tata Communications report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./TATACOMM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, C, BL, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, tSep, fwdEvNow, fwdPe, shares, sectorMv, pc1, sep } = X;
const perCr = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const upDown = price < buyBelow ? 'already below the BUY line' : `a ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY`;
const QC = C.q1fy27, FY = C.fy26;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong network, an unproven digital turnaround, a fair price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a global B2B network (core connectivity ~₹${n0(FY.core)} cr of revenue at an estimated ~43% margin) plus a ₹${n0(FY.digital)} cr digital portfolio that still loses money, a 26% stake in India's STT data-centre business, net debt of ~2x EBITDA and almost no book equity. EPS of ₹${F.eps.map(n1).join(' / ')} in FY27-29E on our numbers: growth comes from digital losses shrinking, not from the network.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x FY28E EBITDA (EV incl. leases) and ${n1(fwdPe)}x FY28E EPS. The stock's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x; telecom peers trade ${pc1(sectorMv)} against their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA (₹${n0(ebSep)} cr) less ₹${n0(-tSep)} cr of net debt incl. leases: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}, a whisker below the BUY line. The street median (₹${n0(medTp)}) assumes higher EBITDA and 10-12x on data.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', upDown],
      ['Digital margin turns positive earlier than FY29E', 'Medium', `Each point of digital margin ≈ ₹${n0(sep(BL.rev.digital) / 100)} cr of Sep-28E EBITDA ≈ ₹${perCr(sep(BL.rev.digital) / 100)} a share`],
      ['STT GDC India IPO at a high valuation, with a partial sale by Tata Comm', 'Low-Medium', 'MOSL\'s ₹8,000 cr is ~₹281 a share; cash would cut net debt'],
      ['Credible Investor Day targets and capital discipline', 'Medium', 'Margin path to 22%+ with capex at 9-10% of sales'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Digital stays loss-making (cloud, media, CPaaS)', 'Medium', 'Our bear case gives {{scen.bear.tp|inr}}'],
      ['Rupee strengthens', 'Low-Medium', '~61-63% of data revenue is billed abroad; costs partly offset'],
      ['Faster price erosion in core connectivity', 'Medium', `Each 1% of Sep-28E EBITDA ≈ ₹${n0(ebSep / 100)} cr ≈ ₹${perCr(ebSep / 100)} a share`],
      ['Adverse ruling on DoT licence-fee demands', 'Low', `₹${n0(FY.agrContingent)} cr incl. interest ≈ ₹${n0(FY.agrContingent / shares)} a share`],
      ['New acquisitions that dilute returns again', 'Low-Medium', 'Three deals in three years took ROCE from 28% to 15%'],
      ['Hyperscalers build more of their own networks', 'Medium', 'Wholesale and cloud-connect demand shifts away'],
    ], source: 'GAM Research; AR FY26 note 46; Q1FY27 call' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is an execution call.** Our Sep-28E EBITDA (₹${n0(ebSep)} cr) assumes digital reaches break-even only in FY29E; the market pays ${n1(fwdEvNow)}x FY28E EBITDA, a little below the stock's own median. Each 0.5x on the multiple is ~₹${n0(ebSep * 0.5 / shares)} a share.`,
      '**What would change our mind:** two or three quarters of constant-currency data growth above 6% with a digital margin near zero, or an STT monetisation that cuts debt; on the downside, more one-off charges, another acquisition or a stronger rupee.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Core connectivity margin', v: '~43%', d: 'GAM estimate from data EBITDA less digital' },
      { k: 'Digital margin', v: `${QC.digitalNormMargin}%`, d: 'Q1FY27 normalised; −9.6% in FY25' },
      { k: 'Net debt ÷ EBITDA', v: `${QC.netDebtToEbitda}x`, d: 'Jun-26, excl. leases' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research; company data pack' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Subsea cable ring', 'Undersea fibre-optic cables that link continents; Tata Comm owns a round-the-world system.'],
      ['Core connectivity', 'Selling bandwidth and managed networks: international and domestic links, IP transit, MPLS/VPN, internet leased lines.'],
      ['Digital portfolio', 'Tata Comm\'s newer services: collaboration and CPaaS, cloud and security, next-gen connectivity, media, MoVE and IoT.'],
      ['CPaaS', 'Communications platform as a service: messaging and voice sent through software APIs (e.g. OTPs and alerts by SMS).'],
      ['SD-WAN / multi-cloud connect', 'Software that steers an enterprise\'s traffic over several networks and links it directly to cloud providers.'],
      ['DC-to-DC connectivity', 'High-capacity links between data centres, driven by cloud and AI workloads ("east-west" traffic).'],
      ['Net revenue / net-to-gross', 'Revenue after direct pass-through costs (e.g. SMS termination fees paid to operators) / net ÷ gross revenue.'],
      ['Constant currency', 'Growth with the exchange rate held at last year\'s level, so the rupee\'s fall is stripped out.'],
      ['Normalised EBITDA', 'EBITDA before one-off items the company identifies (₹51 cr in Q1FY27).'],
      ['Exceptional items', 'Large one-offs shown separately: property gains, restructuring, provisions.'],
      ['AGR', 'Adjusted gross revenue: the base for licence fees; DoT and operators dispute what it includes.'],
      ['Associate', 'A company in which the group holds 20-50% (here STT GDC India, 26%); its profit is taken in proportion.'],
      ['EV/EBITDA', 'Market value plus debt (here including lease liabilities), less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': 'Flat; voice decline offset by data.',
  'pat@FY21': 'First profit after three loss years (FY18-FY20).',
  'sales@FY24': '+18%: The Switch (from May-2023) and Kaleyra (from Oct-2023).',
  'ebitdaMargin@FY24': '24.2% → 20.2%: the acquired businesses earn thin margins.',
  'pat@FY24': '−46%: acquisition costs, higher interest and depreciation; ₹226 cr of exceptional charges.',
  'sales@FY25': '+10%: full year of Kaleyra.',
  'pat@FY25': '₹1,836 cr incl. a ₹733 cr gain on selling properties to the STT associate (₹1,332 cr before exceptional items).',
  'otherIncome@FY25': 'Screener total includes the exceptional property gain.',
  'pat@FY26': '−45%: last year\'s property gain; ₹1,055 cr before exceptional items.',
  'otherIncome@FY26': 'Includes ₹274 cr interest on tax refunds; exceptional items −₹130 cr.',
  'netWorth@FY21': 'Reserves negative (−₹170 cr) after FY18-FY20 losses.',
  'ebitda@Q1FY27': '₹51 cr one-off charge on a customer programme (normalised ₹1,281 cr).',
  'pat@Q1FY27': '₹106 cr exceptional items (data-centre fire, contract provision); 41% tax rate.',
  'otherIncome@Q4FY25': 'Includes the ₹857 cr exceptional gain (property sale to STT).',
  'capex@FY27E': 'GAM: cash capex ₹2,650 cr + ~₹650 cr new leases (right-of-use additions).',
  'ebitda@FY27E': 'GAM: includes the ₹51 cr Q1 one-off; digital margin −4.5%.',
};

module.exports = { risks, glossary, statementNotes };
