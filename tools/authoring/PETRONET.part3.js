// Petronet LNG report, part 3: the terminals and volumes, contracts (Qatar, use-or-pay, trading), projects, moat.
const X = require('./PETRONET.ctx');
const { C, D, SG, F, AS, n0, n1, bld } = X;
const B = C.business, Q1 = C.q1fy27, VA = C.volumes;
const capexCum = F.capex.reduce((s, x) => s + x, 0);

const terminals = {
  id: 'terminals', nav: 'Dahej & Kochi', kicker: 'Terminals and volumes', title: 'Dahej is full in normal years and now has 5 mmtpa of new room; Kochi still waits for a pipeline',
  blocks: [
    { p: `Dahej (Gujarat) sent out ${n0(VA.dahejTbtu[6])} TBTU in FY26 at ${VA.dahejUtilPct[6]}% of 17.5 mmtpa; in Jan-Feb 2026 it ran at ~108%, in March ~53% after Qatar stopped. Its capacity rose to 22.5 mmtpa on 31-Mar-2026, so Q1FY27's ${Q1.dahejTbtu} TBTU was ${Q1.dahejUtilPct}% of the new capacity (about 85% of the old). Kochi (Kerala, 5 mmtpa) handled a record ${n0(VA.kochiTbtu[6])} TBTU in FY26 (${VA.kochiUtilPct[6]}%) and ${Q1.kochiTbtu} TBTU in Q1FY27 (${Q1.kochiUtilPct}%): it is connected to Kochi and Mangalore but not yet to Bengaluru, where GAIL's pipeline still lacks the Coimbatore-Bengaluru section (mechanical completion guided for end-Q2FY27).` },
    { exhibit: { type: 'table', title: 'Our volume path (TBTU)', head: ['', 'FY26A', ...F.years], rows: [
      ['Total LNG processed', n0(VA.totalTbtu[6]), ...bld.map(r => n0(r.v))],
      ['of which long-term sales (Qatar back-to-back)', '428', ...bld.map(r => n0(r.s))],
      ['of which regas / tolling', '473', ...bld.map(r => n0(r.regas))],
      ['Approx. MMT (51.8 TBTU per MMT)', n1(VA.totalTbtu[6] / 51.8), ...bld.map(r => n1(r.v / 51.8))],
      ['EBITDA per mmBtu (₹)', n1(X.epmHist[6].v), ...bld.map(r => n1(r.epm))],
    ], source: 'AR FY26; GAM estimates. Street FY28E: PL ~991 TBTU, MOSL 20.7 MMT, Emkay 20.8 MMT.' } },
    { callout: `**Our assumption, plainly:** Qatar resumes around the turn of the year and Dahej reaches ~80% of 22.5 mmtpa in FY28E (about 18 MMT, ~6% above its FY25 record of 16.9 MMT), Kochi ~30%. That is below Emkay and MOSL (20.7-20.8 MMT) because new capacity at Dahej competes with idle terminals elsewhere and high LNG prices suppress demand. Each 50 TBTU is ~₹${n0(50 * AS.build.ebitdaPerMmbtu[1] / 10)} cr of EBITDA (~₹${n1(50 * AS.build.ebitdaPerMmbtu[1] / 10 * 0.748 / 150)} of EPS).` },
  ],
};

