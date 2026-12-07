// Ambuja report, part 3: cement economics (volume × revenue per tonne × EBITDA per tonne), group structure (pending mergers,
// minorities), moat.
const X = require('./AMBUJACEM.ctx');
const { F, SA, QS, Q1, bld, EPT, MULT, shares, n0, n1, NCI, NCI_ACC, MERGE, CL, price, V } = X;
const yr = f => SA.find(a => a.fy === f);
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const yrs = ['FY24', 'FY25', 'FY26'];

const cement = {
  id: 'cement', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹1,081 (FY24) → ₹${n0(EPT.FY26)} (FY26), ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast Ambuja as one consolidated cement business: sales volume (net of inter-company sales) × revenue per tonne gives revenue; volume × EBITDA per tonne (Screener's operating profit, which equals the company's operating EBITDA) gives EBITDA. Revenue per tonne includes clinker, RMC, fly ash and surplus power, so it is not a cement price. Volume: ${n1(bld[0].vol)} MT in FY27E (+${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%, half the guided ~8% after a −7% first quarter), ${n1(bld[1].vol)} MT in FY28E and ${n1(bld[2].vol)} MT in FY29E as 119 MTPA runs at the targeted 70-75%. EBITDA per tonne: ₹${n0(EPT.FY24)} in FY24 (clinker-plus-cement volume), ₹${n0(yr('FY25').normEbitdaPerT)} in FY25 (normalised; ₹${n0(EPT.FY25)} reported), ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (~₹850-860 excluding a one-off gain on selling surplus green power, MOFSL).` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: down since FY24; we assume the cost cuts lift it to ~₹1,000', unit: '₹ per tonne sold (Screener basis; FY25 normalised)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [EPT.FY24, yr('FY25').normEbitdaPerT, EPT.FY26, Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes; FY25 ex ₹964 cr of one-time grants (company); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹716-1,066; Q3-Q4FY26 hit by costs and soft prices', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes (quarterly presentations)' },
    ] },
    { exhibit: { type: 'table', title: 'The cement build (checked against the model)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT, consolidated)', ...yrs.map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹)', ...yrs.map(f => n0(yr(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...yrs.map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...yrs.map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...yrs.map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Memo: normalised EBITDA (company, ₹ cr)', ...yrs.map(f => n0(yr(f).normEbitda)), '–', '–', '–'],
    ], source: 'Q4FY25 and Q4FY26 presentations (volumes; FY24 is clinker + cement), Screener.in; GAM estimates.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Volume ±5 MT (at ~₹1,000/t)', `±₹${n0(5 * 1000 / 10)} cr`, `±₹${n0(5 * 1000 / 10 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹56/t) with costs unchanged', `±₹${perT(56)} cr`, `±₹${perSh(56)}`],
      ['Cost target met in full (≤ ₹4,000/t, ~₹250/t below FY27) and kept', `+₹${perT(250 - (bld[1].ept - bld[0].ept))} cr vs our FY28E`, `+₹${perSh(250 - (bld[1].ept - bld[0].ept))}`],
      ['Multiple ±1x', '–', `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research.' } },
    { callout: `**Our view:** our ₹${n0(bld[1].ept)}/t for FY28E assumes ~₹150 of the ~₹250/t FY28 cost cut reaches the margin and prices are flat in real terms. Management guides only cost; four years of synergy talk have so far produced lower, not higher, EBITDA per tonne. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const structure = {
  id: 'structure', nav: 'Mergers & minorities', kicker: 'Group structure', title: 'ACC and Orient merge in once the tribunal agrees: ~33 cr new shares replace ₹12,500 cr of minorities',
  blocks: [
    { p: `**Today (30-Sep-2026).** Ambuja owns 50.05% of ACC (the Adani family owns another 6.64% directly) and 72.66% of Orient; it consolidates 100% of both, so ₹${n0(NCI)} cr of minorities sit in its equity at book (ACC ₹${n0(NCI_ACC)} cr) and they took ₹909 cr of FY26 profit. **The schemes** (board approval 22-Dec-2025; appointed date 1-Jan-2026): ACC shareholders get 328 Ambuja shares for every 100 ACC shares, Orient shareholders 33 for 100. the stock exchanges gave no-objection (4-Jun-2026 for Orient), the Ahmedabad tribunal convened meetings (20-Jul and 29-Jul-2026), and shareholders of all three approved on 28-29 Sep 2026 (99.98% at Ambuja). The tribunal's final sanction and the record date were still pending on 30-Sep-2026, so ACC and Orient were still listed and no shares had been issued.` },
    { exhibit: { type: 'table', title: 'What the mergers change', head: ['', 'Today (our base)', 'After the mergers (sensitivity)'], wide: [0], rows: [
      ['Ambuja shares (cr)', n1(X.SH_NOW), `${n1(X.SH_NOW + MERGE.newShares)} (+${n1(MERGE.newShares)}: ACC ${n1(MERGE.accPublic)} cr × 3.28, Orient ${n1(MERGE.orientPublic)} cr × 0.33)`],
      ['Minorities', `₹${n0(NCI)} cr at book, deducted from value`, 'Gone (ACC and Orient holders become Ambuja holders)'],
      ['Market value of the minorities, 30-Sep-2026', `₹${n0(MERGE.mktNci)} cr (ACC ₹${n0(CL.ACC)}, Orient ₹${n0(CL.ORIENTCEM)})`, `₹${n0(MERGE.newShares * price)} cr at Ambuja's ₹${n0(price)}`],
      ['Value per share at our multiple', `{{dcf.tp|inr}}`, `₹${n0(X.atMult(MULT.base, X.ebSep, 0, X.SH_NOW + MERGE.newShares))}`],
      ['Inter-company sales (MSA)', '6.7 MT a quarter netted out', 'Disappear: one company, one brand portfolio'],
    ], source: 'Adani media release (22-Dec-2025); Q1FY27 presentation; exchange filings reported 28-30 Sep-2026; AR FY26; NSE closes 30-Sep-2026; GAM' } },
    { p: `**Why the base uses today's structure:** the share count only changes once the tribunal sanctions the schemes, and until then ACC's and Orient's public shareholders own their slices of those companies. Book value (₹${n0(NCI)} cr) and market value (₹${n0(MERGE.mktNci)} cr) of the minorities were close on 30-Sep-2026, and ACC traded at ₹${n0(CL.ACC)} against ₹${n0(3.28 * price)} implied by the swap ratio, so the market already treats the merger as near-certain. On the merged basis our value is within a few rupees of the base. **Orient's price tag:** Ambuja paid ₹395.40 a share for control (₹5,916 cr for 72.66%); the merger values Orient at 0.33 Ambuja shares (~₹${n0(0.33 * price)}). Management says the standalone numbers understate Orient because of inter-company pricing; we note that goodwill rose by ₹2,603 cr in FY26.` },
    { callout: `**So what:** the mergers simplify the group (one listed company, a "One Cement Platform" in the company's words, no 6-7 MT a quarter of inter-company sales to net out) but do not by themselves create value at today's prices: Ambuja issues shares worth about what the minorities are worth. The value is in the cost programme, not in the paperwork.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brands, reach and a group behind it; returns say there is no moat yet',
  blocks: [
    { verdicts: [
      ['Brands and reach', 'Strong', 'Ambuja and ACC are two of India\'s oldest cement brands; 1,25,000+ channel partners in 31 states; trade share 78%, premium 34% of trade.', 'Pricing in retail markets; share in the North and West.'],
      ['Scale', 'Moderate-Strong', '109 MTPA, India\'s #2, ~15% of the market; but UltraTech is twice the size and growing faster.', 'Enough scale to matter; not the leader.'],
      ['Cost position', 'Improving', '₹4,241/t in Q1FY27 from ~₹5,000 in 2022; green power 34% (target 60%), WHRS 228 MW, captive coal; acquired plants still higher cost.', 'The thesis; not yet visible in EBITDA/t.'],
      ['Group support (Adani)', 'Mixed', 'Cheap capital (₹20,000 cr of warrants), ports, logistics, power, coal; but large related-party flows and group-level governance questions.', 'Helps cost; adds governance risk.'],
      ['Pricing power', 'Weak', 'NSP −1% YoY in Q1FY27; "price is a market force" (CEO).', 'Margins follow regional supply.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; AR FY26' },
    { callout: `**Honest verdict:** good brands and a powerful parent, but no moat yet in the numbers. A moat would show up as returns above the cost of capital; Ambuja's ROCE fell to 6% in FY26 (Screener) and our FY27-29E ROE is ${F.roe.map(v => n1(v) + '%').join(' / ')}, because the group paid for capacity with equity and goodwill (₹23,015 cr of goodwill and intangibles at Mar-26) while EBITDA per tonne fell.` },
  ],
};

module.exports = { cement, structure, moat };
