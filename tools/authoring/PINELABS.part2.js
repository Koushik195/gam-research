// Pine Labs report, part 2: what the company does, history and corporate actions, industry and regulation, tailwind test.
const X = require('./PINELABS.ctx');
const { C, D, F, A, n0, n1, sa, sq, Q1, FY26, BS } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25');
const pct = (a, c) => Math.round(a / c * 100);

const business = {
  id: 'business', nav: 'What Pine Labs does', kicker: 'The business', title: 'Payments in the shop, gift cards for brands: two platforms, most of the money from merchants and brands rather than consumers',
  blocks: [
    { p: rs(C.business.what) },
    { p: rs(`${C.business.scale} ${C.business.model}`) },
    { exhibit: { type: 'table', title: 'The two segments, FY26', head: ['Segment', 'What it does', 'Revenue (₹ cr)', 'Share', 'Growth FY26 / Q1FY27', 'How it earns'], wide: [1, 5], rows: [
      ['Digital Infrastructure & Transaction Platform (DITP)', 'In-store terminals (DCPs), online gateway and checkout, affordability (EMI) and brand offers, processing for banks (fintech infrastructure, Setu)', n0(FY26.ditp), `${pct(FY26.ditp, FY26.revenue)}%`, `+${Math.round((FY26.ditp / f25.ditp - 1) * 100)}% / +${Q1.ditpGrowth}%`, 'Monthly rent on devices (~29% of group revenue), a share of MDR and EMI subvention, per-transaction fees; ~82% contribution margin'],
      ['Issuing & Acquiring Platform (IAP)', 'Gift and prepaid card issuance and distribution (Qwikcilver, Woohoo), card issuing and acquiring processing for banks in India, SE Asia and the Middle East', n0(FY26.iap), `${pct(FY26.iap, FY26.revenue)}%`, `+${Math.round((FY26.iap / f25.iap - 1) * 100)}% / +${Q1.iapGrowth}%`, 'Processing fees (near-100% contribution) and distribution margin on prepaid cards (30-40% contribution)'],
      { hl: true, cells: ['**Total**', '', `**${n0(FY26.revenue)}**`, '**100%**', `+${Math.round((FY26.revenue / FY26.revenueFY25 - 1) * 100)}% / +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%`, `Contribution margin ${FY26.cmPct}% (FY26), ${Q1.cmPct}% (Q1FY27)`] },
    ], source: 'Q1FY27 investor presentation pp.3, 10-15, 20 (28-Jul-2026); Q1FY27 call (29-Jul-2026)' } },
    { pair: [
      { type: 'column', title: `Segment revenue: DITP ₹${n0(f25.ditp)} → ₹${n0(f26.ditp)} cr; IAP ₹${n0(f25.iap)} → ₹${n0(f26.iap)} cr`, unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'DITP', values: [f25.ditp, f26.ditp], fmt: 'num' }, { name: 'IAP', values: [f25.iap, f26.iap], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p.20' },
      { type: 'column', title: `Platform GTV: ₹${n1(f25.gtv / 100)} lakh cr (FY25) → ₹${n1(f26.gtv / 100)} lakh cr (FY26)`, unit: 'Platform gross transaction value (₹000 crore)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'GTV', values: [f25.gtv, f26.gtv, sq('Q1FY26').gtv, sq('Q1FY27').gtv], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p.22' },
    ] },
    { callout: `**So what:** revenue is about 0.16% of the value that runs through the platform. Pine Labs does not lend (banks and NBFCs fund the EMIs; it earns a fee for arranging them), but it does fund "early settlement" to merchants, which ties up working capital. The heavy part of the model is the device fleet: depreciation (₹${n0(A.dep[X.b])} cr in FY26) is close to reported EBITDA.` },
  ],
};

const H = C.history;
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From terminals to a listed fintech: the Singapore-to-India flip, three RBI licences and an IPO below the last private round',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      [H[0].when, rs(H[0].event), 'Pre-IPO investors still own a large slice'],
      [H[1].when, rs(H[1].event), `Goodwill of ₹${n0(BS.goodwill)} cr on the balance sheet (Mar-26)`],
      [H[2].when, rs(H[2].event), 'Restated group accounts from FY23; the share count moved to the Indian company; years before FY23 are not comparable (we start at FY23)'],
      [H[3].when, rs(H[3].event), 'All three payment-aggregator categories now licensed'],
      [H[4].when, rs(H[4].event), `Debt repaid (finance cost ₹21 cr in Q1FY26 → ₹13 cr in Q1FY27); ₹${n0(BS.ipoDeposits)} cr of IPO money in deposits at Mar-26`],
      [H[5].when, rs(H[5].event), 'Small; adds online checkout'],
      [H[6].when, rs(H[6].event), 'Supply overhang through our valuation window'],
      [H[7].when, rs(H[7].event), 'A new revenue line from H2FY27 (our estimate ~₹100 cr in FY28E)'],
    ], source: 'AR FY26 (21-Aug-2026); abridged prospectus (Nov-2025); Q1FY27 presentation; press as dated' } },
    { p: rs(`**Why the flip matters for the numbers.** Until 6-Jun-2025 the listed company was a subsidiary of Pine Labs Limited, Singapore. The merger brought the Singapore company's subsidiaries and shareholders into the Indian company; the restated accounts treat the group as one from FY23. Screener's FY20-FY22 columns carry the old Indian sub-group (revenue ₹932 cr in FY22 vs ₹1,598 cr for the group in FY23), so we drop them (PINELABS.patch.js). We did not find the tax cost of the flip in the documents we read.`) },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & regulation', kicker: 'Industry', title: 'Indian payments: UPI took the volume for free; cards, EMI and gift cards still pay',
  blocks: [
    { p: rs(D.industry.structure) },
    { p: rs(`**Who pays for payments.** ${D.industry.mdr}`) },
    { p: rs(`**Competition.** ${D.industry.competition}`) },
    { bullets: [
      `**UPI on Pine Labs' own terminals:** ${rs(Q1.upiShareOfflinePos)}. The CEO's point: the shift to UPI "has already happened", and merchants still choose screen-based devices.`,
      '**The new UPI fee:** 0.4% on merchant payments above ₹2,000 (₹300 cap; ₹5 flat for railways, telecom, insurance, fuel), from 15-Oct-2026, with the sharing formula to be set with RBI within three months. Emkay estimates ₹155 cr of FY28E revenue for Pine Labs, Jefferies ~₹160 cr.',
      '**Licences:** RBI payment-aggregator authorisations for online (May-2025), physical and cross-border (revised certificate, Nov-2025); prepaid payment instrument (PPI) issuer licence for gift cards.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the digital-payments tailwind reach Pine Labs\' shareholders? Volume yes; price only where Pine Labs adds more than a payment',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is the market growing?', 'UPI volume +56% a year CY21-25, credit cards outstanding +27% a year (RBI); card machines in India fell 2.6% in H2CY25', '**Yes, but not for card machines**'],
      ['Is Pine Labs gaining share?', `Platform GTV +${Math.round((f26.gtv / f25.gtv - 1) * 100)}% in FY26; DCPs +${Q1.dcpGrowth}% y/y to ${Q1.dcp} lakh; merchants ${Q1.merchants} lakh (+16%)`, '**Yes, in larger merchants**'],
      ['Does it reach revenue?', `Revenue +${Math.round((FY26.revenue / FY26.revenueFY25 - 1) * 100)}% in FY26 against GTV +${Math.round((f26.gtv / f25.gtv - 1) * 100)}%: take rate falling as zero-fee UPI grows`, '**Partly**'],
      ['Does it reach margins?', `Adjusted EBITDA margin 15.7% (FY25) → 20.6% (FY26), then ${Q1.adjMargin}% in Q1FY27 (${Q1.adjMarginQ1FY26}% a year earlier)`, '**So far, unevenly**'],
      ['Does it reach shareholders?', `ROE ${n1(A.roe[X.b])}% in FY26; we forecast {{F.roe.2|pct}} by FY29E`, '**Not yet**'],
    ], source: 'RBI Payment System Report (published 18-May-2026); Q1FY27 investor presentation; GAM Research' } },
    { callout: '**Verdict:** the payments boom mostly went to UPI, which pays acquirers almost nothing. Pine Labs has grown anyway by selling what UPI cannot: EMI and brand offers, gift cards, processing for banks and enterprise checkout. The tailwind reaches it where it adds a service on top of the payment, not through payment volume itself.' },
  ],
};

module.exports = { business, history, industry, tailwind };
