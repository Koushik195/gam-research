// Oil India report, part B-4: competitive advantage, Q1FY27 and guidance, earnings quality, ownership, management & governance.
const X = require('./OIL.ctx');
const { C, D, SQ, AS, n0, n1, coreNorm, coreRep, EXC } = X;
const Q1 = C.q1fy27, G = C.guidance, O = D.ownership, Q = q => SQ.find(x => x.q === q), B = AS.build;
const yoy = (a, b) => `${a >= b ? '+' : '−'}${n1(Math.abs(a / b - 1) * 100)}%`;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: acreage and pipelines in a basin few others want, no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Acreage and reserves', `${C.business.reserves.domestic2P} MMTOE of domestic 2P reserves (~29 years of output); nomination fields in Assam-Arunachal held for decades; reserve replacement ${C.business.reserves.rrr}`, 'GREEN'],
      ['Infrastructure in the North-East', 'Owns the crude trunk line to the Assam refineries and product pipelines (NSPL raised to 5.5 MMTPA in Oct-2025); stakes in DNPL and the Indradhanush gas grid', 'GREEN'],
      ['Cost position', 'Onshore fields; opex ₹5,657 cr in FY26 on ~6.6 MMTOE, but rising with drilling, offshore G&G and dollar-linked contracts', 'AMBER'],
      ['Pricing power', 'None on crude; capped on old-well gas; captive North-East gas buyers set the volume; the state sets royalty, cess and windfall tax', 'RED'],
      ['Growth', 'Oil +11% in Q1FY27 after a decade near 3-3.5 MMT; gas growth depends on third-party pipelines; offshore exploration is new and high-risk for Oil India', 'AMBER'],
      ['Cost of capital', 'State-owned; standalone borrowings ₹13,278 cr (Mozambique loan) against cash, bonds and a ₹9,800 cr Indian Oil stake', 'GREEN'],
    ], source: 'Oil India AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: `**Verdict:** ${D.moat} We score the moat AMBER, like ONGC's.` },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: a record quarter on price and oil volumes; gas went backwards',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue', n0(Q('Q1FY26').rev), n0(Q('Q4FY26').rev), n0(Q('Q1FY27').rev), yoy(Q('Q1FY27').rev, Q('Q1FY26').rev)],
      ['EBITDA', n0(Q('Q1FY26').ebitda), n0(Q('Q4FY26').ebitda), n0(Q('Q1FY27').ebitda), yoy(Q('Q1FY27').ebitda, Q('Q1FY26').ebitda)],
      ['EBITDA margin', `${n1(Q('Q1FY26').ebitda / Q('Q1FY26').rev * 100)}%`, `${n1(Q('Q4FY26').ebitda / Q('Q4FY26').rev * 100)}%`, `${n1(Q('Q1FY27').ebitda / Q('Q1FY27').rev * 100)}%`, ''],
      ['Other income', n0(Q('Q1FY26').otherInc), n0(Q('Q4FY26').otherInc), n0(Q('Q1FY27').otherInc), yoy(Q('Q1FY27').otherInc, Q('Q1FY26').otherInc)],
      ['Crude realisation (US$/bbl)', Q1.crudeRealPyUsd, Q1.crudeRealPqUsd, Q1.crudeRealUsd, yoy(Q1.crudeRealUsd, Q1.crudeRealPyUsd)],
      ['Crude production (MMT)', '~0.85', '0.891', Q1.crudeProdMmt, '+11%'],
      ['Gas production (BCM)', '~0.83', '–', Q1.gasProdBcm, '−8%'],
      { hl: true, cells: ['**Net profit**', `**${n0(Q('Q1FY26').pat)}**`, `**${n0(Q('Q4FY26').pat)}**`, `**${n0(Q('Q1FY27').pat)}**`, `**${yoy(Q('Q1FY27').pat, Q('Q1FY26').pat)}**`] },
      ['Memo: NRL PAT / GRM (US$/bbl)', `${Q1.nrl.patPyCr} / 5.0`, '978 / 21.2', `${n0(Q1.nrl.patCr)} / ${Q1.nrl.grmUsd}`, yoy(Q1.nrl.patCr, Q1.nrl.patPyCr)],
      ['Memo: consolidated PAT (owners\' share)', '–', '–', `${n0(Q1.consolidated.patCr)} (${n0(Q1.consolidated.patOwnersCr)})`, ''],
    ], source: 'Screener.in (standalone); Q1FY27 call (10-Aug-2026); BOB, PL, Emkay notes' } },
    { p: `Management called EBITDA ₹${n0(Q1.ebitdaMgmtCr)} cr on its own definition; the brokers and our model use ₹${n0(Q1.ebitdaCr)} cr. Employee costs fell 8% YoY and contract costs rose only on offshore G&G; exploration write-offs were light (most dry-well decisions come after testing, and Vijayapuram-1 in Andaman, ~₹1,000-1,050 cr spent, was being tested in Aug-Sep 2026).` },
    { exhibit: { type: 'table', title: 'What management guided (10-Aug-2026 call), and what we assume', head: ['Item', 'Guidance', 'Our assumption'], wide: [1, 2], rows: [
      ['Crude', G.crude, 'Production 3.92 / 4.05 / 4.15 MMT; sold ' + B.crudeSoldMmt.join(' / ') + ' MMT (FY27-29E)'],
      ['Gas', G.gas, 'Production 3.15 / 3.8 / 4.6 BCM; sold ' + B.gasSoldBcm.join(' / ') + ' BCM'],
      ['Drilling', G.wells, `Exploration write-offs ₹${B.explorationWo.map(n0).join(' / ')} cr`],
      ['Capex', G.capex, `₹${AS.capex.map(n0).join(' / ')} cr of fixed-asset capex (write-offs expensed separately)`],
      ['NRL', G.nrl, `Throughput ${AS.nrl.throughputMmt.join(' / ')} MMT`],
      ['Mozambique', G.mozambique, 'Valued at ₹50.5 a share (between BOB and MOSL)'],
      ['Oil price', 'Not guided', `Realisation US$${B.realUsd.join(' / ')} (Brent US$${B.brent.join(' / ')}, EIA path)`],
    ], source: 'Q4FY26 and Q1FY27 calls; GAM Research' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, lumpy items',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What happened', 'Effect on the numbers', 'Flag'], wide: [1, 2], rows: [
      ['Exceptional items', `FY24: ₹${n0(EXC.FY24)} cr back-period GST on royalty; FY21: ₹${n0(EXC.FY21)} cr impairment`, 'Excluded from core profit', 'AMBER'],
      ['GST on royalty', '₹717-865 cr a year provided since FY24 (incl. interest); ~₹2,500 cr principal to be paid after the court ruling, no interest from now on', 'Screener nets it from annual revenue (not the quarters); we model 18% of royalty', 'AMBER'],
      ['Windfall tax in revenue', 'Screener shows revenue net of SAED in FY23-25 (₹4,074 cr in total)', 'Revenue growth and margins in those years are understated', 'Neutral'],
      ['Exploration write-offs', `Dry wells and impaired exploratory wells: ₹971 cr in FY25, ₹2,400 cr in FY26`, 'Lumpy; a real cost of the bigger drilling programme', 'AMBER'],
      ['Exchange losses', '₹915 cr in other expenses and ₹173 cr in finance costs in FY26 on the US$1.4 bn Mozambique loan', 'Profit moves with the rupee, not operations', 'AMBER'],
      ['Dividends in other income', `₹${n0(C.otherIncomeFy26.dividendsCr)} cr in FY26 (subsidiaries and JVs ₹${n0(C.otherIncomeFy26.dividendsSubsJvCr)} cr, Indian Oil ₹${n0(C.otherIncomeFy26.dividendIocCr)} cr), taxed lightly (s.80M)`, `Stripped out of the core profit we capitalise (core FY26 ₹${n0(coreNorm.FY26)} cr vs reported PAT less dividends ₹${n0(coreRep.FY26)} cr)`, 'Neutral'],
      ['Cash conversion', 'CFO ₹7,576 cr vs EBITDA ₹6,060 cr in FY26 (write-offs and FX are non-cash)', 'Profit is cash', 'GREEN'],
    ], source: 'Oil India AR FY22, FY24, FY26; Screener.in; Q1FY27 call' } },
    { callout: '**Our accounting flag is AMBER.** Nothing is hidden, but reported profit is moved by policy (windfall tax, GST on royalty), the rupee and exploration write-offs. In this report "core profit" is standalone profit before exceptional items and before dividends from the holdings, taxed at 25.17%.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Oil India (categories Jun-2026; named holders Mar-2026)', head: ['Holder', '% of shares', 'Note'], wide: [2], rows: [
    ['**President of India (promoter)**', `${O.promoter}%`, 'Ministry of Petroleum & Natural Gas'],
    ['LIC', '6.86%', 'State-owned insurer (Mar-2026; 6.51% a year earlier)'],
    ['Indian Oil, BPCL, HPCL', `${O.government}%`, 'State-owned refiners; Screener groups them as "Government"'],
    ['Domestic institutions (incl. LIC)', `${O.dii}%`, 'Up from 18.41% in Jun-2025'],
    ['Foreign institutions', `${O.fii}%`, 'Down from 9.34% in Jun-2024'],
    ['Public', `${O.public}%`, '4.6 lakh shareholders'],
  ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); Oil India AR FY26 (note 20)' } },
  { p: O.note },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a capable operating team; the state decides the big bets',
  blocks: [
    { p: `${C.governance.cmd}. ${C.governance.cfo}. ${C.governance.ops}. ${C.governance.nrl}. Statutory auditors: ${C.governance.auditors}. Oil India is a Maharatna central public-sector enterprise: the Ministry of Petroleum appoints the board and directs the big investments (NRL, Mozambique, Russia, the North-East gas grid and fertiliser ventures).` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Disclosure', 'Quarterly calls with NRL\'s MD; realisations, volumes, capex split and debt by entity given on request; good AR data', 'GREEN'],
      ['Execution', 'Mission 4+ oil target reached; NRL expansion and the Paradip pipeline have slipped before (CDU/VDU from Jul to Oct-2026)', 'AMBER'],
      ['Board independence', 'Directors appointed by the ministry; independent directors also appointed by the President of India', 'AMBER'],
      ['Minority interests', 'State-directed overseas buys (Mozambique, Russia) and North-East projects with modest returns', 'RED'],
      ['Shareholder returns', 'Dividend every year; DPS ₹11.50 in FY25-26 (31-42% payout)', 'GREEN'],
      ['Accounting', 'Clean CAG-appointed audits; one-offs disclosed', 'GREEN'],
    ], source: 'Oil India AR FY26; Q1FY27 call' } },
    { callout: '**Verdict:** honest accounts, a steady dividend and an operating team that has started to deliver on oil volumes; but minority shareholders should assume that national goals (energy security in the North-East, overseas equity oil) decide where much of the capital goes.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