const contracts = {
  id: 'contracts', nav: 'Contracts, use-or-pay & trading', kicker: 'How the toll is protected', title: 'Contracts: take-or-pay with Qatar, use-or-pay with customers, and trading gains in a crisis',
  blocks: [
    { bullets: [
      '**Qatar:** Petronet buys 7.5 mmtpa from QatarEnergy under a long-term contract and sells it back-to-back to GAIL, IOC and BPCL (take-or-pay). The contract runs to 2028 and has been extended to 2048 on a delivered (DES) basis, so QatarEnergy will arrange shipping; Petronet\'s chartered ships end with the old contract (all but one). Since 28-Feb-2026 QatarEnergy has declared force majeure month by month; the ship charters are suspended under contract clauses, so Petronet is not paying hire.',
      `**Use-or-pay:** long-term regas customers pay if they do not use booked capacity. In practice it is enforced slowly: CY2022 dues of ₹643 cr were collected only in FY26 (₹630 cr), CY2023-25 dues remain (${C.balanceMar26.uop})`,
      `**Trading and inventory gains:** when spot LNG is far above contract prices and throughput is low, Petronet trades small volumes (~6-10 TBTU) and revalues its stock. Q1FY27: ${Q1.gains} Management calls this "the business model" in such markets (COVID, the Russia-Ukraine war, now Hormuz); it also reverses when prices fall.`,
      '**Tariff negotiation for 2028:** the renewed Qatar volume needs new regas agreements with the offtakers (closure expected in 2-3 quarters at the Q1 call). Management says the tariff will not fall below the prevailing level; the market worries it will be cut (MOSL assumes -5%), and Petronet has offered discounted rates on new capacity.',
    ] },
    { pair: [
      { type: 'column', title: 'Use-or-pay revenue: ₹610 cr in FY24, ₹49 cr in FY26', unit: 'Use-or-pay charges booked (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Use-or-pay', values: [610, 117, 49], fmt: 'num' }], labels: 'all', source: 'AR FY25, AR FY26 revenue notes' },
      { type: 'column', title: 'Q1FY27: tolling replaced most of the lost Qatari gas', unit: 'TBTU', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Regas / tolling', values: [102, 127, 176], fmt: 'num' }, { name: 'Sales (Qatar back-to-back)', values: [118, 92, 31], fmt: 'num' }], labels: 'all', stacked: true, source: 'PL 13-Aug-2026' },
    ] },
  ],
};

const projects = {
  id: 'projects', nav: 'Projects & capex', kicker: 'Where the cash goes', title: `Projects: ~₹${n0(capexCum)} cr of capex in FY27-29E, most of it on a petrochemical plant`,
  blocks: [
    { exhibit: { type: 'table', title: 'Projects under way (30-Sep-2026)', head: ['Project', 'Status and economics'], wide: [1], rows: [
      ['Petrochemical complex, Dahej (₹20,685 cr)', B.projects.petchem],
      ['Third jetty, Dahej', B.projects.thirdJetty],
      ['Gopalpur LNG terminal, Odisha (₹6,355 cr)', B.projects.gopalpur],
      ['Kochi services', B.projects.kochi],
      ['Compressed biogas JV', B.projects.cbg],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; Emkay 27-Sep-2026; PL 26-Sep-2026; HSIE 28-Sep-2026' } },
    { p: `${B.capexGuidance} We assume ₹${AS.capex.map(n0).join(' / ₹')} cr for FY27-29E. Petronet runs out of surplus cash during FY28E and borrows a few thousand crore; interest on that debt is capitalised until petchem starts, so the cost shows up in FY29E-FY30E.` },
    { callout: '**Our honest view of the petchem project:** it uses Dahej\'s cold energy and jetty, so it has real synergies, and India imports polypropylene. But it is a commodity business (propane-to-propylene spreads swing hard), it will cost more than Petronet\'s entire existing gross block, and management has not disclosed the expected return. Until it does, we give it no earnings before FY30 and value it, in the DCF cross-check, at between zero and its cost.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: `Competitive advantage: ${D.moat.verdict.toLowerCase()}. Location and pipelines, but customers who are also owners`,
  blocks: [
    { verdicts: [
      ['Location and connectivity (Dahej)', 'Strong', 'Six evacuation pipelines (~35 mmtpa), next to India\'s biggest gas markets; ran at 92-108% while rival terminals idled', 'Customers prefer Dahej even in a crisis (Emkay)'],
      ['Contract protection', 'Moderate', 'Long-term regas agreements with use-or-pay; take-or-pay back-to-back on Qatar gas', 'Enforced slowly and negotiated with shareholder-customers'],
      ['Pricing power', 'Weak', 'Tariffs negotiated, not regulated; India has spare terminal capacity; the 2028 renewal is a test', 'Escalation could stop or reverse'],
      ['Kochi', 'Weak', '20-26% used for a decade; depends on a pipeline someone else builds', 'An under-earning asset'],
      ['Cost of capital', 'Strong (for now)', 'No debt, ₹11,400 cr of cash at Mar-26', 'Being spent on projects'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM Research; annual reports; Emkay 27-Sep-2026' },
    { callout: `**Verdict: ${D.moat.verdict}.** ${D.moat.why}` },
  ],
};

module.exports = { terminals, contracts, projects, moat };
