// Bajaj Finserv report, part B-3: holding companies as an "industry", the tailwind test, one chapter per block of value.
const X = require('./BAJAJFINSV.ctx');
const { C, D, n0, n1, price, sh, ps, pBaf, pGen, pLife, pIns, ltv, tpAt, now, derived, X0, chg, up, GEN100, LIFE100, DIVG, pbG, pev, IM } = X;
const Q1 = C.q1fy27, F6 = C.fy26, BFL_T = 1150, IV = D.street.insurerValues100;
const per10 = pBaf.value * 0.1 * (1 - derived.base / 100) / sh;

const industry = {
  id: 'industry', nav: 'Holding companies', kicker: 'Industry', title: 'Financial holding companies: why Bajaj Finserv trades below what it owns',
  blocks: [
    { p: 'A holding company owns shares in other companies. Its own shareholders cannot reach those shares or force a payout, so the market usually prices it below the value of what it owns. The usual reasons: no control for minorities, little of the dividends passed on, tax if the shares were ever sold, and the risk that cash is used for the group rather than returned. Bajaj Finserv adds two of its own: the insurers have no market price, and the new businesses still lose money and need capital.' },
    { p: 'Brokers who cover Bajaj Finserv apply a 15-20% holding-company discount, smaller than for most Indian holdcos, because Bajaj Finserv is the group\'s operating platform for financial services, not just a passive owner. Its own history agrees: from 2021 to mid-2025 the discount sat mostly between 8% and 20%. Our Bajaj Holdings report, one layer up, uses a 54% discount for a passive holdco.' },
    { callout: '**What this means here:** Bajaj Finserv is a low-discount holdco by Indian standards. The question is whether the recent widening to about 32% is a passing dislocation (Bajaj Finance\'s regulatory and capital news, the Allianz exit) or a new normal.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the sector tailwinds reach Bajaj Finserv\'s shareholders? Through Bajaj Finance\'s price, yes; through cash, hardly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach Bajaj Finserv?', 'Evidence'], wide: [2], rows: [
      ['Consumer-credit growth (Bajaj Finance)', '**Yes, through the share price**', `AUM +${Q1.baf.aumGrowth}% in Q1FY27. Each 10% move in Bajaj Finance moves our target by about ₹${n0(per10)} a share`],
      ['Insurance penetration (life and general)', 'Yes, but slowly and without a price', `Bajaj Life VNB +87% in Q1FY27; Bajaj General GWP +${Q1.general.gwpGrowth}%. Value marked once a year by Bajaj Holdings`],
      ['Group dividends', 'Kept in the group', 'FY26 dividend ₹1.50 a share (₹240 cr) against ₹9,801 cr of profit'],
      ['Regulation (RBI, IRDAI)', 'Cuts both ways', 'RBI revolving-credit draft (Aug-2026) hit Bajaj Finance; GST exemption on life policies hit Bajaj Life\'s profit'],
    ], source: 'Q1FY27 presentation; FY26 annual report; our published Bajaj Finance report' } },
    { callout: '**Verdict:** the growth in Indian consumer credit and insurance reaches Bajaj Finserv almost entirely through Bajaj Finance\'s share price and the insurers\' value. Little reaches shareholders as cash, which is one reason for the discount.' },
  ],
};

const lending = {
  id: 'stakes', nav: 'Bajaj Finance stake', kicker: 'Holding 1', title: `Bajaj Finance: ${Math.round(pBaf.value / ltv * 100)}% of the value, and we rate it BUY`,
  blocks: [
    { p: `Bajaj Finserv owns ${n0(C.stakes.bajajFinance.shares)} Bajaj Finance shares (${C.stakes.bajajFinance.pct.jun26}%), worth ₹${n0(pBaf.value)} cr at the 30-Sep-2026 close of ₹${n1(X0.BAJFINANCE)}: ₹${n0(ps(pBaf.value))} for each Bajaj Finserv share, more than the Bajaj Finserv share price itself (₹${n0(price)}). We rate Bajaj Finance BUY with a ₹${n0(BFL_T)} target: AUM growing 22-25%, ROE about 20%, credit costs easing. In Q1FY27 its profit rose ${n0((Q1.baf.pat / Q1.baf.patPrev - 1) * 100)}% to ₹${n0(Q1.baf.pat)} cr; gross NPA ${Q1.baf.gnpa}%.` },
    { p: '**Two risks were live on 30-Sep-2026.** RBI\'s draft rule (6-Aug-2026) would stop NBFCs offering revolving credit; brokers put Bajaj Finance\'s flexi loans at 13-15% of AUM. And on 24-Sep-2026 Bajaj Finance called a board meeting to consider raising equity; Jefferies guessed about ₹15,000 cr. If Bajaj Finserv does not take part, its stake falls (about 1.3 points for every ₹15,000 cr raised from others, at the 30-Sep price; our estimate). If it does, it needs cash it does not have (surplus funds ₹3,321 cr), unless the insurers pay more dividends.' },
    { exhibit: { type: 'table', title: `Bajaj Finserv value at different Bajaj Finance prices (discount ${derived.base}%)`, head: ['Case', 'Bajaj Finance (₹)', 'Bajaj Finserv value (₹)', 'vs price'], rows: [
      ['30-Sep-2026 close', n1(X0.BAJFINANCE), n0(tpAt()), chg(up(tpAt()))],
      ['At our ₹1,150 Bajaj Finance target', n0(BFL_T), n0(tpAt({ bf: BFL_T })), chg(up(tpAt({ bf: BFL_T })))],
      ['10% higher', n1(X0.BAJFINANCE * 1.1), n0(tpAt({ bf: X0.BAJFINANCE * 1.1 })), chg(up(tpAt({ bf: X0.BAJFINANCE * 1.1 })))],
      ['10% lower', n1(X0.BAJFINANCE * 0.9), n0(tpAt({ bf: X0.BAJFINANCE * 0.9 })), chg(up(tpAt({ bf: X0.BAJFINANCE * 0.9 })))],
      ['20% lower', n1(X0.BAJFINANCE * 0.8), n0(tpAt({ bf: X0.BAJFINANCE * 0.8 })), chg(up(tpAt({ bf: X0.BAJFINANCE * 0.8 })))],
    ], source: 'GAM Research; other holdings at base values' } },
    { callout: `**Our house rule values listed stakes at market, not at a broker multiple.** The street values Bajaj Finance at 3.9-4.8x FY28E book, about ₹1,300 a share, well above the ₹${n1(X0.BAJFINANCE)} close; that, more than the discount, is why its targets (₹2,350-2,490) sit above ours.` },
  ],
};

