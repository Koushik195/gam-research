// IDBI Bank report, part 6b: risks and honest summary, glossary, statement notes.
const X = require('./IDBI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, AS, n0, n1, x2, price, pbMult, bvSep28, fwdPbNow, PB21, rating, buyBelow, sellAbove, mv, Q1, tpAt, sens, deal, C } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a clean, over-capitalised bank priced on the sale, not on its core returns',
  blocks: [
    { callout: `**What you are buying:** a ₹2.6 lakh crore loan book with net NPAs of ${X.QK.at(-1).nnpa}%, a 43.6% CASA ratio and a 26.9% capital ratio, 94.7% owned by LIC and the government, which are trying to sell 60.72% to a strategic buyer. Reported profits since FY24 were lifted by write-backs, recoveries from written-off loans, tax-refund interest and bond gains; on our numbers profit falls ~30% in FY27E and ROE settles near 9%.` },
    { callout: `**What you are paying:** ${x2(fwdPbNow)}x our FY28E book, against a median of ${x2(PB21.med)}x since Apr-2021. Our rule-based ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), hence ${rating}. Returns-based values are far lower (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}); the reported bid of ₹${deal.bid} is ${Math.abs(Math.round(deal.vsPrice * 10) / 10)}% ${deal.vsPrice < 0 ? 'below' : 'above'} the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Government names a preferred bidder and the Cabinet approves at or above the reported price', 'Medium', 'DIPAM announcements; RBI and CCI approvals; open-offer price'],
      ['Core ROA holds above 1.2% without write-backs', 'Low-Medium', 'Provisions, recoveries from written-off loans and treasury in Q2-Q3FY27'],
      ['A new owner lends out the surplus capital or returns it', 'Medium (after a sale)', 'Advances growth, dividend policy'],
      [`A fall in the share price toward ~₹${n0(buyBelow)}`, '–', 'The rule turns BUY below that level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The sale stalls again (bids below the reserve price, as in Feb-2026)', 'Medium', `The deal anchor goes; 5.28% float and no broker coverage. Without the re-rating the own median alone is ${x2(sens.noFactor)}x (~₹${n0(tpAt(sens.noFactor))}); the pre-2021 history traded lower`],
      ['Write-backs and recoveries fade faster', 'Medium', `Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit; bear case FY28E EPS ₹{{scen.bear.eps.1|n2}}`],
      ['Yields keep falling as interest on NPAs and tax refunds fades', 'Medium', 'NII ÷ advances falls further; our FY27E profit already −30%'],
      ['Minority holders get worse terms than the sellers (open-offer price, delisting talk)', 'Low-Medium', 'Governance flag; MPS exemption status not disclosed'],
      ['PSU-bank re-rating reverses', 'Medium', `Large-four move: ${x2(sens.large)}x Sep-28E book, ~₹${n0(tpAt(sens.large))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On today's numbers we would turn buyers below ~₹${n0(buyBelow)} and sellers above ~₹${n0(sellAbove)}.** The rating hangs on the multiple: at ${x2(sens.post23)}x (since Oct-2023) the target is ~₹${n0(tpAt(sens.post23))}; at the bid's ${x2(deal.pbSep28)}x it is ₹${deal.bid}.`,
      `**Biggest swing factors:** the sale (approval and price), the multiple (0.1x ≈ ₹${n1(0.1 * bvSep28)} a share) and how fast one-off income fades (10bp of credit cost ≈ ${n1(cc10)}% of FY28E profit).`,
      '**Portfolio fit:** an event-driven position on the strategic sale rather than a compounding bank; holders should size for a bear case near {{scen.bear.tp|inr}} if the sale stalls.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Stake on sale', v: '60.72%', d: `reported bid ₹${deal.bid} (not confirmed)` },
      { k: 'CRAR, Jun-2026', v: '26.9%', d: 'management floor 18%' },
      { k: 'ROE, FY28E', v: '{{F.roe.1|pct}}', d: `cost of equity ${n1(V.ke)}%; Q1FY27 reported ${Q1.roe}%` },
      { k: 'Price ÷ FY28E book', v: `${x2(fwdPbNow)}x`, d: `median since Apr-2021: ${x2(PB21.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research; Q1FY27 presentation' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Advances', 'Loans, net of provisions. We use them as the "AUM" line of our lender model.'],
      ['NII, NIM, core NIM', 'Net interest income = interest earned − interest expended. NIM = NII ÷ average interest-earning assets; our ratio divides by average advances, so it reads higher. Core NIM excludes interest on income-tax refunds and on NPA/written-off accounts.'],
      ['CASA', 'Current and savings account deposits: the cheapest, most stable funding. CASA ratio = CASA ÷ total deposits.'],
      ['Gross / net NPA, PCR', 'Non-performing assets (90+ days overdue) before / after provisions, as % of advances; provision coverage = provisions ÷ gross NPAs.'],
      ['TWO', 'Technically written-off accounts: fully provided loans removed from the books; recoveries from them are booked as income.'],
      ['SMA', 'Special-mention accounts: loans 1-90 days overdue (SMA-0/1/2), an early warning of NPAs.'],
      ['Credit cost, write-back', 'Provisions ÷ average advances; a write-back is a release of earlier provisions, which makes provisions negative.'],
      ['CRAR, Tier 1, RWA', 'Capital ÷ risk-weighted assets; Tier 1 is the core part. Not modelled by our engine; cited from the company.'],
      ['ROA, ROE', 'Profit ÷ average assets; profit ÷ average equity.'],
      ['Justified P/B, residual income', '(ROE − g) ÷ (cost of equity − g); book plus the present value of profit above the cost of equity.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the book value (or EPS) the market will look at in September 2027.'],
      ['Strategic sale', 'The government and LIC selling 60.72% of IDBI with management control to one buyer, run by DIPAM since Oct-2022.'],
      ['Open offer', 'An offer to buy shares from all holders that SEBI requires when an acquirer crosses 25%; normally at least 26% of the shares, at a price set by SEBI rules.'],
      ['MPS', 'Minimum public shareholding: listed companies must have at least 25% held by the public; the government can exempt PSU-owned entities (SCRR amendment, Jan-2023).'],
      ['DIPAM, CCEA', 'Department of Investment and Public Asset Management; Cabinet Committee on Economic Affairs, which approves disinvestments.'],
      ['PCA', 'The RBI\'s Prompt Corrective Action framework for weak banks; IDBI was under it from May-2017.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY17': 'Loss: corporate NPAs (GNPA 21% at Mar-2017); PCA from May-2017.', 'pat@FY18': 'Loss.', 'pat@FY19': 'Loss; LIC takes control (Jan-2019).', 'pat@FY20': 'Loss (fifth year).', 'pat@FY16': 'Loss: first of five loss years.',
  'pat@FY21': 'First profit after five loss years.', 'pat@FY24': 'Write-backs and recoveries lift profit.', 'pat@FY26': 'Includes provision write-backs (net provisions negative) and tax-refund interest.',
  'provisions@FY26': 'Net write-back (company: −₹1,088 cr standalone).', 'provisions@FY25': 'Company: ₹510 cr standalone.',
  'aum@FY27E': `GAM: +15% (Q1FY27 net advances +${X.Q1.advGrowth}% YoY).`, 'pat@FY27E': 'GAM: ~30% below FY26 as write-backs and one-offs fade.', 'provisions@FY27E': 'GAM: credit cost 0.1% (Q1FY27 write-back of ₹637 cr).',
};

module.exports = { risks, glossary, statementNotes };
