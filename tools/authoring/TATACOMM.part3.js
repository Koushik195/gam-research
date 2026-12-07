// Tata Communications report, part 3: core connectivity, the digital portfolio, the STT stake and the AGR demands, moat.
const X = require('./TATACOMM.ctx');
const { C, SA, QS, Q1, F, BL, n0, n1, yr, shares, sep } = X;
const FY = C.fy26, QC = C.q1fy27, A25 = yr('FY25'), A26 = yr('FY26');
const yrs = SA.map(a => a.fy), QL = QS.map(q => q.q);
const core25 = A25.dataEbitda - A25.digital * A25.digitalMargin / 100;
const coreQ1 = QC.dataEbitdaNormMargin / 100 * Q1.data - Q1.digital * QC.digitalNormMargin / 100;
const yoy = (q, k) => { const i = QS.findIndex(r => r.q === q); return i >= 4 ? (QS[i][k] / QS[i - 4][k] - 1) * 100 : null; };
const nrgr = { FY23: [2214, 4539], FY24: [3025, 7032], FY25: [3325, 9103], FY26: [3548, 10621], Q1FY27: [887, 2940] };

const core = {
  id: 'core', nav: 'Core connectivity', kicker: 'Segment: core connectivity', title: 'Core connectivity: ₹10,700 cr at ~43% margin, growing 3-6% a year; DC-to-DC is the new lever',
  blocks: [
    { p: `Core connectivity is the cable and fibre business: international and domestic bandwidth, IP transit, MPLS/VPN and internet leased lines, sold to enterprises (72% of core revenue in Q1FY27) and to operators and cloud companies. Revenue: ₹${SA.map(a => n0(a.core)).join(' / ')} cr in FY21-26 (+${n1((Math.pow(A26.core / SA[0].core, 1 / 5) - 1) * 100)}% a year). Q1FY27 rose ${QC.coreYoY}% to ₹${n0(Q1.core)} cr, the best in ten quarters, on data-centre-to-data-centre links (a dedicated NLD network for a hyperscaler across three metros); but the rupee fell ~10% against the dollar over the year, so constant-currency growth was lower (IIFL on the call). Management does not split out DC-to-DC revenue.` },
    { p: `The company reports EBITDA only for "data" (core + digital together), but it gives the digital margin, so the core margin can be backed out: FY25 data EBITDA ₹${n0(A25.dataEbitda)} cr less a digital loss of ₹${n0(-A25.digital * A25.digitalMargin / 100)} cr (${A25.digitalMargin}% of ₹${n0(A25.digital)} cr) leaves ~₹${n0(core25)} cr on core revenue of ₹${n0(A25.core)} cr: **${n1(core25 / A25.core * 100)}%**. Q1FY27 on the same basis (normalised data margin ${QC.dataEbitdaNormMargin}%, digital ${QC.digitalNormMargin}%): ~₹${n0(coreQ1)} cr on ₹${n0(Q1.core)} cr = **${n1(coreQ1 / Q1.core * 100)}%**. We hold core at 43.5% in our forecasts.` },
    { pair: [
      { type: 'column', title: 'Core connectivity revenue: +4% a year', unit: '₹ crore', x: yrs, series: [{ name: 'Core connectivity', values: SA.map(a => a.core), fmt: 'num' }], labels: 'all', source: 'Company data pack' },
      { type: 'line', title: 'Quarterly YoY growth: 1-3% for a year, then +4% and +6% (rupee-assisted)', unit: 'YoY (%)', x: QL.slice(4), series: [{ name: 'Core connectivity', values: QL.slice(4).map(q => Math.round(yoy(q, 'core') * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Company data pack' },
    ] },
    { callout: `**Our forecast:** core revenue ₹${BL.rev.core.map(n0).join(' / ')} cr in FY27-29E (+6% then +4%) at a 43.5% margin: EBITDA ₹${BL.ebitda.core.map(n0).join(' / ')} cr, ~85% of group EBITDA. This is the business the multiple really pays for.` },
  ],
};

const digital = {
  id: 'digital', nav: 'Digital portfolio', kicker: 'Segment: digital portfolio', title: 'Digital portfolio: revenue ×2.9 in five years, still loss-making; the net-revenue ratio fell from 49% to 30%',
  blocks: [
    { p: `The digital portfolio grew from ₹${n0(SA[0].digital)} cr (FY21) to ₹${n0(A26.digital)} cr (FY26), +${n1(A26.digital / yr('FY25').digital * 100 - 100)}% in FY26 and +${QC.digitalYoY}% in Q1FY27. Acquisitions did much of it: The Switch (live video, May-2023, US$58.8 mn) and Kaleyra (CPaaS messaging, Oct-2023, ~US$100 mn plus its debt) lifted FY24 digital revenue by 55%; Commotion (AI agents, 51% for ~₹227 cr in FY26) is the latest. But much of Kaleyra's revenue is SMS traffic passed through to operators: digital net revenue (after those direct costs) fell from ${Object.entries(nrgr).map(([k, [nr, gr]]) => `${Math.round(nr / gr * 100)}% (${k})`).join(', ')} of gross. The normalised digital EBITDA margin was ${A25.digitalMargin}% in FY25 and ${QC.digitalNormMargin}% in Q1FY27.` },
    { exhibit: { type: 'table', title: 'Digital portfolio by line (₹ crore)', head: ['Line', ...yrs.slice(2), 'Q1FY27', 'Q1 YoY'], rows: [
      ['Collaboration & CPaaS (incl. Kaleyra, Commotion)', ...SA.slice(2).map(a => n0(a.collab)), n0(Q1.collab), n1(yoy('Q1FY27', 'collab')) + '%'],
      ['Vayu cloud & security', ...SA.slice(2).map(a => n0(a.cloud)), n0(Q1.cloud), n1(yoy('Q1FY27', 'cloud')) + '%'],
      ['Next-gen connectivity', ...SA.slice(2).map(a => n0(a.nextGen)), n0(Q1.nextGen), n1(yoy('Q1FY27', 'nextGen')) + '%'],
      ['Media (incl. The Switch)', ...SA.slice(2).map(a => n0(a.media)), n0(Q1.media), n1(yoy('Q1FY27', 'media')) + '%'],
      ['MoVE & IoT', ...SA.slice(2).map(a => n0(a.iot)), n0(Q1.iot), n1(yoy('Q1FY27', 'iot')) + '%'],
      { hl: true, cells: ['**Digital portfolio**', ...SA.slice(2).map(a => `**${n0(a.digital)}**`), `**${n0(Q1.digital)}**`, `**${n1(yoy('Q1FY27', 'digital'))}%**`] },
    ], source: 'Company data pack (22-Jul-2026), reported basis' } },
    { pair: [
      { type: 'column', title: 'Digital revenue: acquisitions in FY24, organic since', unit: '₹ crore', x: yrs, series: [{ name: 'Digital portfolio', values: SA.map(a => a.digital), fmt: 'num' }], labels: 'all', source: 'Company data pack' },
      { type: 'line', title: 'Net revenue ÷ gross revenue in digital: 49% → 30%', unit: '%', x: Object.keys(nrgr), series: [{ name: 'Net-to-gross', values: Object.values(nrgr).map(([nr, gr]) => Math.round(nr / gr * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Company data pack (net revenue = gross revenue less direct pass-through costs)' },
    ] },
    { callout: `**Our forecast:** digital revenue ₹${BL.rev.digital.map(n0).join(' / ')} cr (+15 / 12 / 11%) with the margin improving from −4.5% to −2.0% and +0.5%: EBITDA ₹${BL.ebitda.digital.map(n0).join(' / ')} cr. Break-even is the new CEO's first goal for digital, but it is our assumption, not his guidance; each point of digital margin is ~₹${n0(sep(BL.rev.digital) / 100)} cr of Sep-28E EBITDA, ~₹${n0(sep(BL.rev.digital) / 100 * 10 / shares)} a share at 10x.` },
  ],
};

const stt = {
  id: 'stt', nav: 'STT stake & AGR demands', kicker: 'Off the income statement', title: 'Two items the P&L does not show: a 26% data-centre stake worth far more than book, and ₹11,025 cr of disputed licence fees',
  blocks: [
    { p: `**The STT stake.** Tata Comm sold 74% of its India data-centre business to ST Telemedia in 2016-17 and kept 26% of STT GDC India, now one of India's largest data-centre operators. It is an associate, carried at a cost of ₹${n0(FY.stt.standaloneCost)} cr in the standalone books (Tata Comm adds ~₹300 cr a year: ₹${FY.stt.investedFY25} cr in FY25, ₹${FY.stt.investedFY26} cr in FY26) and its share of losses is small. In FY25 Tata Comm also sold properties, including Ambattur (Chennai), to it, booking a ₹733 cr gain. On the Q4FY26 call the then-CFO said STT plans an IPO of the India business once its parent's ownership change closes, and that Tata Comm has "secured our rights on the monetisation of which IPO is the lead option"; on the Q1FY27 call the board was still "evaluating options". Motilal Oswal values the stake at ₹8,000 cr (₹281 a share). We do not add it separately: our EV history already deducts it at book and the market price always included whatever value investors gave it, so adding it would double count; the street-style sum of parts in the valuation chapter shows what it would add.` },
    { p: `**The AGR demands.** Like other licence holders, Tata Comm has demand notices from the Department of Telecommunications for licence fees on a wider definition of "adjusted gross revenue": ₹${n0(FY.dotDemands)} cr for FY06-FY25, and ₹${n0(FY.agrContingent)} cr including interest at Mar-26 (₹${n0(FY.agrContingentPrev)} cr a year earlier), ~₹${n0(FY.agrContingent / 28.5)} a share. The company, on legal advice, treats them as not probable and has not provided for them (AR FY26 note 46). We include nothing in the base case; an adverse ruling is a tail risk, not a forecast.` },
    { exhibit: { type: 'table', title: 'Off-balance-sheet items (₹ crore)', head: ['Item', 'Value', 'Per share (₹)', 'In our target?'], rows: [
      ['STT GDC India 26%: cost (standalone)', n0(FY.stt.standaloneCost), n0(FY.stt.standaloneCost / 28.5), 'Yes, inside investments (at book)'],
      ['STT GDC India 26%: Motilal Oswal value', '8,000', '281', 'No (sensitivity row)'],
      ['DoT licence-fee demands incl. interest', n0(FY.agrContingent), n0(FY.agrContingent / 28.5), 'No (contingent)'],
      ['Income-tax disputes (department in appeal)', '1,736', '61', 'No (contingent)'],
    ], source: 'AR FY26 notes 10 and 46; Q4FY26 and Q1FY27 calls; Motilal Oswal (22-Jul-2026)' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real network moat; none yet in digital',
  blocks: [
    { verdicts: [
      ['Owned global subsea network', 'Strong', 'Wholly owned ring; ~35% of global internet routes and 70% of India\'s live financial-services data traffic pass through it (company).', 'Decades and billions to replicate.'],
      ['Customer relationships', 'Strong', '~300 of the Fortune 500 and ~380 of the ET 500; industry-leading NPS (company).', 'Sticky contracts; cross-sell base.'],
      ['Pricing power in core', 'Weak', 'Bandwidth prices fall every year; core grows 3-6% only on volume.', 'Margin held, not expanded.'],
      ['Digital differentiation', 'Unproven', `Normalised digital margin ${QC.digitalNormMargin}%; net-to-gross 30%; cloud flat.`, 'Scale without profit so far.'],
      ['Scale vs global rivals', 'Mixed', 'Revenue ~US$2.8 bn (FY26) vs much larger global carriers and hyperscalers.', 'Niche B2B leader, not a price setter.'],
      ['Returns', 'Mixed', 'ROCE 28% (FY23) → 15% (FY26, company).', 'Above the cost of capital, falling.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'MD & CEO presentation and Q1FY27 call; company data pack' },
    { callout: '**Honest verdict:** the network has a genuine moat; the digital portfolio does not yet. Most of the value we ascribe sits in a slow-growing core business. The upside case needs digital to become profitable, which management promises but has not shown.' },
  ],
};

module.exports = { core, digital, stt, moat };
