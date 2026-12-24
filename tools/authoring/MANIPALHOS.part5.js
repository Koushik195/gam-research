// Manipal report, part 5: street view, valuation (EV/EBITDA primary on the set's median forward multiple), risks & summary.
const X = require('./MANIPALHOS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ruleText } = require('../../src/ratings');
const { D, F, V, A, AS, n0, n1, pc, ASOF_TXT, price, mv, evMult, ebitdaSep28, evTarget, netCashSep28, minorities, peMult, epsSep28, ndPf, evNow, evNow27, peNow,
  ownFwd, ownMed, CORE, LEFT_OUT, FWD, setEv, setPe, setEvAll, setEvP25, setEvP75, setPeP25, setPeP75, PEERS, shortName, perShareAt, rating, buyBelow, sellAbove, ST, stMed, stMin, stMax, shortDate, Q1 } = X;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys, three Neutrals, targets ₹${n0(stMin)}-${n0(stMax)}`,
  blocks: [
    { p: `Six brokers initiated between 28-Aug and 10-Sep-2026 (press summaries): HSBC Buy ₹1,000 (bull ₹1,250, bear ₹555), Jefferies Buy ₹870, Goldman Sachs Buy ₹865, UBS Neutral ₹850 (28x one-year-forward EV/EBITDA against a 24x peer average), JPMorgan Neutral ₹800 (in line with Apollo, 10-15% below Max) and BNP Paribas Neutral ₹720. Median ₹${n0(stMed)}. The stock was ₹705-733 around the initiations and ₹${n0(price)} on ${ASOF_TXT}. Bulls point to scale, volume growth and Sahyadri's margin upside; the Neutrals say the valuation already prices that in and that returns are low near term. We found no Sell and no consensus estimates dated by 30-Sep-2026.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker summaries, RHP, Q1FY27 call; GAM Research' } },
  ],
};