const insurers = {
  id: 'insurers', nav: 'Insurers and the rest', kicker: 'Holding 2', title: `The insurers and the rest: ₹${n0(pIns.value + X.pNoa.value)} cr, none of it with a market price`,
  blocks: [
    { exhibit: { type: 'table', title: 'The two insurers (₹ crore)', head: ['', 'Bajaj General', 'Bajaj Life'], rows: [
      ['FY26 premiums (GWP)', n0(F6.generalGwp), n0(F6.lifeGwp)], ['FY26 profit after tax (statutory)', n0(F6.generalPat), n0(F6.lifePat)], ['Ind AS net assets, Mar-26', n0(IM.generalNetAssetsIndAs.FY26), n0(IM.lifeNetAssetsIndAs.FY26)], ['Embedded value, Mar-26', '—', n0(IM.lifeEV.FY26)],
      ['Allianz deal, 100% (agreed Mar-2025)', '53,000', '40,000'], ['Brokers, 100% (median, Aug-2026)', n0(IV.general.median), n0(IV.life.median)],
      { hl: true, cells: ['**Audited fair value, 100% (Mar-2026; our base)**', `**${n0(GEN100)}**`, `**${n0(LIFE100)}**`] }, ['Implied multiple', `${n1(pbG)}x net assets; ${n1(GEN100 / F6.generalPat)}x FY26 profit`, `${n1(pev)}x embedded value`],
      ['Bajaj Finserv\'s 77.33%', n0(pGen.value) + ' (after the ₹1,925 cr dividend)', n0(pLife.value)],
    ], source: 'FY25 and FY26 annual reports (MD&A, note 49); Bajaj Holdings FY26 annual report (fair value of its 18.10%, level 3); Motilal Oswal, ICICI Direct, Emkay notes of 1-Aug-2026' } },
    { p: `We take the value Bajaj Holdings\' auditors accepted for its 18.10% of each insurer at 31-Mar-2026, scaled up, because our Bajaj Holdings report uses it and the two reports must agree. It is ${n0((GEN100 + LIFE100) / 93000 * 100 - 100)}% above the Allianz deal price agreed a year earlier and ${n0((GEN100 + LIFE100) / (IV.general.median + IV.life.median) * 100 - 100)}% above the brokers\' median. **At the brokers\' values our target would be ₹${n0(tpAt() - tpAt({ gen: IV.general.median, life: IV.life.median }))} lower; at the Allianz deal price, ₹${n0(tpAt() - tpAt({ gen: 53000, life: 40000 }))} lower.**` },
    { p: `**Q1FY27.** Bajaj General: GWP +${Q1.general.gwpGrowth}%, combined ratio ${Q1.general.combinedRatio}% (fire and government health), profit ₹${Q1.general.pat} cr against ₹${Q1.general.patPrev} cr, solvency ${Q1.general.solvency}% after paying ₹1,925 cr of dividends. Bajaj Life: GWP +${Q1.life.gwpGrowth}%, VNB ₹${Q1.life.vnb} cr (margin ${Q1.life.vnbMargin}%), solvency ${Q1.life.solvency}%. **The rest** (Health, Direct, the AMC with ₹${n0(Q1.emerging.amcAum)} cr of assets, Alternates) lost about ₹120 cr in the quarter; we carry them at cost inside the holding company\'s net assets (₹${n0(X.pNoa.value)} cr), where brokers put ₹1,900-15,700 cr.` },
  ],
};
module.exports = { industry, tailwind, lending, insurers };
