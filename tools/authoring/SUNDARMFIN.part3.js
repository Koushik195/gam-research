// Sundaram Finance report, part 3: franchise and AUM mix, spread and NIM, asset quality, subsidiaries.
const X = require('./SUNDARMFIN.ctx');
const { C, Q1, F26, SUB, F, n0, n1, n2, pc, subsGross, subsNet, price, HOLD } = X;
const ka = C.annualKpis, kq = C.quarterlyKpis;

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: 'The franchise: AUM ₹62,275 crore, 17% growth, the mix slowly moving away from trucks',
  blocks: [
    { p: `Standalone AUM rose from ₹${n0(ka[1].aum)} cr in Mar-2024 to ₹${n0(ka[3].aum)} cr in Mar-2026 and ₹${n0(Q1.aum)} cr in Jun-2026. Disbursements were ₹${n0(ka[2].disbursements)} cr in FY25, ₹${n0(ka[3].disbursements)} cr in FY26 (+14%) and ₹${n0(Q1.disbursements)} cr in Q1FY27 (+22%). By product, Q1FY27 AUM growth was cars +${Q1.growthBySegment.car}%, MHCV +${Q1.growthBySegment.mhcv}%, retail CV +${Q1.growthBySegment.retailCv}%, construction equipment +${Q1.growthBySegment.ce}%, tractors +${Q1.growthBySegment.tractor}% and commercial lending and others +${Q1.growthBySegment.commercialLendingOthers}% (PL). The company added ~${Q1.netNewBranches4q} net new branches in the four quarters to June (HSIE).` },
    { exhibit: { type: 'table', title: 'AUM and disbursements (standalone, ₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['AUM (period end)', n0(ka[1].aum), n0(ka[2].aum), n0(ka[3].aum), n0(kq[0].aum), n0(Q1.aum)],
      ['AUM growth (YoY)', '+27%', pc(ka[2].aum / ka[1].aum * 100 - 100), pc(ka[3].aum / ka[2].aum * 100 - 100), '', pc(Q1.aum / kq[0].aum * 100 - 100)],
      ['Disbursements', 'n.a.', n0(ka[2].disbursements), n0(ka[3].disbursements), n0(kq[0].disbursements), n0(Q1.disbursements)],
    ], source: 'Company results releases and FY24 performance highlights; GAM Research' } },
    { callout: `**So what:** at 17% growth with ~20% of AUM in equity and a 24% payout, the business funds itself: ROE of ~16% retains ~12% a year and leverage drifts up slowly. Our forecast keeps AUM growth at {{F.aumGrowth.0|pct0}} / {{F.aumGrowth.1|pct0}} / {{F.aumGrowth.2|pct0}}. Faster growth would need more risk, more leverage or both; the company has never chosen that.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Spread & NIM', title: 'Spread and NIM: an ~11.6% yield on a ~7% cost of funds, with rate cuts now reaching yields',
  blocks: [
    { p: `Interest income was 11.85% of average AUM in FY26 and 11.55% annualised in Q1FY27, after a 19bp fall in the quarter as earlier repo-rate cuts reached new loans (PL). The cost of funds was 7.2% on our measure in FY26 and ${Q1.cof}% in Q1 (company). Fees, dividends from subsidiaries and other operating income add ~2% of AUM. NII (interest income less interest expense) was 5.26% of average AUM in FY26 on our measure; the company reports NII of ₹${n0(F26.nii)} cr for FY26 and ₹${Q1.nii} cr for Q1 on its own definition, which includes some other operating income.` },
    { exhibit: { type: 'table', title: 'Spread build (% of average AUM unless stated)', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'Interest income (yield)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds (% of borrowings)', ref: 'fin.costOfFunds', fmt: 'pct' },
      { name: 'Fees & other operating income', ref: 'fin.feePct', fmt: 'pct' }, { name: 'NIM (NII ÷ average AUM)', ref: 'fin.nim', fmt: 'pct', hl: true }, { name: 'NIM + fees (net total income)', ref: 'fin.ntiPct', fmt: 'pct' },
    ], source: 'Screener.in (standalone), PL (interest income); GAM estimates' } },
    { callout: '**So what:** NIM drifts down ~10bp a year in our numbers as yields follow rates down faster than the AAA funding book reprices and leverage rises. That is the main reason our ROE stays near 16% rather than rising with lower credit cost.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the best among large vehicle lenders, with a seasonal rise in June',
  blocks: [
    { exhibit: { type: 'table', title: 'Asset quality (standalone)', head: ['', 'Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], rows: [
      ['Gross Stage 3 (%)', ka[2].gs3, kq[0].gs3, kq[1].gs3, kq[2].gs3],
      ['Net Stage 3 (%)', ka[2].ns3, kq[0].ns3, kq[1].ns3, kq[2].ns3],
      ['Provision cover on Stage 3 (%)', ka[2].pcr, kq[0].pcr, F26.pcr, Q1.pcr],
      ['Gross NPA, RBI norms (%)', '2.17', '2.66', F26.gnpaRbi, Q1.gnpaRbi],
      ['Net NPA, RBI norms (%)', '1.38', '1.71', F26.nnpaRbi, Q1.nnpaRbi],
    ].map(r => r.map(v => (typeof v === 'number' ? v.toFixed(2) : v))), source: 'Company results releases (25-May-2026, 3-Aug-2026); Screener.in quarterly NPA (Jun-25 RBI-norm figures)' } },
    { p: `Impairment was ₹242 cr (0.51% of average AUM) in FY25 and ₹458 cr (0.82%) in FY26, when Q1FY26 alone took ₹157 cr; Q1FY27 was ₹${Q1.provisions} cr (0.71% annualised). Nirmal Bang noted in June that Q4FY26 credit cost of 60bp was the lowest in its NBFC coverage, 90bp below the next-lowest peer. HSIE puts Sundaram's cross-cycle credit cost at ~50bp. We use 0.75% through FY29E: above the long-run level, because the mix is moving to newer products and the June quarter showed Stage 3 rising from 1.44% to ${Q1.gs3}%.` },
    { callout: '**So what:** a 25bp swing in credit cost moves FY28E profit by ~₹' + n0(F.avgAum[1] * 0.0025 * 0.77) + ' cr (' + n1(F.avgAum[1] * 0.0025 * 0.77 / F.pat[1] * 100) + '%). Sundaram\'s edge is that this number rarely moves much; it is also why the market pays more than book for it.' },
  ],
};

