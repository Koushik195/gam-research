// JSW Infrastructure report, part 3: the segments (ports, logistics) and the moat.
const X = require('./JSWINFRA.ctx');
const { C, F, AS, SA, QS, Q1, n0, n1, yr, MULT, shares, SEGK } = X;
const Q = C.q1fy27, G = C.guidance;
const segName = Object.fromEntries(AS.segments.map(s => [s.key, s.name]));
const hk = { port: ['portRev', 'portEbitda'], log: ['logRev', 'logEbitda'] };
const sq = q => QS.find(r => r.q === q);
const segTable = {
  exhibit: { type: 'table', title: 'Segment build (₹ crore; checked against the model)', head: ['Segment', '', 'FY25', 'FY26', 'Q1FY27', ...F.years], rows: SEGK.flatMap(k => [
    [`**${segName[k]}**`, 'Revenue', n0(yr('FY25')[hk[k][0]]), n0(yr('FY26')[hk[k][0]]), n0(Q1[hk[k][0]]), ...F.seg[k].revenue.map(n0)],
    ['', 'EBITDA', n0(yr('FY25')[hk[k][1]]), n0(yr('FY26')[hk[k][1]]), n0(Q1[hk[k][1]]), ...F.seg[k].adjEbitda.map(n0)],
    ['', 'Margin', ...['FY25', 'FY26'].map(f => n1(yr(f)[hk[k][1]] / yr(f)[hk[k][0]] * 100) + '%'), n1(Q1[hk[k][1]] / Q1[hk[k][0]] * 100) + '%', ...F.seg[k].adjEbitda.map((e, i) => n1(e / F.seg[k].revenue[i] * 100) + '%')],
  ]).concat([{ hl: true, cells: ['**Group**', '**EBITDA**', `**${n0(yr('FY25').coEbitda)}**`, `**${n0(yr('FY26').coEbitda)}**`, `**${n0(Q1.coEbitda)}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] }, ['Company guidance', 'EBITDA', '', '', '', `~${n0(G.fy27.ebitda)}`, `~${n0(G.fy28.ebitda)}`, '–']]),
  source: 'AR FY26 note 41 (FY25 ports EBITDA derived as group less logistics); Q1FY27 presentation; GAM estimates. Our reasons for each driver are in the Excel Assumptions sheet.' },
};

const ports = {
  id: 'ports', nav: 'Ports', kicker: 'The core business', title: `Ports: a ~50% margin business that grows in steps; FY28E port EBITDA ₹${n0(F.seg.port.adjEbitda[1])} cr vs ₹${n0(yr('FY26').portEbitda)} cr in FY26`,
  blocks: [
    { p: `Ports earned ₹${n0(yr('FY26').portEbitda)} cr of EBITDA in FY26 (${n0(yr('FY26').portEbitda / yr('FY26').coEbitda * 100)}% of the group) on ₹${n0(yr('FY26').portRev)} cr of revenue. In Q1FY27 port revenue rose ${n0((Q.portRev / Q.portRevPrev - 1) * 100)}% to ₹${n0(Q.portRev)} cr on volume +${n0((Q.cargo / Q.cargoPrev - 1) * 100)}% (India +${Q.indiaGrowth}%): Jaigarh +26%, Dharamtar +17%, Goa +24% and Tuticorin interim operations, against Ennore coal −17%, Mangalore coal −14% and Fujairah almost shut (0.17 MMT vs 1.60 MMT). Port EBITDA rose ${n0((Q.portEbitda / Q.portEbitdaPrev - 1) * 100)}% to ₹${n0(Q.portEbitda)} cr; the margin fell to ${n1(Q.portEbitda / Q.portRev * 100)}% from ${n1(Q.portEbitdaPrev / Q.portRevPrev * 100)}%: ${Q.fujairahLoss}. Some Q1 cargo (alumina and project cargo at Jaigarh) will not recur (CFO).` },
    { exhibit: { type: 'table', title: 'Cargo by asset, Q1FY27 vs Q1FY26 (MMT)', head: ['Asset', 'Q1FY26', 'Q1FY27', 'Change', 'FY26'], rows: [
      ['Jaigarh Port', 4.27, 5.41, 20.27], ['Dharamtar Port', 5.47, 6.42, 24.53], ['South West Port, Goa', 1.88, 2.35, 8.55], ['Paradip iron ore', 2.07, 2.25, 7.26], ['Paradip coal exports', 4.85, 5.52, 19.01],
      ['Ennore coal', 2.99, 2.49, 10.38], ['Ennore bulk', 0.38, 0.57, 1.65], ['Mangalore coal', 1.61, 1.38, 6.27], ['Mangalore container', 0.65, 0.64, 2.49], ['PNP Port', 1.58, 1.43, 5.34],
      ['JNPA liquid', 0.29, 0.28, 1.30], ['Tuticorin bulk', 1.06, 1.39, 4.99], ['Parent (standalone)', 0.66, 0.71, 2.99], ['Fujairah liquid terminal (UAE)', 1.60, 0.17, 5.71],
    ].map(r => [r[0], n1(r[1]), n1(r[2]), `${r[2] >= r[1] ? '+' : '−'}${Math.abs(Math.round((r[2] / r[1] - 1) * 100))}%`, n1(r[3])]), source: 'Q1FY27 presentation, appendix (5-Aug-2026). Fujairah port O&M volume (0.84 MMT in FY26) not shown.' } },
    { exhibit: { type: 'table', title: 'Port quarters (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Cargo (MMT)', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).cargo))],
      ['Port revenue', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).portRev))],
      ['Port EBITDA', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(sq(q).portEbitda))],
      ['Margin', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n1(sq(q).portEbitda / sq(q).portRev * 100) + '%')],
      ['Third-party share', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => sq(q).thirdPartyPct + '%')],
    ], source: 'Q1FY27 presentation; segment revenue per PL / BOBCAPS (22-Jul-2026); Q4FY26 port EBITDA per ICICI Direct (22-Jul-2026). Q4 includes take-or-pay true-ups.' } },
    { callout: `**Our view:** we forecast port revenue +${AS.segments[0].growth.join('% / +')}% in FY27-29E at a ${AS.segments[0].marginPct.join(' / ')}% margin: ₹${F.seg.port.adjEbitda.map(n0).join(' / ')} cr of EBITDA. That is ~${n0((1 - F.seg.port.adjEbitda[1] / G.fy28.portEbitda) * 100)}% below management's FY28 port guidance (₹${n0(G.fy28.portEbitda)} cr): we allow for a few months' slippage across three large projects finishing in the same quarter. Management's 400 mtpa by FY30 also needs Keni, Murbe and Oman, which we do not model beyond capex.` },
  ],
};

const logistics = {
  id: 'logistics', nav: 'Logistics', kicker: 'The second engine', title: `Logistics: revenue ₹250 cr (FY25) to ₹715 cr (FY26) and ₹${n0(F.seg.log.revenue[0])} cr in FY27E; growth bought and ordered`,
  blocks: [
    { p: `Logistics combines Navkar Corporation (70.37%: ICD at Morbi, CFS at Somathane and Ajivali; Q1FY27 revenue ₹${n0(Q.navkarRev)} cr, EBITDA ₹${n0(Q.navkarEbitda)} cr, profit ₹${n0(Q.navkarPat)} cr; EXIM volume +2% to 83,000 TEU, domestic +40%), the rail-rake companies bought from JSW Shipping & Logistics, a promoter company, in Feb-2026 (25 rail rakes; ₹1,210 cr enterprise value and ~₹150 cr of expected FY27 EBITDA, per MOSL), 17 container rakes and new terminals (Arakkonam GCT; Kudathini). Segment revenue was ₹${n0(Q.logRev)} cr in Q1FY27 (+${n0((Q.logRev / Q.logRevPrev - 1) * 100)}%) and EBITDA ₹${n0(Q.logEbitda)} cr. Rakes are booked net of haulage (Q1: ₹43 cr revenue, ₹40 cr EBITDA); on a gross basis the margin would be ~25% (CFO). 40 more rakes are due by Jan/Feb-2027 and the target is ~250 (110 rail, 140 container) in 2-3 years, with ~45-55% group use. Management targets ₹${n0(G.fy30.logRev)} cr of revenue and ₹${n0(G.fy30.logEbitda)} cr of EBITDA by FY30.` },
    segTable,
    { callout: `**Our view:** we model logistics revenue of ₹${F.seg.log.revenue.map(n0).join(' / ')} cr at 24%: below guidance (₹${n0(G.fy27.logRev)} / ${n0(G.fy28.logRev)} cr) because the rakes arrive through FY27 and container rakes compete with Concor and private operators. The FY30 target implies ~${n0((Math.pow(G.fy30.logRev / 715, 1 / 4) - 1) * 100)}% a year from FY26; even at our numbers logistics is only ~${n0(F.seg.log.adjEbitda[2] / F.ebitda[2] * 100)}% of FY29E EBITDA. At ${MULT.base}x each ₹100 cr of Sep-28E EBITDA is worth ~₹${n0(100 * MULT.base / shares)} a share.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real where the cargo is captive; narrow where it is not',
  blocks: [
    { verdicts: [
      ['Location next to the anchor customer', 'Strong', 'Jaigarh/Dharamtar serve Dolvi; Paradip and the Odisha slurry pipeline serve JSW Steel\'s eastern plants; take-or-pay at several assets.', 'Volume is dependable as long as JSW Steel grows.'],
      ['Concessions', 'Moderate-Strong', 'Long state concessions for the own ports; 30-year PPP concessions at major-port terminals, with 18-36% revenue share (CARE).', 'Hard to replicate; PPP economics are shared with the port authority.'],
      ['Third-party cargo', 'Weak-Moderate', 'Third-party volume −1.9% in Q1FY27; share stuck near 48%; coal and iron ore terminals face rival berths at the same ports.', 'Contestable; pricing set by competition.'],
      ['Logistics', 'Weak', 'Navkar and rakes compete with Concor and private rail operators; GPWIS rakes under a moratorium.', 'A feeder for the ports more than a franchise.'],
      ['Capital access', 'Strong', 'Net cash after the QIP; CARE AA+; three investment-grade international ratings.', 'Can fund ~₹28,000 cr of capex over FY27-30 (CARE).'],
      ['Scale vs Adani Ports', 'Weak-Moderate', `115 MMT handled in India in FY26 vs 451 MMT at Adani Ports (its Q4FY26 release); mostly dry bulk, a small container business.`, 'Number two, with a niche.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 presentation and call; CARE (22-Sep-2026)' },
    { callout: '**Honest verdict:** the moat is the customer, not the port. Where JSW group cargo flows (about half the volume), the assets are hard to displace and returns are steady at ~50% EBITDA margins. Where cargo is third-party, JSW Infrastructure competes like any terminal operator. The FY28 growth is mostly group cargo, so the near-term moat is fine; the greenfield ports after that (Keni, Murbe, Oman) will need third-party cargo, and that is where the risk sits.' },
  ],
};

module.exports = { ports, logistics, moat };
