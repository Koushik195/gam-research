// CESC report, part 3: the renewables build (Purvah, the ReNew SPVs, the cell plant) and the moat.
const X = require('./CESC.ctx');
const { C, F, RS, RB, CB, n0, n1, shares, reSep, MULT } = X;
const B = C.business, PR = RB.projects, RN = RB.renew, R = RS.rows;
const orgCost = PR.reduce((s, p) => s + p.cost, 0), orgMwp = PR.reduce((s, p) => s + p.mwp, 0);
const mature = PR.reduce((s, p) => s + p.mw * 8.76 * p.cuf / 100 * p.tariff / 10, 0) * RB.margin / 100 + RN.eb;

const growth = {
  id: 'growth', nav: 'Renewables & growth', kicker: 'Growth', title: `Renewables: from 435 MWp to ~${n1(R[2].mwpEnd / 1000)} GWp by FY29E, ~₹${n0(Math.round((orgCost + RN.ev) / 1000) * 1000)} cr of capital, and EBITDA that arrives after the debt`,
  blocks: [
    { p: B.renewables },
    { exhibit: { type: 'table', title: 'The renewables we model (company disclosures; tariffs, CUFs, costs and dates are our estimates where not disclosed)', head: ['Project', 'MWp', 'Tariff (₹/kWh)', 'CUF', 'Cost (₹ cr)', 'Earning from', 'Share of year earning FY27E / 28E / 29E', 'Spend: by Mar-26 / FY27E / 28E / 29E'], wide: [0], rows: [
      ...PR.map(p => [p.name + (p.intra ? ' (sells to the group)' : ''), n0(p.mwp), p.tariff.toFixed(2), p.cuf + '%', n0(p.cost), p.cod, p.share.join(' / '), p.spend.map(x => Math.round(x * 100) + '%').join(' / ')]),
      [RN.name || 'ReNew SPVs', n0(RN.mwp), '2.18-4.86', '–', `${n0(RN.ev)} (EV)`, 'On completion (guided before 31-Oct-2026; we assume Nov-2026)', RN.share.map(s => s.toFixed(2)).join(' / '), 'Bought in FY27E'],
      { hl: true, cells: ['**Total**', `**${n0(orgMwp + RN.mwp)}**`, '', '', `**${n0(orgCost + RN.ev)}**`, '', '', ''] },
    ], source: 'Q1FY27 (13-Aug-2026) and Sep-2026 (18-Sep-2026) presentations: projects, contracted MW, MWp, tariffs and COD year; AR FY26; PL (14-Aug-2026: ReNew EBITDA ~₹520 cr). GAM estimates: CUF, cost by project (scaled to the guided ~₹18,300 cr for the first seven; ~₹2,000 cr for the 70 MW RTC LoA), the month inside the COD year and the spend profile' } },
    { pair: [
      { type: 'column', title: 'Renewables in service at year-end', unit: 'MWp', x: ['FY26', ...F.years], series: [{ name: 'GAM', values: [0, ...R.map(r => r.mwpEnd)], fmt: 'num' }], labels: 'all', source: 'GAM (reBuild). 435 MWp came on in Q1FY27. Management guided 2.2 GWp earning by end-FY27 (incl. ReNew) and 4.5 GWp by FY29 (Q1FY27 deck); the Sep-2026 deck moved the SECI 300 MW solar + storage to FY30, so we have ~3.8 GWp at Mar-29E.' },
      { type: 'stacked', title: 'Capex: renewables dominate FY27-28E', unit: 'Capex (₹ crore)', x: ['FY26', ...F.years], series: [{ name: 'Renewables (organic)', values: [2774, ...CB.reOrganic], fmt: 'num' }, { name: 'ReNew SPVs (EV)', values: [0, ...CB.renew], fmt: 'num' }, { name: 'Cell plant', values: [0, ...CB.cellPlant], fmt: 'num' }, { name: 'Distribution & other', values: [1142, ...CB.other], fmt: 'num' }], labels: 'none', source: 'AR FY26 (FY26: Purvah\'s investing cash flow ₹2,774 cr, note 41; the rest of the ₹3,916 cr consolidated capex in distribution and other); GAM estimates (capexBuild; organic renewables from the project spend profiles)' },
    ] },
    { p: `**Our forecast:** renewables revenue ₹${R.map(r => n0(r.rev)).join(' / ')} cr in FY27-29E (of which sold to CESC and Noida Power, and so eliminated in the consolidated accounts: ₹${R.map(r => n0(r.intra)).join(' / ')} cr), EBITDA ₹${R.map(r => n0(r.eb)).join(' / ')} cr at an ${RB.margin}% margin on the organic projects plus ReNew's ~₹${n0(RN.eb)} cr. When everything in our table runs a full year, EBITDA is ~₹${n0(mature)} cr on ~₹${n0(orgCost + RN.ev)} cr of capital: ~${n1(mature / (orgCost + RN.ev) * 100)}% a year before interest and tax. Management's annualised figures for the full 4.8 GWp (Sep-2026 deck) are ₹3,400+ cr of revenue and ₹3,000+ cr of EBITDA on ₹26,000+ cr of committed capex: ~11.5%, about the same yield.` },
    { callout: `**Why this matters:** an 11-12% EBITDA yield on cost, financed ~80% with 8-8.5% debt, earns a mid-teens return on equity only if the plants run at their design load factor and are built on budget. At ${MULT.ev.base}x a mature EBITDA the portfolio is worth about what it costs; at the street's 10-13x it is worth 10-45% more. The difference between ${MULT.ev.base}x and HDFC Securities' 13x is ~₹${n0((13 - MULT.ev.base) * reSep / shares)} a share on our Sep-28E renewables EBITDA (₹${n0(reSep)} cr). We use the multiple CESC itself has traded on.` },
    { p: `**The cell plant.** ${B.cellPlant} We model the ₹${n0(CB.cellPlant.reduce((s, x) => s + x, 0))} cr of spend but no earnings: management\'s "attractive payback of 5 years" (Sep-2026 deck) would mean ~₹600 cr a year of cash profit once running, but there is no disclosed offtake or price, and several large cell plants are being built in India at the same time. In our valuation the plant is held at cost (its debt is inside group net debt, its assets inside book).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat is the licence, not the plants: Kolkata cannot be competed away, but its returns are capped',
  blocks: [
    { verdicts: [
      ['Kolkata licence', 'Strong', 'Sole licensee in 567 sq km to Sep-2038; 127 years of operation; losses 2 points below norm', 'A monopoly with a regulated return: safe, not growing fast'],
      ['Other licences', 'Medium', 'Noida (to Jun-2029), Chandigarh (bought 2025): good operators, short or new licences', 'Renewal risk at Noida inside our horizon'],
      ['Franchises', 'Weak', 'Contracts with state utilities; Malegaon still at 36% losses', 'Earn little; can be lost or renegotiated'],
      ['Thermal plants', 'Medium', 'Haldia\'s PPA with CESC; Dhariwal sells on 2-5 year contracts', 'Dhariwal re-prices every few years'],
      ['Renewables', 'Weak-medium', 'Auction tariffs; captive demand from Kolkata and Noida for ~1.5 GWp', 'No cost advantage; the group buyer helps'],
      ['Group and balance sheet', 'Medium', 'RPSG group, AA/Stable, access to cheap funding', 'Leverage rising; CARE expects an equity raise at the renewables arm by FY28-end'],
    ], head: ['Area', 'Strength', 'Evidence', 'So what'], title: 'Where CESC\'s advantage lies', source: 'AR FY26; CARE (12-Aug-2026); GAM Research' },
  ],
};

module.exports = { growth, moat, mature, orgCost };