const subsidiaries = {
  id: 'subsidiaries', nav: 'Subsidiaries', kicker: 'Subsidiaries', title: `The subsidiaries: worth ~₹${n0(subsNet)} a share after a holding discount, a fifth of the price`,
  blocks: [
    { p: `**Sundaram Home Finance** grew AUM 13% to ~₹${n0(Q1.shfAum)} cr in the year to June; disbursements were ₹${n0(F26.shfDisb)} cr in FY26 (+4%) and ₹${n0(Q1.shfDisb)} cr in Q1 (+10%). Profit was ₹${F26.shfPat} cr in FY26 (₹${F26.shfPatPrev} cr in FY25) and ₹${Q1.shfPat} cr in Q1; non-housing loans were ${Q1.shfNonHousing}% of the book; GS3 ${Q1.shfGs3}%. HSIE puts its ROE at 14.5%.` },
    { p: `**Sundaram Asset Management** ran ₹${n0(Q1.amcAum)} cr of mutual-fund assets at Jun-2026 (₹${n0(Q1.amcAumPrev)} cr a year earlier), ~${Q1.amcEquityShare}% in equity schemes, and earned ₹${Q1.amcPat} cr in Q1 (₹${Q1.amcPatPrev} cr). **Royal Sundaram** wrote ₹${n0(F26.rsgiGwp)} cr of premium in FY26 (+14%) and ₹${n0(Q1.rsgiGwp)} cr in Q1 (+7%); profit was ₹${F26.rsgiPat} cr in FY26 (₹${F26.rsgiPatPrev} cr) and ₹${Q1.rsgiPat} cr in Q1, with a combined ratio of ${Q1.rsgiCombinedRatio}%: it loses money on underwriting and earns on investments.` },
    { exhibit: { type: 'table', title: 'How the street values the subsidiaries (₹ per Sundaram Finance share)', head: ['Part', 'Stake', 'Basis (Prabhudas Lilladher, 4-Aug-2026)', '₹ per share'], wide: [2], rows: [
      ['Sundaram Home Finance', `${SUB.shf.stake}%`, SUB.shf.basis, SUB.shf.ps],
      ['Sundaram Asset Management', `${SUB.amc.stake}%`, SUB.amc.basis, SUB.amc.ps],
      ['Royal Sundaram General Insurance', `${SUB.rsgi.stake}%`, SUB.rsgi.basis, SUB.rsgi.ps],
      ['Other subsidiaries and associates', '', SUB.others.basis, SUB.others.ps],
      [{ b: true, v: 'Gross' }, '', '', subsGross],
      [`Less ${HOLD}% holding discount`, '', 'value reaches holders only as dividends', `−${Math.round(subsGross - subsNet)}`],
      [{ b: true, v: 'Net, used in our SOTP' }, '', `${n0(subsNet / price * 100)}% of the ₹${n0(price)} price`, Math.round(subsNet)],
    ].map(r => r.map(c => (c && c.b ? `**${c.v}**` : c))), source: 'Prabhudas Lilladher Q1FY27 note (4-Aug-2026) Exhibit 3; GAM Research. We use the street\'s values; we have not valued the subsidiaries on our own peer multiples (see data gaps)' } },
    { callout: '**Our view:** the AMC is the most valuable part (₹697 a share at 10% of AUM) and the one most exposed to equity markets; the home-finance arm is valued at 1.5x a year-old (FY25) book; Royal Sundaram is carried at a 2019 deal price while underwriting at a 116% combined ratio. Taken together the street\'s ₹1,152 looks reasonable, not conservative. The 20% holding discount is the street\'s (PL) and matches house practice for stakes inside an operating company.' },
  ],
};

module.exports = { franchise, spread, quality, subsidiaries };
