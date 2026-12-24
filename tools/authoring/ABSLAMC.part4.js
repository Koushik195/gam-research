// Aditya Birla Sun Life AMC report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every claim about regulators, related parties, pay or the auditor is in company.json governanceClaims with its source wording.
const X = require('./ABSLAMC.ctx');
const { C, A, b, n0, n1, n2, Q1, FY26, SQ } = X;
const CL = id => C.governanceClaims.find(c => c.id === id);
if (['board', 'auditor', 'sebi', 'pay', 'related', 'esop', 'ofs', 'claims'].some(id => !CL(id))) throw new Error('governance claim without a source record');
const P = C.profile, SH = C.shareholding;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A scale franchise with a strong parent and fixed-income depth, but no edge in equity flows and no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Brand and parentage', '4', 'Aditya Birla Capital (group financial-services platform) and Sun Life of Canada as promoters; a 30-year-old fund house'],
      ['Distribution reach', '3', `${n0(P.mfds)}+ distributors, ${P.nds}+ national distributors, ${P.banks}+ banks, ${P.locations}+ locations (${P.b30LocPct}% in B-30 cities); flagship funds only now returning to banks' recommended lists (call)`],
      ['Fixed income and institutional money', '4', `Debt and liquid are ~36% of MF QAAUM; the ESIC and EPFO mandates (₹${n0(P.mandateBn)} bn QAAUM) show institutional trust, though at very low fees`],
      ['Investment performance', '2', 'Share losses since 2023 point to weaker flagship-fund performance; management says it has improved (call); we have not scored fund-by-fund performance (gap)'],
      ['Pricing power', '1', 'Expense ratios are capped by SEBI and fall as schemes grow; the 2026 rules were split with distributors, not charged to investors'],
      ['Returns on capital', '4', `ROE ${n1(A.roe[b])}% in FY26 with ~₹4,000 cr of investments on the books and a 75% payout`],
    ], source: 'Q1FY27 deck; Q1FY27 call; AR FY26; GAM Research' } },
    { callout: '**Verdict: a franchise, not a moat.** ABSL has the scale, parents and fixed-income depth to stay a top-ten AMC, and the business is very profitable on little capital. But the industry\'s growth is in equity flows, where ABSL has been losing share to HDFC, ICICI Prudential, Nippon and others; it has no pricing power; and the mandate wins add assets, not profit. A narrow moat at best (our view).' },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${n1(Q1.revenueGrowth)}%, EBITDA −${Math.round((1 - Q1.ebitda / Q1.ebitdaPrev) * 100)}%, profit +${Math.round(Q1.patGrowth)}% on treasury income`,
  blocks: [
    { p: `Results on 21-Jul-2026 (consolidated): revenue from operations ₹${n1(Q1.revenue)} cr (+${Q1.revenueGrowth}%; MF QAAUM +6%, yield ${Q1.yieldBps} bps vs ${Q1.yieldPrev}), opex ₹${n1(Q1.opex)} cr (+${Math.round((Q1.opex / Q1.opexPrev - 1) * 100)}%; employees +${Math.round((Q1.employee / Q1.employeePrev - 1) * 100)}% on the ESOP plan), EBITDA ₹${n1(Q1.ebitda)} cr, margin ${Q1.ebitdaMargin}% (${Q1.ebitdaMarginPrev}% a year earlier). Other income ₹${n1(Q1.otherIncome)} cr (₹${n1(Q1.otherIncomePrev)} cr a year earlier; −₹${Math.abs(Q1.otherIncomePrevQ)} cr in Q4FY26) lifted net profit to ₹${n1(Q1.pat)} cr (+${Q1.patGrowth}%), EPS ₹${n2(Q1.eps)}. Core PAT (before treasury income) was ₹${n1(Q1.corePat)} cr, −2% (MOSL). The stock fell ~4% on the day (Angel One news, 21-Jul-2026).` },
    { p: `**Guidance known on 30-Sep-2026.** ${C.guidance.map(g => `${g.what} (${g.src})`).join('. ')}.` },
    { pair: [
      { type: 'column', title: `Quarterly revenue: +${n1(Q1.revenueGrowth)}% YoY in Q1`, unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.23; MOSL 21-Jul-2026' },
      { type: 'column', title: 'Core profit (before treasury income) −2% YoY in Q1', unit: 'Core PAT (₹ crore, MOSL)', x: SQ.map(q => q.q), series: [{ name: 'Core PAT', values: SQ.map(q => q.corePat), fmt: 'num' }], labels: 'all', source: 'MOSL 21-Jul-2026 p.3' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean fee income; the treasury line is the noise',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', `Management and advisory fees accrue daily on scheme assets (₹${n0(FY26.mfFees)} cr in FY26); PMS and other fees ₹${n0(FY26.pmsFees)} cr. The auditor's key audit matter`, 'GREEN'],
      ['Treasury income', `₹${n0(FY26.otherIncome)} cr in FY26, ${Math.round(FY26.otherIncome / FY26.pbt * 100)}% of PBT; ₹${n0(FY26.gainsUnrealised)} cr of it unrealised gains. Quarterly swings from −₹32.9 cr to ₹162.4 cr. We show core earnings and a core P/E row`, 'AMBER'],
      ['Share-based pay', `${CL('esop').claim}; plus ₹${n1(FY26.esopAbcl)} cr charged by Aditya Birla Capital for its own options to ABSL staff in FY26`, 'AMBER'],
      ['Cash conversion', `Cash from operations ₹${n0(A.cfo[b])} cr vs net profit ₹${n0(A.pat[b])} cr in FY26: the gap is mostly unrealised treasury gains`, 'GREEN'],
      ['Screener presentation', 'Screener\'s annual revenue includes treasury income (₹2,056 cr for FY26 vs ₹1,845 cr reported); we restore the reported split', 'GREEN'],
      ['Exceptional items', `₹${FY26.exceptional} cr labour-code charge in FY26, immaterial`, 'GREEN'],
      ['Auditor', CL('auditor').claim, 'GREEN'],
    ], source: 'AR FY26 (PDF pp.239, 269-271); Q1FY27 deck and call; GAM Research' } },
    { callout: `**EPS: one number.** We use EPS on Screener's ~28.9 cr shares: ₹${n2(A.eps[b])} for FY26 (basic ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted} in the accounts; the deck's ₹${FY26.epsStandalone} is standalone). Trailing P/E at the 30-Sep close is ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} (FY26 + Q1FY27 − Q1FY26); our tables quote ${n1(X.peNow)}x on FY28E and ${n1(X.peSep)}x on Sep-28E. Screener's peer table shows ${n1(X.PR.ABSLAMC.pe)}x, the same trailing basis rounded.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoters, Aditya Birla Capital (${SH.mar26.abcl}%) and Sun Life (India) AMC Investments (${SH.mar26.sunLife}%), held ${SH.mar26.promoter}% at Mar-2026 and ${SH.jun26.promoter}% at Jun-2026 (the percentage drifts down as ESOP shares are allotted). At Jun-2026 Indian institutions held ${SH.jun26.dii}% (mutual funds 6.44% and insurers 3.02% at Mar-2026), foreign investors ${SH.jun26.fii}% and the public ${SH.jun26.public}% (${n0(SH.jun26.holders)} holders, from ${n0(SH.mar26.holders)} at Mar-2026). ${CL('ofs').claim}.` },
  { callout: '**Overhang: low today.** At 74.7% the promoters are just inside the 75% cap that the public-shareholding rule sets, so no further sale is required; both promoters have sold before (the 2024 OFS; and the 2021 IPO raised no new capital, so we read it as a sale by them too), so another sale is possible but nothing was announced by 30-Sep-2026. Indian institutions\' stake has nearly tripled since Dec-2023 (5.2% to 14.3%), while foreign investors\' share fell from 5.75% to 4.41% in the June quarter (Screener).' },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. A majority-independent board, no regulatory actions; watch the dealings with the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Board and key managers (AR FY26)', head: ['Name', 'Role', 'FY26 pay'], wide: [1], rows: C.management.map(m => [m.name, m.role, m.pay ? `₹${m.pay} cr${m.payNote ? `; ${m.payNote}` : ''}` : '–']), source: 'AR FY26 PDF pp.92, 94, 106' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'What the filings and the press say'], wide: [2], rows: [
      ['Board independence', 'GREEN', CL('board').claim],
      ['Audit', 'GREEN', CL('auditor').claim],
      ['Regulatory record', 'GREEN', CL('sebi').claim],
      ['CEO pay', 'GREEN', CL('pay').claim],
      ['Related parties', 'AMBER', CL('related').claim],
      ['Promoter sales', 'GREEN', CL('ofs').claim],
      ['Disputes', 'GREEN', CL('claims').claim],
    ], source: 'AR FY26 (accounts approved 23-Apr-2026) PDF pp.92-94, 105-106, 125, 205-207, 271; Q1FY27 call; Business Standard (18-Mar-2024)' } },
    { callout: '**Overall: GREEN, with one AMBER line.** Five of nine directors are independent, the company reports no SEBI or exchange penalties in three years, the auditor raises no emphasis of matter and CEO pay (₹8.1 cr) is a fraction of Nippon\'s (₹63.4 cr in FY26, mostly option exercises). The AMBER line is the parent: shared-services and staff reimbursements to the Aditya Birla Capital group, an ESOP cross-charge from Aditya Birla Capital, and a ₹100 cr investment in Aditya Birla Capital NCDs in FY26. Each was approved by the audit committee and is small against ₹4,000 cr of investments and ₹975 cr of profit, but lending to a promoter is a habit minority holders should watch (our view).' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
