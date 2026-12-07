// Polycab India report, part 3: one chapter per segment (W&C, FMEG, EPC) and the competitive-advantage scorecard.
const X = require('./POLYCAB.ctx');
const { C, SA, SQ, QL, F, n0, n1, segM, Q1 } = X;
const mg = (r, v) => Math.round(r / v * 1000) / 10;
const fy26 = SA.at(-1), SEG = F.seg;

const wires = {
  id: 'wires', nav: 'Wires & cables', kicker: 'Segment: Wires & Cables', title: 'Wires & cables: share gains and metal prices; margins above guidance',
  blocks: [
    { p: `W&C revenue rose from ₹7,519 cr (FY20) to ₹${n0(fy26.wcRev)} cr (FY26) and segment EBIT from ₹926 cr to ₹${n0(fy26.wcRes)} cr. Volume grew 18% in FY26 against an industry ~11-12% (management) and Polycab says its organised-market share rose to 30-31% from 26-27% a year earlier. Revenue grew faster than volume because copper and aluminium rose and Polycab took price rises of 18-19% between January and March 2026. In Q1FY27 revenue rose ${n1(Q1.wcYoY)}% (domestic +43%) on ${Q1.volume}; exports fell 13%. EBIT margin was 13.3%, down 140bp on a year earlier (exports and mix) but up 20bp on Q4. W&C depreciation is ~1.3% of revenue, so the FY26 EBITDA margin was ~15%, above the 11-13% EBITDA range Project Spring guides to.` },
    { pair: [
      { type: 'column', title: 'W&C revenue: ₹7,519 cr (FY20) to ₹25,179 cr (FY26)', unit: 'W&C segment revenue (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'Revenue', values: SA.map(r => Math.round(r.wcRev)), fmt: 'num' }], labels: 'all', source: 'Company presentations; AR FY26 note 41' },
      { type: 'line', title: 'W&C EBIT margin: 9.7% (FY22) to 14.7% (FY24); 13.3% in Q1FY27', unit: 'W&C EBIT margin (%), quarterly', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => mg(q.wcRes, q.wcRev)), fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'W&C: what moves the margin (management, Q1FY27 call)', head: ['Driver', 'Effect', 'Q1FY27'], wide: [1, 2], rows: [
      ['Exports', 'Higher margin than domestic', 'Down 13%; 3.3% of company revenue (5.2% a year earlier)'],
      ['Wires vs cables', 'Wires earn more', 'Wires grew faster (high single digit volume)'],
      ['Channel vs institutional', 'Channel margins 3-4 points higher', 'Channel grew faster (Q4FY26 was institution-heavy)'],
      ['Operating leverage', 'Volume over fixed cost', 'Weak: volume low-to-mid single digit'],
      ['Metal prices', 'Inventory gains when rising, losses when falling', 'Copper and aluminium fell in June; prices cut 3-4% in July'],
    ], source: 'Q1FY27 and Q4FY26 call transcripts' } },
    { callout: `**Our forecast:** revenue +{{as.segments.0.growth.0|pct}} / +{{as.segments.0.growth.1|pct}} / +{{as.segments.0.growth.2|pct}} (FY27-29E) with metal flat after FY27, and EBIT margin ${segM('wc').map(n1).join(' / ')}%: still above guidance, but we fade it as Ultravolt adds ~1.1 mn km of house-wire capacity (Polycab's W&C capacity is 6 mn km) and EHV start-up costs arrive. W&C EBIT of ₹{{F.seg.wc.adjEbitda.1|num}} cr in FY28E is ~${Math.round(SEG.wc.adjEbitda[1] / (SEG.wc.adjEbitda[1] + SEG.fm.adjEbitda[1] + SEG.epc.adjEbitda[1]) * 100)}% of segment profit. Each 1 point of W&C margin in FY28E is ~₹${n0(SEG.wc.revenue[1] / 100)} cr of EBIT.` },
  ],
};

const fmeg = {
  id: 'fmeg', nav: 'FMEG', kicker: 'Segment: FMEG', title: 'FMEG: from losses to an 8% margin in a year, carried by solar',
  blocks: [
    { p: `FMEG (fans, lights, switches, switchgear, conduits, solar inverters, pumps) was started in FY14 and has grown to ₹${n0(fy26.fmRev)} cr, but lost money in FY23-FY25 (EBIT -₹6 cr, -₹94 cr, -₹38 cr; FY24 included a JV impairment and aged-inventory provisions). It turned profitable in Q4FY25 and reached a 2.6% EBIT margin in FY26. In Q1FY27 revenue rose ${n1(Q1.fmYoY)}% to ₹${n0(Q1.fmRev)} cr and EBIT margin reached ${n1(Q1.fmEbitMargin)}%. Solar inverters, riding the PM Surya Ghar rooftop scheme, more than doubled and are now the largest category (but under half the segment); premium products are ~25% of FMEG. Management targets growth of 1.5-2x the market and an 8-10% EBITDA margin by FY30. JM Financial calls the Q1 margin 'unsustainable' because the first quarter is the fan season.` },
    { pair: [
      { type: 'column', title: 'FMEG revenue: ₹379 cr (Q1FY25) to ₹761 cr (Q1FY27)', unit: 'FMEG revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => Math.round(q.fmRev)), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'FMEG EBIT margin: -6.5% (Q2FY25) to 8.0% (Q1FY27)', unit: 'FMEG EBIT margin (%)', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => mg(q.fmRes, q.fmRev)), fmt: 'pct' }], labels: 'all', min: -8, max: 10, source: 'Company presentations' },
    ] },
    { callout: `**Our forecast:** revenue +{{as.segments.1.growth.0|pct}} / +{{as.segments.1.growth.1|pct}} / +{{as.segments.1.growth.2|pct}}, EBIT margin ${segM('fm').map(n1).join(' / ')}% (EBITDA ~8-9% by FY29E with ~2% depreciation): the turn is real, but one strong summer quarter is not a new run-rate, and a subsidy-driven solar boom can fade. Even at 7% FMEG adds only ~₹{{F.seg.fm.adjEbitda.2|num}} cr of EBIT in FY29E.` },
  ],
};

const epc = {
  id: 'epc', nav: 'EPC', kicker: 'Segment: EPC', title: 'EPC: lumpy government projects with a ₹10,900 cr order book',
  blocks: [
    { p: `EPC builds power-distribution networks under the government's RDSS scheme and BharatNet rural fibre (Polycab's BharatNet order is ~₹8,000 cr including ~₹4,500 cr of construction over three years; the RDSS book was ~₹3,250 cr at the start). Revenue went from ₹244 cr (FY21) to ₹1,919 cr (FY25) and ₹1,666 cr (FY26); Q1FY27 ₹308 cr (-11%) as milestones slipped. Management expects ₹800-1,000 cr from BharatNet and ~₹800 cr from RDSS in FY27, guides a 'high single digit' margin, and has bought the fibre for BharatNet in advance (fibre prices have risen sharply). EBIT margin was 9.4% (FY25), 9.9% (FY26) and 11.0% in Q1FY27.` },
    { callout: `**Our forecast:** revenue +{{as.segments.2.growth.0|pct}} / +{{as.segments.2.growth.1|pct}} / +{{as.segments.2.growth.2|pct}} and a 9% EBIT margin. EPC uses working capital (segment assets ₹2,719 cr at Mar-2026 against ₹1,666 cr of revenue) and depends on government payments; it is a useful cable outlet, not a value driver.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in distribution and scale; not proven against a well-funded entrant',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Scale and cost', 'Largest maker: 6 mn km W&C capacity, 26 plants, ~2x the next peer (company); backward integration into compounds and metal boxes', 'Strong'],
      ['Distribution and electrician pull', '3,900+ dealers and distributors, channel finance, 24-hour replenishment; ~90% of W&C through the channel', 'Strong'],
      ['Brand', 'No.1 cable brand; FMEG brand still building (A&P ₹190 cr in FY26, 0.7% of revenue)', 'Moderate'],
      ['Approvals and product range', '~10,000 SKUs; utility and export approvals (94 countries); EHV from FY28', 'Moderate-strong in power cables'],
      ['Pricing power', 'Passes on metal costs within weeks; but house wires are a commodity at the margin and price cuts follow metal down', 'Moderate'],
      ['Threat of entry', 'UltraTech (production since 1-Sep-2026) and Adani have capital, dealer networks and a cost-of-capital edge', 'Rising risk'],
    ], source: 'AR FY26; company presentations and calls; GAM Research' } },
    { callout: '**Verdict:** a genuine but narrow moat. Polycab\'s returns (20-24% ROE, 30%+ ROCE) and five years of share gains show that scale and distribution matter. They do not stop a group like Aditya Birla buying share in house wires with price; what limits the damage is that power, industrial and EHV cables need approvals and records that take years. We assume the moat holds but margins drift down to the top of guidance.' },
  ],
};

module.exports = { wires, fmeg, epc, moat };
