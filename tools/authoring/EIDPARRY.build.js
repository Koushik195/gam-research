// EIDPARRY: operating build behind the forecasts (consolidated, Rs crore). Used by EIDPARRY.mult.js (writes the
// engine inputs into assumptions.json) and by the report parts. Nothing here is plugged: every driver is sourced
// in the comment next to it; the engine's segment growth/margins, other income, interest and tax-plus-minorities
// rates are derived from this build.
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const CIL = require(path.join(ROOT, 'data', 'models', 'COROMANDEL.json')).forecast.F; // our published Coromandel model (SELL, Rs1,310)
const YRS = ['FY27E', 'FY28E', 'FY29E'];
const STAKE = 16.395558 / 29.4999; // 55.58%: 16,39,55,580 of ~29.50 cr Coromandel shares after the 10-Mar-2026 sale
const r1 = v => Math.round(v * 10) / 10;

// FY26 base (AR FY26 note 46; Q4FY26 deck): external revenue sugar 1,252.41 / cogen 76.74 / distillery 1,151.37;
// cane 38.84 lakh t; sugar Rs40.15/kg; alcohol 1,618 lakh litres at Rs66.80; power Rs4.43/unit; EBITDA 94.8.
const B = { sugarExt: 1252.41, cogenExt: 76.74, distExt: 1151.37, crush: 38.84, price: 40.15, alc: 1618, alcP: 66.80, tariff: 4.43, ebitda: 94.8, sugarSoldLmt: 3.80 };
const D = {
  crush: [38.5, 39.5, 40.0],      // TN/AP flat to -5% in SY26-27 with Karnataka making up (Q1FY27 call); recovery of cane area after
  price: [42.5, 43.0, 44.0],      // ex-mill Rs45-46/kg in Aug-2026, expected to ease once crushing starts (call); Q1FY27 Rs40.02
  alc: [1600, 1650, 1700],        // 582 KLPD (~18 cr litres a year at full use); Q1FY27 380 lakh litres
  alcP: [65.0, 66.0, 67.0],       // Q1FY27 Rs63.49 (Rs67.59): lower ENA/ethanol prices; no ethanol price rise assumed for ESY 2026-27
  tariff: [4.65, 4.65, 4.65],     // Q1FY27 exports at Rs4.89/unit; FY26 average Rs4.43
  frpStep: [-29, -40, -40],       // FRP Rs3,550 -> 3,650/t for SY26-27 (+Rs100) on ~75% of the FY27 crush; +Rs100/t a year after on the full crush
  fixed: [30, 15, 0],             // cash fixed costs Rs70.1 cr in Q1FY27 vs Rs78.6 cr (call), VSS at one plant, jaggery plant (Q3FY27)
  q1Miss: [-19, 0, 0],            // Q1FY27 sugar+cogen+distillery EBITDA ~-25 vs ~-6 a year earlier (low TN recovery, costlier special-season cane)
};
function sugarBuild() {
  const out = []; let e = B.ebitda, pPrev = B.price, alcPrev = B.alc, alcPPrev = B.alcP, crPrev = B.crush;
  for (let i = 0; i < 3; i++) {
    const soldLmt = B.sugarSoldLmt * D.crush[i] / B.crush;
    const dPrice = (D.price[i] - pPrev) * soldLmt * 10;                  // Rs/kg x lakh t x 10 = Rs cr
    const dAlcP = (D.alcP[i] - alcPPrev) * D.alc[i] / 100;               // Rs/litre x lakh litres / 100 = Rs cr
    const dAlcV = (D.alc[i] - alcPrev) * 15 / 100;                       // ~Rs15/litre contribution on extra volume
    const dCrush = (D.crush[i] - crPrev) * 30;                           // ~Rs300/t contribution (sugar + power + molasses) per extra lakh t
    const dTariff = i === 0 ? (D.tariff[0] - B.tariff) * 180 / 10 * 2 : 0; // ~360 lakh units exported a year
    e = e + dPrice + dAlcP + dAlcV + dCrush + dTariff + D.frpStep[i] + D.fixed[i] + D.q1Miss[i];
    const sugarExt = B.sugarExt * D.price[i] / B.price * D.crush[i] / B.crush;
    const distExt = B.distExt * D.alc[i] / B.alc * D.alcP[i] / B.alcP;
    const cogenExt = B.cogenExt * D.crush[i] / B.crush * D.tariff[i] / B.tariff;
    const rev = sugarExt + distExt + cogenExt;
    out.push({ fy: YRS[i], rev, e, margin: e / rev * 100, sugarExt, distExt, cogenExt, dPrice, dAlcP, dAlcV, dCrush, dTariff, frp: D.frpStep[i], fixed: D.fixed[i], q1Miss: D.q1Miss[i], soldLmt });
    pPrev = D.price[i]; alcPrev = D.alc[i]; alcPPrev = D.alcP[i]; crPrev = D.crush[i];
  }
  return out;
}
const SUGAR = sugarBuild();
// Consumer products: Q1FY27 revenue Rs94 cr (Rs188 cr), result -Rs12 cr (-Rs17 cr) after exiting low-margin commodity
// sugar retail; management targets quarterly breakeven in 4-5 quarters (Q1FY27 call). FY26: Rs607 cr, -Rs108.5 cr.
const CPD = [{ rev: 420, e: -40 }, { rev: 480, e: -10 }, { rev: 550, e: 10 }];
// Residual (oth): nutraceuticals (Q1FY27 consolidated Rs61 cr; steady-state EBITDA margin 12-15%, call) less EID
// corporate costs (~Rs42 cr in FY26: standalone operating profit less segment EBITDA) ; refinery closed 31-Mar-2026.
// Q1FY27 residual EBITDA +Rs31 cr (PSRIPL wind-down sales); revenue = consolidated nutraceuticals.
const OTH = [{ rev: 240, e: 20 }, { rev: 265, e: -12 }, { rev: 290, e: -9 }];
// Outside Coromandel, below EBITDA (Q1FY27: EID less Coromandel depreciation Rs40 cr, interest Rs23 cr).
const NONCIL = {
  dep: [165, 170, 175],   // FY26 Rs229 cr incl. PSRIPL; standalone Q1FY27 Rs40 cr after the Rs138 cr PPE impairment
  int: [90, 82, 80],      // standalone debt ~Rs1,130 cr at Jun-26 (call) at the 6.42% average cost (AR FY26) + US Nutraceuticals
  oi: [45, 47, 49],       // AR FY26 note 28: rent Rs24.25 cr, services Rs9.02 cr, grants Rs6.24 cr, bank interest Rs8.73 cr, FVTOCI dividends Rs2.56 cr; land gains not repeated
  capex: [110, 110, 110], // standalone capex FY26 Rs78.5 cr, FY25 Rs416.5 cr (distillery expansion); jaggery plant in FY27
  tax: [0, 0, 0],         // standalone tax losses (FY25-26 losses Rs1,136 cr before tax) shelter the small profits
};
function pnl() {
  return YRS.map((fy, i) => {
    const eb = SUGAR[i].e + CPD[i].e + OTH[i].e;
    const pbt = eb - NONCIL.dep[i] - NONCIL.int[i] + NONCIL.oi[i];
    const pat = pbt - Math.max(0, pbt) * NONCIL.tax[i];
    const cilShare = STAKE * CIL.pat[i];
    return { fy, nonCilEbitda: eb, nonCilPbt: pbt, nonCilPat: pat, cilPat: CIL.pat[i], cilShare, patAttr: cilShare + pat,
      oi: CIL.otherIncome[i] + NONCIL.oi[i], int: CIL.interest[i] + NONCIL.int[i], dep: CIL.dep[i] + NONCIL.dep[i], capex: CIL.capex[i] + NONCIL.capex[i] };
  });
}
// Coromandel dividends received by EID's standalone books (eliminated in the consolidated accounts): FY26 Rs297.8 cr
// = FY25 final Rs6 + FY26 interim Rs12 on 16.55 cr shares; FY26 final Rs2 (Rs32.79 cr, AR note 62) arrives in FY27.
// Later years: our Coromandel DPS, interim = 12/14 of the year's dividend (FY26 pattern), final the year after.
function cilDividends() {
  const sh = 16.395558, k = 12 / 14, dps = CIL.dps;
  return YRS.map((fy, i) => { const fin = i === 0 ? 2 : dps[i - 1] * (1 - k), int = dps[i] * k; return { fy, fin, int, dps: fin + int, cr: (fin + int) * sh }; });
}
module.exports = { YRS, STAKE, B, D, SUGAR, CPD, OTH, NONCIL, CIL, pnl, cilDividends, r1 };
if (require.main === module) {
  for (const s of SUGAR) console.log(s.fy, 'rev', r1(s.rev), 'e', r1(s.e), 'm', r1(s.margin), 'dP', r1(s.dPrice), 'dAlcP', r1(s.dAlcP), 'dAlcV', r1(s.dAlcV), 'dCr', r1(s.dCrush), 'dT', r1(s.dTariff));
  for (const p of pnl()) console.log(p.fy, Object.entries(p).slice(1).map(([k, v]) => `${k} ${r1(v)}`).join(' '));
  for (const d of cilDividends()) console.log(d.fy, r1(d.dps), r1(d.cr));
}
