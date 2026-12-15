// Torrent Power report, part 3: the growth pipeline (renewables, pumped storage, Anuppur, transmission, hydrogen) and moat.
const X = require('./TORNTPOWER.ctx');
const { C, D, F, AS, CB, RB, reb, CW, n0, n1 } = X;
const B = C.business;
const sum = a => a.reduce((s, x) => s + x, 0);
const exN = sum(CB.re) + sum(CB.distribution) + sum(CB.thermalTransmission) + sum(CB.psp) + sum(CB.anuppur);

const growth = {
  id: 'growth', nav: 'Growth pipeline', kicker: 'Growth', title: 'The pipeline: 4.6 GWp of renewables, 3 GW of storage, 1.6 GW of coal; ~₹80,000 cr by FY32, most of it earning after FY29',
  blocks: [
    { p: `${B.re} Delivery so far: operating renewables went from ~1,086 MWp (FY23) to 1,236 (FY24), 1,746 (FY25), 2,002 (FY26) and 2,072 MWp at Jun-26: ~300 MWp a year, against guidance of ~1,200 MW in FY27 and 1.4-1.6 GW in FY28. Q1FY27 added 70 MW. We assume ${RB.adds.map(n0).join(' / ')} MWp in FY27-29E (guidance ${RB.guidedAdds.map(n0).join(' / ')}), i.e. ${n0(reb[2].mwp)} MWp in service at Mar-29 against ~6.6 GWp if everything lands on time.` },
    { exhibit: { type: 'table', title: 'Renewables under implementation (30-Jun-2026)', head: ['Buyer', 'Contracted MW / installed MWp', 'Tariff (₹/kWh)', 'Notes'], wide: [3], rows: [
      ['MSEDCL', '306 / 367', '3.10', ''], ['SECI XII', '300 / 300', '2.94', 'FY27-28'], ['SECI XVI', '100 / 122', '3.60', ''], ['SECI XVIII', '300 / 300', '3.97', 'FY28'],
      ['Torrent\'s own discom (TPL-D)', '450 / 830', '3.65', 'FY27-29; ~₹5,500 cr'], ['TPL-D, firm and dispatchable (FDRE)', '250 / 500', '4.87', ''], ['REMCL (railways)', '100 / 401', '4.25', ''],
      ['Commercial & industrial', '~776 / ~1,161', 'bilateral', ''], ['Merchant', '603', 'market', 'Uncontracted'],
      { hl: true, cells: ['**Total**', '**~2.6 GW / ~4.6 GWp**', '', '**₹29,638 cr; ₹8,800 cr spent by Jun-26**'] },
    ], source: 'Q1FY27 presentation (RE pipeline slide)' } },
    { p: `**Pumped storage.** ${B.psp} At ₹1,680 cr a year on ₹14,000 cr for the whole 3 GW project, the contracted 2 GW yields ~12% of project cost as revenue; the remaining 1 GW needs a buyer. **Anuppur.** ${B.anuppur} At 85% load factor, 1,600 MW sells ~11,000 MU a year, ~₹6,500 cr of revenue at ₹5.829/kWh (fuel is passed through; the fixed charge earns the return). **Transmission.** ${B.transmission} **Green hydrogen.** ${B.gh2}` },
    { exhibit: { type: 'table', title: 'Our capex build (₹ crore)', head: ['', ...F.years, 'FY27-29E'], rows: [
      ['Renewables', ...CB.re.map(n0), n0(sum(CB.re))], ['Distribution', ...CB.distribution.map(n0), n0(sum(CB.distribution))], ['Thermal maintenance and transmission', ...CB.thermalTransmission.map(n0), n0(sum(CB.thermalTransmission))],
      ['Raigad pumped storage', ...CB.psp.map(n0), n0(sum(CB.psp))], ['Anuppur 1,600 MW', ...CB.anuppur.map(n0), n0(sum(CB.anuppur))],
      { hl: true, cells: ['**Capex excluding Nabha**', ...F.years.map((_, i) => `**${n0(F.capex[i] - CB.nabha[i])}**`), `**${n0(exN)}**`] },
      ['Nabha Power (enterprise value)', ...CB.nabha.map(n0), n0(sum(CB.nabha))],
    ], source: `GAM estimates; guidance and pipeline costs from the Q1FY27 presentation and AR FY26. Motilal Oswal models ₹37,700 cr for FY27-29E; the plan is ~₹80,000 cr over FY27-32 (Elara). Raigad + Anuppur spend to Sep-27E: ₹${n0(CW.total)} cr (added at cost in our SOTP).` } },
    { exhibit: { type: 'table', title: 'What each project adds, and when', head: ['Project', 'Cost (₹ cr)', 'When built, a year of…', 'First full year (GAM)'], wide: [2], rows: [
      ['Nabha (bought)', '6,889 (EV)', '~₹1,000 cr EBITDA (management)', 'FY28'],
      ['Renewables 4.6 GWp', '29,638', `~₹2,600 cr revenue, ~₹2,100 cr EBITDA at ~₹0.57 cr/MWp and 80% margin`, 'FY30 (we have 3.8 GWp by Mar-29)'],
      ['Raigad 2 GW contracted (of 3 GW)', '14,000 (3 GW)', '₹1,680 cr revenue (40-year ESFA)', 'FY30-31 (SCOD Oct-2028)'],
      ['Anuppur 1,600 MW', '23,000', '~₹6,500 cr revenue at 85% PLF', 'FY33 (units at 66/72 months)'],
      ['Distribution network', '~2,000 a year', 'Regulated equity +~₹600 cr a year at up to 15.5% RoE', 'Every year'],
    ], source: 'Company (Q1FY27 presentation, AR FY26); GAM estimates' } },
    { callout: `**The timing problem in one line:** we model ₹${n0(exN)} cr of spending (plus Nabha) in FY27-29E but only the renewables and Nabha earn inside that window; Raigad and Anuppur add depreciation-free capital work in progress and capitalised interest until ~FY30-FY33. That is why our EBITDA grows ~16% a year to FY29E while EPS barely moves, and why the street\'s FY29E EPS (₹59-72) needs faster commissioning, lower interest and a lower tax rate than ours.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: real in distribution and operations; none in bidding for new capacity',
  blocks: [
    { p: D.moat },
    { verdicts: [
      ['Licensed distribution', 'Strong', 'Exclusive in practice; losses 0.5-3.4%; GERC RoE up to 15.5%; collections ~30 debtor days', 'Steady, regulated growth; returns capped by the regulator'],
      ['Franchises', 'Strong but finite', 'Bhiwandi 58% → 9% losses; Agra 59% → ~5% AT&C', 'Contracts end; Bhiwandi\'s Jan-2027 renewal is the test'],
      ['Gas fleet', 'Weak', 'Load factors 11-27% in FY26; DGEN impaired; profit depends on LNG prices', 'An option on cheap LNG and peak demand, not a moat'],
      ['LNG access', 'Moderate', '1 MTPA regas at Dahej to 2037; JERA/BP term supply from 2027', 'Lets the fleet run or resell cargoes when spreads open'],
      ['Renewables, storage, thermal bids', 'None', 'Won in competitive auctions at ₹2.94-4.87/kWh; Anuppur at ₹5.829/kWh', 'Returns depend on building on time and on budget'],
    ], head: ['Business', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM Research; AR FY26; Q1FY27 presentation' },
  ],
};

module.exports = { growth, moat };
