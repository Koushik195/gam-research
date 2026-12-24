// Part 2 of the RPOWER Q2FY27 update: verdict, view, valuation, risks; writes updates/Q2FY27.json.
const fs = require('fs');
const path = require('path');
const { M, V, SC, F, prev, act, est, ly, results, ops, quotes, estimates, SRC, DATE, RD, r1, n0, mg } = require('./RPOWER.update-Q2FY27.js');

const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const sotp = V.sotp || M.forecast.sotp, pw = sotp.parts[0], nd = sotp.parts[1];
const pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => r1((estimates.rows[3].neu[i] / estimates.rows[3].old[i] - 1) * 100);
const ech = i => r1((estimates.rows[1].neu[i] / estimates.rows[1].old[i] - 1) * 100);
const out = {
  symbol: 'RPOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Fuel squeeze deepens: EBITDA 10% below our path, debt falls faster. Estimates cut, target to ₹' + n0(V.tp) + ', BUY on valuation',
  verdict: `A miss at the operating line: EBITDA ₹${n0(act.ebitda)} cr was ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% below our path and the ₹30 cr PAT rests on a deferred-tax credit. We cut FY27-29E EBITDA by ${Math.abs(ech(2))}-${Math.abs(ech(0))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${M.price.last.toFixed(2)} the stock offers ${Math.round(V.upside)}% upside: ${rating}, with governance risk still the reason it trades where it does.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−7.3% YoY, −6.5% QoQ; our path ₹${n0(est.rev)} cr) while fuel cost rose 1.4% YoY to 54.7% of revenue (Q2FY26 50.0%). EBITDA ₹${n0(act.ebitda)} cr (−17% YoY), margin ${mg(act).toFixed(1)}% vs our ${mg(est).toFixed(1)}% and 31.3% a year ago. Generation is not disclosed, so we cannot say how much is Rosa dispatch versus tariff.`,
    `Below EBITDA: other income fell to ₹60 cr (Q1 ₹147 cr), finance cost was flat at ₹388 cr, and PBT before exceptional items was a ₹5.9 cr loss (our path +₹${n0(est.pbt)} cr). Reported PAT ₹30.1 cr (−66% YoY) after a ₹25.3 cr loan-prepayment charge and a ₹61.3 cr net tax credit.`,
    'The balance sheet improved: borrowings fell ₹1,010 cr in H1 to ₹13,802 cr (Rosa prepaid a loan) and net debt to ~₹12,200 cr. But UPPCL deducted ₹157.6 cr from Rosa\'s bills (disputed, carried as a receivable), and the ED has now also attached the parent\'s shares in Sasan Power, its crown asset.',
    `What changed: two quarters of a ~28% margin say the fuel squeeze is not passing through. We cut FY27E margin to 28.5% and FY28-29E to 29% (from 30%), revenue by ~2.7%, other income by ₹30 cr a year; lower interest offsets part. EPS falls ${Math.abs(chg(0))}% / ${Math.abs(chg(1))}% / ${Math.abs(chg(2))}% for FY27-29E. The 13.5x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was simple: Sasan and Rosa are steady, contracted coal plants, the debt amortises, and the equity is priced for a governance discount that the cash flows do not need. Q2 dents the first leg. Revenue fell 7% YoY with fuel cost up, so the margin slipped to 28.0%, against 31.0% in FY26. Without generation data we read it as weaker Rosa dispatch or tariff (UP\'s merit order in a wet monsoon quarter) rather than Sasan, whose tariff is mostly fixed; the UPPCL deduction is not in revenue, so it is a cash, not an earnings, issue for now.',
    'The second leg held up better than we modelled: borrowings fell ₹1,010 cr in six months, faster than the amortisation behind our finance-cost path, and Rosa paid to prepay debt, which tells us its cash generation and refinancing access are intact. We now model finance cost of ₹1,515 / 1,390 / 1,290 cr for FY27-29E (was 1,540 / 1,450 / 1,360).',
    'The third leg, governance, got worse. The review report shows that in H1 and after the quarter-end the ED provisionally attached the parent\'s investment in Sasan Power, bank balances and inter-company receivables; in H1 the EOW filed a chargesheet in the SECI bank-guarantee case and the CBI searched the registered office. Management says operations are unaffected, and so far that is what the numbers show; but an attachment of Sasan\'s shares bears directly on the equity holder\'s claim, which is why our bear case is far below the base.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${pw.mult}x Sep-28E EBITDA ₹${n0(pw.metric)} cr = EV ₹${n0(pw.value)} cr`, Math.round(pw.perShare)],
      ['Less net debt at Sep-27E', `₹${n0(-nd.value)} cr (model forecast)`, Math.round(nd.perShare)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 13.5x one-year-forward EV/EBITDA on Sep-28E (the stock's own median since 2021, adjusted for the power sector's move), less net debt at Sep-27E. Lower EBITDA cuts EV by ~₹1,900 cr and lower cash flow adds ~₹160 cr to Sep-27E net debt (the model rolls forward from the March-26 balance sheet, so H1's faster repayment is not yet credited), so the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 13-Nov-2026 close of ₹${M.price.last.toFixed(2)}. The cross-checks are much lower (P/B ₹${n0(pb.value)}, DCF ₹${n0(dcf.value)}), as at initiation: the equity is a thin slice of a highly levered EV, so the rating is a call that the market's governance discount narrows, and position size should reflect that.`,
    scen: [['Bear', SC.bear.tp, '12.5x: fuel costs outrun tariffs, Rosa backed down, enforcement actions bite on funding'], ['Base', V.tp, '13.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '16x: margin back to 31-32%, SECI project funded, Samalkot/CSP debts settled']],
  },
  risks: [
    'Enforcement: ED attachments now include the parent\'s shares in Sasan Power; EOW chargesheet and arrests in the SECI bank-guarantee case; CBI and SEBI forensic-audit outcomes.',
    'Rosa: UPPCL\'s ₹157.6 cr deduction may not be recovered; UP\'s merit order may back down the plant further.',
    'Fuel cost: a further rise in coal and mining costs without tariff pass-through (each 1 pt of margin ≈ ₹75 cr of EBITDA, ~₹2.4 a share at 13.5x).',
    'Going concern at RSTEPL (CSP) and Samalkot; the defaulted loans keep accruing interest and sit inside our net debt.',
    'Upside risk: funded SECI/SJVN solar-plus-storage projects are not in our numbers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results filing and limited-review reports, results-day news, and the 13-Nov closing price (Screener.in). Reliance Power held no earnings call and no broker covers the stock.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RPOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${Math.round(act.ebitda)}, est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