const fwdRow = s => `${shortName(s)} ${n1(FWD[s].ev28)}x`;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMult}x Sep-28E EBITDA (the hospital set's median) gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('MANIPALHOS', {
      rating, noOurEps: true,
      streetIntro: 'The one broker that discloses a method values Manipal on **one-year-forward EV/EBITDA** (UBS 28x); JPMorgan values it relative to Apollo and Max, which are themselves valued on EV/EBITDA, as is every hospital in this library. We use the same method, applied to the EBITDA the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), on **post-Ind AS EBITDA with lease liabilities in net debt**, the basis of the model and of our published hospital reports.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Quality network, fair price; needs Sahyadri and greenfields to lift returns',
      streetSource: 'Business Today (31-Aug and 10-Sep-2026), stockgro.club (10-Sep-2026), univest.in (11-Sep-2026). n.d. = method not disclosed. HSBC: ₹1,000 per univest, ₹1,250 per Business Today (see gaps)',
      derivationTitle: `Our target multiple: ${evMult}x, and why (thin own history)`,
      derivationIntro: `The house rule starts from the stock's own median forward multiple since Apr-2021 or listing. Manipal listed on 5-Aug-2026, ${ownFwd.length} trading days (56 calendar days) before ${ASOF_TXT}, and those days include the post-IPO weeks the rule tells us to skip. So, per GAM Research's rule for very recent listings, we use the **median one-year-forward EV/EBITDA of the settled hospital set at the 30-Sep-2026 close**, computed on our published forecasts and the same EV basis for every name. The set's level at 30-Sep already contains the sector's move, so no separate factor is applied.`,
      derivation: [
        ['1. The hospital set at 30-Sep-2026', `Forward EV/EBITDA on FY28E (our published models): ${CORE.map(fwdRow).join(', ')}; median ${n1(setEv)}x (25th-75th percentile ${n1(setEvP25)}-${n1(setEvP75)}x)`, `**${evMult}x** (nearest half-turn); bull ${AS.valuation.parts[0].multiple.bull}x, bear ${AS.valuation.parts[0].multiple.bear}x`],
        ['2. Who is out and why', `${LEFT_OUT.map(fwdRow).join(', ')}: left out as in every published hospital report (new-hospital losses; the 2024 GCC demerger); with them the median is ${n1(setEvAll)}x. Jupiter Life Line: in the set for sector moves, but no GAM forecast, so no forward multiple (trailing ${n1(PEERS.find(p => p.symbol === 'JLHL').evEbitda)}x)`, 'No change'],
        ['3. Its own trading (sensitivity only)', `Since listing: median ${n1(ownMed)}x forward (range ${n1(Math.min(...ownFwd.map(x => x[1])))}-${n1(Math.max(...ownFwd.map(x => x[1])))}x, ${ownFwd.length} trading days); ${n1(evNow)}x on ${ASOF_TXT} (${n1(evNow27)}x FY27E). Too short and inside the IPO window`, `At ${n1(ownMed)}x: ₹${n0(perShareAt(ownMed))}`],
        ['4. Growth', `EBITDA +${Math.round(X.ebitdaCagrFwd)}% a year FY26-29E (ours) vs ~15-20% for the set; partly Sahyadri catching up`, 'Supports the median, not a premium'],
        ['5. Returns', `ROE ${n1(A.roe[A.labels.length - 1])}% FY26; ours {{F.roe.0|pct}} → {{F.roe.2|pct}} vs an ${n1(V.ke)}% cost of equity; Screener ROCE 12% (FY26)`, 'Below peers such as Max and Apollo: argues against a premium'],
        ['6. The street', `UBS 28x one-year-forward (peer average 24x on its numbers); JPMorgan in line with Apollo and 10-15% below Max`, `Our ${evMult}x is below UBS; Apollo is at ${n1(FWD.APOLLOHOSP.ev28)}x and Max at ${n1(FWD.MAXHEALTH.ev28)}x on our basis`],
      ],
      derivationSource: `GAM published models (APOLLOHOSP, MAXHEALTH, FORTIS, NH, MEDANTA, RAINBOW, KIMS, ASTERDM) at the ${ASOF_TXT} close; Screener.in; broker summaries`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}, the same set's median forward P/E of ${n1(setPe)}x) gives ₹${n0(mv('pe').value)}: lower than the EV/EBITDA value because depreciation of acquired assets and lease interest weigh on Manipal's earnings. The DCF (₹${n0(mv('dcf').value)}) is lower still: at an ${n1(V.ke)}% cost of capital, ~16% capex/revenue in FY27E and a 27% long-run margin, cash flows support less than today's price. The target relies on the market continuing to pay the sector's ~22x forward EBITDA.`,
    }),
    { exhibit: { type: 'table', title: 'From EV to target price (₹ crore unless stated)', head: ['', 'Base', 'Note'], wide: [2], rows: [
      ['Sep-28E EBITDA, post-Ind AS', n0(ebitdaSep28), 'Half FY28E ({{F.ebitda.1|num}}) + half FY29E ({{F.ebitda.2|num}})'],
      ['× target multiple', `${evMult}x`, 'Hospital set median forward EV/EBITDA at 30-Sep-2026'],
      ['= Enterprise value', n0(evTarget), ''],
      ['Add: net cash at Sep-28E (incl. lease liabilities)', n0(netCashSep28), `Model, from the IPO pro forma Mar-26 net debt of ₹${n0(ndPf)} cr`],
      ['Less: minorities', `−${n0(minorities)}`, '₹574 cr Sahyadri buyout (IPO objects) + ₹153 cr other NCI at book'],
      { hl: true, cells: ['**÷ 131.5 cr shares = target (rounded)**', '**{{dcf.tp|inr}}**', `vs CMP ₹${n0(price)}: {{dcf.upside|chg}}`] },
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Sensitivity: value per share at other multiples (base forecasts)', head: ['Multiple', 'Why', 'Value (₹)', 'vs CMP'], rows: [
      [`${n1(setEvP25)}x`, 'Set 25th percentile', n0(perShareAt(setEvP25)), pc(perShareAt(setEvP25) / price * 100 - 100)],
      [`${evMult}x`, 'Set median (base)', n0(perShareAt(evMult)), pc(perShareAt(evMult) / price * 100 - 100)],
      ['24x', 'UBS\'s peer average', n0(perShareAt(24)), pc(perShareAt(24) / price * 100 - 100)],
      [`${n1(ownMed)}x`, 'Own median since listing (IPO window)', n0(perShareAt(ownMed)), pc(perShareAt(ownMed) / price * 100 - 100)],
      ['28x', 'UBS\'s target multiple', n0(perShareAt(28)), pc(perShareAt(28) / price * 100 - 100)],
    ], source: 'GAM Research; rating thresholds per src/ratings.js' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2.5pp a year, margin +1pp; ${AS.valuation.parts[0].multiple.bull}x (set 75th percentile).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMult}x.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −1.5pp; ${AS.valuation.parts[0].multiple.bear}x (set 25th percentile).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (negative = net debt incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research (minorities not deducted in the DCF: ~₹6 a share)' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed hospital peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'Trailing EV/EBITDA (x)', 'Forward EV/EBITDA FY28E (x)', 'Forward P/E FY28E (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'MANIPALHOS' ? '**Manipal**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), p.symbol === 'MANIPALHOS' ? n1(evNow) : FWD[p.symbol] ? n1(FWD[p.symbol].ev28) : '–', p.symbol === 'MANIPALHOS' ? n1(peNow) : FWD[p.symbol] ? n1(FWD[p.symbol].pe28) : '–', p.roe + '%']), source: `Screener.in trailing multiples scaled to the ${ASOF_TXT} close (Manipal's trailing EV uses the pre-IPO Mar-26 balance sheet); forward multiples on GAM's published forecasts (Manipal: pro forma net debt).` } },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good network at a full price',
  blocks: [
    { callout: '**What you are buying:** India\'s largest hospital network by beds, with leadership in three metros, industry-best bed turns, a professional team and, after the IPO, a clean balance sheet.' },
    { callout: `**What you are paying:** ${n1(evNow)}x our FY28E EV/EBITDA and ${n1(peNow)}x FY28E EPS, above the hospital set's medians (${n1(setEv)}x and ${n1(setPe)}x), for EBITDA growth of ~${Math.round(X.ebitdaCagrFwd)}% a year and ROE near 10%. On the street's method and the sector's multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. We are below all six brokers; the gap is mostly the multiple (they use 24-28x).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Sahyadri margin above 20% within FY27', 'Medium', 'Quarterly Sahyadri EBITDA'], ['Ex-Sahyadri margin back to 26%+', 'Medium', 'Greenfield ramp, scheme collections'],
      ['A longer trading record at a premium to peers, with returns rising', 'Medium', 'Forward EV/EBITDA vs the set over 6-12 months'], ['Occupancy above 67% with new beds open', 'Low-medium', 'Quarterly KPIs'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Sahyadri integration stalls', 'Medium', 'Margin stuck near 24%; bear case {{scen.bear.tp|inr}}'], ['Bengaluru competition (46% of revenue from Karnataka)', 'Medium', 'Slower ARPOB and occupancy'],
      ['Government payors and price controls', 'Medium', '14% of revenue; slow collections'], ['Large new acquisition with debt', 'Low-medium', 'Management would go above 1.5-2x only for an opportunity "which cannot be missed"'],
      ['Share overhang (anchors, Temasek, TPG)', 'High', 'Supply of stock; price pressure'], ['Goodwill impairment', 'Low', '₹10,500 cr of acquired intangibles'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. With a longer trading record we will replace the set median with Manipal's own median under the house rule.`,
      '**Biggest swing factor:** the margin. Each 1pp on FY28-29E is ~₹160 cr of Sep-28E EBITDA, ~₹27 a share at 22x.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Operational beds, Jun-26', v: n0(Q1.operationalBeds), d: '13,140 licensed; ~3,000 more planned' },
      { k: 'Q1FY27 revenue growth', v: '+38%', d: '+23% ex-Sahyadri' }, { k: 'Sahyadri margin', v: '17.5%', d: 'network ex-Sahyadri 25.0%' },
      { k: 'Forward EV/EBITDA', v: `${n1(evNow)}x`, d: `hospital set median ${n1(setEv)}x` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { street, valuation, risks };
