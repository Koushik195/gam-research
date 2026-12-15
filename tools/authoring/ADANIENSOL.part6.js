// Adani Energy Solutions report, part 6: risks, glossary and extra statement notes.
const X = require('./ADANIENSOL.ctx');
const { F, n0, n1, MULT, shares, segE, coreSep } = X;
const perK = 1000 * MULT.base / shares;

const risks = {
  id: 'risks', nav: 'Risks', kicker: 'Risks', title: 'What could go wrong (and right)',
  blocks: [
    { exhibit: { type: 'table', title: 'Risk register', head: ['Risk', 'What would happen', 'Likelihood', 'Effect on value'], wide: [1], rows: [
      ['Funding and leverage', `Net debt rises to ~5.5x EBITDA by FY29E on our numbers; more equity (dilution) or slower bidding`, 'High', `Each further ₹3,500 cr QIP at ₹1,315 adds ~2.2% to the share count; the cash offsets it in the SOTP`],
      ['ESP earnings reverse', `Q1FY27's ₹590 cr came on high exchange prices; spreads fall if prices normalise`, 'High', `At ${X.EMULT.base}x, each ₹500 cr of ESP EBITDA is ~₹${n0(500 * X.EMULT.base / shares)} a share; our FY28E already assumes ₹${n0(segE('esp')[1])} cr`],
      ['Construction delays (right of way)', 'HVDC links slip beyond FY29-FY30; capitalisation below the ₹21,000-22,000 cr guided for FY27', 'Medium', `Each ₹1,000 cr of Sep-28E core EBITDA is ~₹${n1(perK)} a share`],
      ['Bidding returns', 'Competition pushes TBCB tariffs down; new wins earn below the cost of capital', 'Medium', 'Lower value of future bids, which the multiple implicitly pays for'],
      ['Mumbai regulation', 'Regulator disallows costs or delays the HVDC tariff (~₹1,300 cr a year); parallel licences let rivals in', 'Low-Medium', 'Distribution is ~20% of the SOTP'],
      ['Smart-meter counterparties', 'State discoms pay late; installation slows on state politics', 'Medium', 'Receivables rise (debtor days 76 in FY26); delays defer revenue'],
      ['Group and legal headlines', 'New allegations or proceedings against group entities; funding costs widen', 'Medium', 'The 2023 episode took the stock down 74% in a month'],
      ['Interest rates', 'Higher borrowing costs on ~₹15,000 cr a year of new debt', 'Medium', `Finance cost ₹${F.interest.map(n0).join(' / ')} cr in FY27-29E; +50 bp on FY28E net debt (~₹${n0(Math.round((-F.treasury[1] - X.QIP) / 100) * 100)} cr) is ~₹${n0((-F.treasury[1] - X.QIP) * 0.005)} cr a year`],
      ['Upside: faster wins and a contracted ESP', 'Order book and ESP contracting grow faster (Jefferies\' case)', 'Medium', 'Bull case {{scen.bull.tp|inr}}'],
    ], source: 'GAM Research' } },
    { callout: `**What would change our mind:** BUY if the stock falls below ~₹${n0(X.buyBelow)} with the order book on track, or if FY27 capitalisation and ESP contracting both beat our numbers so that Sep-28E core EBITDA rises well above our ₹${n0(coreSep)} cr. SELL above ~₹${n0(X.sellAbove)}, or on evidence that leverage will run above ~6x without new equity.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['ckm', 'Circuit kilometre: the length of a transmission line multiplied by the number of circuits it carries'],
      ['TBCB', 'Tariff-based competitive bidding: lines awarded to the lowest annual tariff bid, fixed for 35 years and paid if the line is available'],
      ['RAB / regulated assets', 'Regulated asset base: assets on which the regulator allows a set return on equity (15.5% for Mumbai distribution)'],
      ['HVDC', 'High-voltage direct current: lines used to move large amounts of power over long distances with low losses'],
      ['SCA (service concession arrangement)', 'Ind AS 115 / Appendix D accounting: construction of a concession asset is booked as revenue with matching cost and a margin; the asset is a financial asset recovered through tariffs'],
      ['ESP', 'Energy Solutions Platform: AESL\'s power supply and trading business, buying long-term supply and selling to customers or on exchanges'],
      ['AEML / MUL', 'Adani Electricity Mumbai Ltd (Mumbai licence, 74.9% owned) and the Mundra Utilities licence'],
      ['RDSS', 'Revamped Distribution Sector Scheme: the central government programme funding smart meters for state discoms'],
      ['DBFOOT', 'Design-build-finance-own-operate-transfer: the smart-meter contract model; AESL is paid a monthly fee per meter for 10 years'],
      ['QIA / IHC', 'Qatar Investment Authority (25.1% of AEML) / International Holding Company of Abu Dhabi (FY23 investor in AESL)'],
      ['QIP', 'Qualified institutional placement: a share sale to institutions'],
      ['EV/EBITDA', 'Enterprise value (market value + debt + minorities − cash and investments) ÷ EBITDA'],
      ['Sep-28E', 'The 12 months to Sep-2028: half of FY28E plus half of FY29E, the year our 12-month target looks through'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': 'First full year after the group\'s transmission business was demerged into the company (listed 2015); FY15 is a pre-demerger base.',
  'ebitda@FY16': 'As revenue: first full year of the demerged transmission business.',
  'ebitdaMargin@FY16': 'Small early base; transmission-only business.',
  'pat@FY16': 'From a loss in the pre-demerger FY15 base.',
  'sales@FY17': 'Network growth (new and acquired transmission lines).',
  'ebitdaMargin@FY17': 'Early-year margin swing on a small base; not material to the forecast.',
  'sales@FY18': 'Network growth (new and acquired transmission lines).',
  'ebitda@FY18': 'Network growth; interest and depreciation broadly flat.',
  'pat@FY18': 'EBITDA +43% with interest (~₹890 cr) and depreciation flat.',
  'sales@FY19': 'Mumbai distribution (AEML) consolidated from Aug-2018; distribution revenue includes power-purchase costs passed through.',
  'ebitdaMargin@FY19': 'Mix: AEML\'s distribution revenue carries pass-through power costs, so the group margin falls.',
  'pat@FY19': 'AEML\'s acquisition debt and depreciation arrived with a part-year of its profit; derived interest rose to ~₹1,390 cr from ~₹890 cr.',
  'ebitda@FY20': 'AEML in for a full year.',
  'pat@FY21': 'Other income (Screener, incl. non-operating and exceptional items) rose to ₹1,115 cr from ₹261 cr, offsetting a COVID-year dip in Mumbai revenue.',
  'sales@FY24': 'New transmission lines and SCA construction revenue as capex rose.',
  'sales@FY25': 'SCA construction revenue (transmission ₹3,540 cr plus smart meters) rose with capex; operating revenue ₹17,057 cr.',
  'ebitdaMargin@FY25': 'Mix: more low-margin SCA construction revenue (smart meters and transmission).',
  'sales@Q2FY25': 'SCA construction revenue (transmission and smart meters) rose with capex.',
  'sales@Q3FY25': 'SCA construction revenue rose with capex.',
  'sales@Q4FY25': 'SCA construction revenue rose with capex.',
  'sales@Q1FY26': 'SCA construction revenue (₹1,017 cr transmission, ₹907 cr smart meters) and new lines.',
};
module.exports = { risks, glossary, statementNotes };
