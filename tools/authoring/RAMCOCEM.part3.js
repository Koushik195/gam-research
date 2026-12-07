// Ramco Cements report, part 3: the business-line build (cement volume × revenue per tonne, construction chemicals,
// EBITDA per tonne), construction chemicals / power / group stakes, moat.
const X = require('./RAMCOCEM.ctx');
const { F, QS, Q1, bld, EPT, MULT, shares, n0, n1, yr, STK } = X;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const cVolSep = (bld[1].cv + bld[2].cv) / 2;

const cement = {
  id: 'cement', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹${n0(EPT.FY21)} in FY21, ₹${n0(EPT.FY25)}-${n0(EPT.FY26)} in FY25-26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast Ramco as one consolidated business built from its lines: cement volume × cement revenue per tonne, plus construction-chemicals volume × revenue per tonne, plus a small other operating revenue (0.2%); EBITDA = total tonnes × EBITDA per tonne (Screener operating profit, before other income). The company does not disclose profit by line or region. Cement volume follows capacity: ${n1(bld[0].cv)} MT in FY27E (+${n1((bld[0].cv / yr('FY26').cementMt - 1) * 100)}%), ${n1(bld[1].cv)} MT in FY28E and ${n1(bld[2].cv)} MT in FY29E as ~31.1 MTPA fills to ~70-75%. EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25 and ₹${n0(EPT.FY26)} in FY26; Q1FY27 printed ₹${n0(Q1.ebitdaPerT)} with fuel at a peak and the limestone levy still in place.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: FY21 peak, FY23 and FY25 troughs', unit: '₹ per tonne sold (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes (AR; investor updates); GAM estimates FY27-29E' },
      { type: 'column', title: 'Cement revenue per tonne by quarter: an 8% fall in Q3FY26, then recovery', unit: '₹ per tonne of cement (standalone cement revenue ÷ cement tonnes)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.cementNsr), fmt: 'num' }], labels: 'all', source: 'Investor updates (standalone revenue by product and volumes)' },
    ] },
    { exhibit: { type: 'table', title: 'The business-line build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Cement volume (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).cementMt)), ...bld.map(r => n1(r.cv))],
      ['Cement revenue per tonne (₹)', ...['FY25', 'FY26'].map(f => n0(yr(f).cementNsr)), ...bld.map(r => n0(r.cn))],
      ['Construction chemicals volume (MT)', ...['FY25', 'FY26'].map(f => yr(f).ccMt.toFixed(2)), ...bld.map(r => r.kv.toFixed(2))],
      ['Construction chemicals revenue per tonne (₹)', ...['FY25', 'FY26'].map(f => n0(yr(f).ccRevPerT)), ...bld.map(r => n0(r.kr))],
      ['Revenue from operations (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'Q4FY26 and Q1FY27 investor updates (standalone revenue by product, volumes), Screener.in; GAM estimates. Revenue = cement + construction chemicals × (1 + 0.2% other operating revenue).' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['TN limestone levy back (~₹85/t)', `−₹${perT(85)} cr`, `−₹${perSh(85)}`],
      ['Cement price ±1% (~₹50/t) with costs unchanged', `±₹${n0(50 * cVolSep / 10)} cr`, `±₹${n0(50 * cVolSep / 10 * MULT.base / shares)}`],
      ['Cement volume ±1 MT (at ~₹850/t)', `±₹${n0(1 * 850 / 10)} cr`, `±₹${n0(1 * 850 / 10 * MULT.base / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** our ₹${n0(bld[1].ept)}/t for FY28E is ₹${n0(bld[1].ept - EPT.FY26)} above FY26: the limestone levy's end alone is worth ~₹85, and fuel should ease from the Q1-Q2FY27 peak; against that, ~4.7 MTPA of Ramco's own capacity and the leaders' new southern plants arrive into the same market. The street sits at ₹759-900. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const other = {
  id: 'other', nav: 'Dry mix, power & group stakes', kicker: 'Beyond grey cement', title: 'Construction chemicals are growing fast from a small base; wind power is a real cost edge; the group stakes are small',
  blocks: [
    { p: `**Construction chemicals and dry mix ('Hard Worker').** Tile adhesives, plasters, waterproofing and ready-mix mortars from five plants (Sriperumbudur, Salem, RR Nagar, Jayanthipuram and, from FY26, Haridaspur in Odisha), sold through the cement dealer network. Revenue ₹210 cr in FY25 and ₹349 cr in FY26 (+66%) on 0.33 MT and 0.59 MT; Q1FY27 ₹86 cr on 0.135 MT (+13%). Profitability is not disclosed; FY26's higher employee and brand-promotion costs were attributed to this business (Q4FY26 update), so it is unlikely to be earning the cement margin yet. We keep it inside consolidated EBITDA per tonne and grow it to ${bld[2].kv.toFixed(2)} MT by FY29E (₹${n0(bld[2].cc)} cr), ~5% of revenue: not large enough to value separately.` },
    { p: `**Power.** 166 MW of wind farms (generation +19% to 263 mn units in FY26) and waste-heat recovery met 40% of FY26 power needs (37% in Q1FY27); 193 MW of captive thermal plants cover most of the rest. Ramco Windfarms, a 100% subsidiary, is being merged into the company (appointed date 1-Apr-2026). **Group stakes.** Ramco Cements holds 15.98% of Ramco Systems (59.86 lakh shares, with its subsidiary), 91,000 shares of Ramco Industries and 42,259 of Rajapalayam Mills, all equity-accounted at ₹${n0(STK.book)} cr of book (AR FY26 note 12). At the 30-Sep-2026 close they were worth ₹${n0(STK.mv)} cr (₹${n0(STK.mv / shares)} a share), ₹${n0(STK.sys)} cr of it Ramco Systems. We add them at market less 20%, net of book (PLAYBOOK §7c): ₹${n0(STK.adj.base)} cr, ₹${n0(STK.adj.base / shares)} a share. In FY25 Ramco sold most of its Ramco Industries stake to promoter-group companies for ₹327 cr; we assume no further sales.` },
    { exhibit: { type: 'table', title: 'Parts outside grey cement and how we treat them', head: ['Part', 'What we know', 'How we value it'], wide: [1, 2], rows: [
      ['Construction chemicals / dry mix', '₹349 cr revenue, 0.59 MT (FY26); margin not disclosed', 'Inside consolidated EBITDA per tonne'],
      ['Wind farms and WHRS', '166 MW wind; 40% green power (FY26)', 'Inside EBITDA (lower power cost)'],
      ['Ramco Systems (15.98%), Ramco Industries, Rajapalayam Mills', `Market value ₹${n0(STK.mv)} cr at 30-Sep-2026; book ₹${n0(STK.book)} cr`, `Market less 20%, net of book: +₹${n0(STK.adj.base)} cr (bull +₹${n0(STK.adj.bull)} cr at market, bear +₹${n0(STK.adj.bear)} cr at −30%)`],
      ['Madurai Trans Carrier (29.86%, unlisted)', 'Book ₹3.61 cr', 'At book inside net debt'],
      ['Remaining non-core assets', '~₹150 cr identified, ₹24 cr realised in Q1FY27', 'Not added: small and uncertain in timing (~₹5 a share)'],
      ['Karnataka limestone block (Bommanahalli)', '967 acres of mining land + 84 acres of factory land, ₹261 cr spent', 'At cost inside fixed assets; no value for a plant not yet approved'],
    ], source: 'AR FY26 (directors\' report, note 12, AOC-1); Q4FY26 and Q1FY27 updates; NSE closes on 30-Sep-2026' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a strong regional brand and own power, but no moat that shows up in returns',
  blocks: [
    { verdicts: [
      ['Brand in Tamil Nadu and Kerala', 'Moderate', 'Premium products 28-29% of southern volume; trade (B2C) volumes grew in Q1FY27; award-winning brand campaigns (AR FY26).', 'Supports price in trade; did not stop an 8% fall in Q3FY26.'],
      ['Cost position', 'Moderate-Weak', 'Own wind and WHRS (40% green power), rail sidings; but imported coal and petcoke, a 264 km lead distance and, until Aug-2026, a state limestone levy.', 'Costs per tonne rose ~5% YoY in Q1FY27 (BOBCAPS).'],
      ['Regional position', 'Moderate', 'Among the largest southern independents; the East is 27% of volume and growing; the two national leaders now own large southern capacity.', 'Share gains come at a price (BOBCAPS: "volume chase").'],
      ['Pricing power', 'Weak', 'Average price −2% YoY in Q1FY27; trade prices −8% Sep-Dec 2025, +5% after Mar-2026.', 'Margins follow southern supply.'],
      ['Execution', 'Moderate', 'Plants get built, but the capacity target slipped a year (30 MTPA by FY26 → 31.14 MTPA by FY27).', 'Capex delivered, returns not.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY25, AR FY26; Q4FY26 and Q1FY27 investor updates; BOBCAPS (8-Aug-2026)' },
    { callout: '**Honest verdict:** no moat. Ramco has a good brand in its home markets and better power self-sufficiency than most peers, but ROCE of 5-9% since FY22 (Screener) says it has not earned its cost of capital through a full southern cycle. A moat would show up as returns well above that.' },
  ],
};

module.exports = { cement, other, moat };
