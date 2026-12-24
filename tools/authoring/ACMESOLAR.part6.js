// ACME Solar report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ACMESOLAR.ctx');
const { F, AS, n0, n1, n2, price, OWN, MULT, SENS, STREETX, rating, evNow, fwdPe, medTp, bld, shares, Q1, QIPNET, ebSep } = X;
const { roeAdj } = require('./ACMESOLAR.part4');
const tmpl = SENS[7], f28 = SENS[4];
const BE = AS.capBuild.bess, V2 = AS.capBuild.vintages[1];
const bessHit = 0.1 * bld[1].bRev * BE.marginPct[1] / 100, bessSh = bessHit * MULT.base / shares;
const lateEb = 500 * V2.muPerMw * V2.revPerKwh / 10 * AS.capBuild.reMarginPct[1] / 100, lateSh = lateEb * MULT.base / shares;
const nd29 = -F.treasury[2] - QIPNET, lev29 = nd29 / F.ebitda[2];
const breakEb = (price * shares + X.ndSep - QIPNET) / MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good operator priced for the street's multiple and for battery spreads that will not last; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a founder-run renewable developer with ${n0(Q1.mw)} MW operating at Jun-2026 (mostly Rajasthan solar on central contracts), 5,080 MW under construction (59% FDRE and hybrid at ~₹4.4/kWh), and India's largest battery fleet (${n0(Q1.bessMwh)} MWh at Jun-26, ~11 GWh planned by Mar-27). EBITDA should rise from ₹1,785 cr in FY26 to ₹${n0(F.ebitda[2])} cr in FY29E on our numbers (${n1(F.ebitda[2] / 1785)}x). The catch is the balance sheet: capex of ₹${n0(F.capex[0])}-${n0(F.capex[2])} cr a year takes net debt to ~₹${n0(Math.round(nd29 / 1000) * 1000)} cr by FY29E (~${n1(lev29)}x EBITDA) even after the June QIP, and ROE (including the QIP equity) is only ${roeAdj.map(v => n0(v)).join(' / ')}%.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(evNow.m)}x our FY28E EBITDA (net debt at Mar-27E) and ${n0(fwdPe)}x FY28E EPS. ACME's own forward multiple has had a median of ${n1(OWN.med)}x since Jan-2025; less the power set's de-rating since, that is ${MULT.base}x and {{dcf.tp|inr}}. To be worth ₹${n0(price)} at ${MULT.base}x, Sep-28E EBITDA would have to be ₹${n0(breakEb)} cr instead of our ₹${n0(ebSep)} cr. The street's targets (median ₹${n0(medTp)}) use 9-11.7x FY28E; even those multiples on our EBITDA give ₹${n0(STREETX[0].tp)}-${n0(STREETX[3].tp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Battery spreads hold into FY28', 'Medium', 'Contract prices for FY28 short-term BESS sales vs ₹8-10/kWh locked for FY27; exchange evening prices'],
      ['Transmission on time', 'Low-medium', 'GNA for SJVN 570 MW (Jun-2027) and NTPC 300 MW (Sep-2027); CERC deadline relief'],
      ['Better-priced capital', 'Medium', 'A rating upgrade from AA−; refinancing operating debt below 8.4%; equity at a premium to the QIP price (₹279.50)'],
      ['New FDRE wins at ₹5-6/kWh', 'Medium', 'SECI FDRE and peak-power auctions; FDRE-IX (300 MW at ₹6) converted to a PPA'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Battery spreads narrow', 'High', `Each 10% off FY28E BESS revenue (₹${n0(bld[1].bRev)} cr) is ~₹${n0(bessHit)} cr of EBITDA, ~₹${n0(bessSh)} a share at ${MULT.base}x; every FDRE winner is building storage`],
      ['Transmission delays', 'High', `Each 500 MW of FDRE pushed a year out of FY28E is ~₹${n0(lateEb)} cr of EBITDA (~₹${n0(lateSh)} a share) while the capex is still spent`],
      ['Leverage and equity', 'Medium-high', `Net debt ~${n1(lev29)}x FY29E EBITDA in total (management's ~5.5x ceiling covers operating plants only); another equity issue is likely if growth continues (in May-2025 management said it did not intend to raise more equity; the QIP came a year later)`],
      ['Counterparties', 'Low-medium', 'Two customers 65% of FY26 revenue; state buyers (28% of operating capacity) paid in 181 days in FY23 before the LPS rules'],
      ['Battery technology and safety', 'Low-medium', 'Fire at the Suryodaya BESS site (13-Jul-2026, no battery damage reported); degradation and Chinese supply (CATL, Hithium)'],
      ['Valuation method', 'Medium', `The dating of net debt matters: on the template dating (latest published balance sheet) the multiple is ${tmpl.mult}x and the value ₹${n0(tmpl.tp)}; FY28-forward months only give ${f28.mult}x and ₹${n0(f28.tp)}`],
    ], source: 'GAM Research; AR FY26; company calls' } },
    { callout: `**Bottom line:** ACME executes well, pays its debts and has built a battery business that earns more on capital than anything else in Indian renewables today. The share price has doubled since June on that business. The rule we apply to every stock says ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**. A HOLD needs ₹${n0(price * 0.95)} or more of value a share (no more than 5% below the price); on our numbers that takes ~${n1((price * 0.95 * shares - QIPNET + X.ndSep) / ebSep)}x Sep-28E EBITDA, more than the stock's own 75th percentile after the sector's de-rating (${MULT.bull}x).` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PPA / LoA', 'Power purchase agreement: a long-term (usually 25-year) fixed-tariff contract; a letter of award comes first, the PPA once a buyer signs'],
      ['SECI, NHPC, SJVN, NTPC', 'Central agencies that auction renewable contracts and resell the power to states'],
      ['FDRE', 'Firm and dispatchable renewable energy: power promised at agreed hours (often the evening peak), met from solar, wind and batteries together'],
      ['RTC / assured peak', 'Round-the-clock power / power guaranteed in peak hours'], ['Hybrid', 'A solar and wind plant sharing one grid connection'],
      ['BESS', 'Battery energy storage system; sized in MW (power) and MWh (energy)'], ['Round-trip efficiency', 'The share of power put into a battery that comes back out'],
      ['DEEP portal / HP-DAM', 'Government e-bidding platform for short-term power contracts / the exchanges\' high-price day-ahead market'],
      ['CUF', 'Capacity utilisation factor: actual output as a share of the maximum possible'], ['GNA', 'General network access: the right to inject power into the inter-state grid'],
      ['CTU / STU', 'Central / state transmission utility'], ['LPS rules', 'Late Payment Surcharge rules (2022): states must clear old power dues in instalments and pay current bills on time'],
      ['CWIP', 'Capital work in progress: money spent on plants not yet operating'], ['Capital creditors', 'Unpaid bills to contractors for plants built or being built; we treat them as debt'],
      ['Capitalised interest', 'Interest on construction debt added to the plant\'s cost instead of the P&L until it starts operating'],
      ['MW / GW / MU', 'Megawatt / gigawatt of capacity; million units (kWh) of energy'], ['QIP', 'Qualified institutions placement: a share sale to institutional investors'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt, minorities and capital creditors) over EBITDA'], ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': 'Low point after earlier asset sales (1,379 MW sold over ACME\'s history).', 'otherIncome@FY21': 'Incl. ₹113 cr of exceptional items (Screener).',
  'otherIncome@FY22': 'Incl. ₹330 cr of exceptional items (Screener).', 'otherIncome@FY24': 'Incl. the ₹744 cr gain on selling 369 MW of operating assets.',
  'pat@FY24': 'Incl. the ₹744 cr asset-sale gain; ~₹64 cr adjusted (AR FY25).', 'eps@FY24': 'Before the Nov-2024 IPO.',
  'sales@FY25': '1,200 MW Jaisalmer block commissioned Dec-2024/Jan-2025.', 'eps@FY25': 'IPO at ₹289 in Nov-2024 (8.29 cr new shares).',
  'otherIncome@FY26': 'Incl. ₹130 cr of derivative gains and ₹42 cr of late-payment surcharge (one-offs).', 'pat@FY26': `Before one-offs ~₹${n0(X.EPSADJ.pat26)} cr.`,
  'eps@FY26': 'Pro forma on 70.69 cr shares after the Jun-2026 QIP (₹8.24 reported on 60.60 cr).', 'capex@FY26': 'First batteries (1,324 MWh) and FDRE work in progress.',
  'otherIncome@Q4FY24': 'Incl. most of the FY24 asset-sale gain.', 'pat@Q4FY24': 'Incl. the asset-sale gain.', 'otherIncome@Q4FY26': 'Incl. ₹64 cr of hedging gains.',
  'sales@Q1FY27': `Incl. ₹${Q1.bessRev} cr of battery sales (first full quarter).`, 'ebitda@Q1FY27': `BESS EBITDA ₹${Q1.bessEbitda} cr.`,
  'sales@FY27E': `GAM: ₹${n0(bld[0].reRev)} cr contracted + ₹${n0(bld[0].bRev)} cr BESS.`, 'sales@FY28E': `GAM: ${n0(bld[1].addMw)} MW added; BESS ₹${n0(bld[1].bRev)} cr.`,
  'capex@FY27E': 'Guidance ₹15,000-20,000 cr.', 'otherIncome@FY27E': 'GAM: deposits, DSRA, NCD/ICD interest and the grant release; no derivative gains.',
  'interest@FY27E': 'GAM: expensed only; interest on plants under construction is capitalised.', 'eps@FY27E': 'On 70.69 cr shares.',
};

module.exports = { risks, glossary, statementNotes };
