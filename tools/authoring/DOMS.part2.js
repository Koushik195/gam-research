// DOMS report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./DOMS.ctx');
const { C, D, A, F, n0, n1, pc, FY26, FY25, Q1, DI, CAP, FI, G, P, shortName, b, ROOT, fs, path, rup } = X;
const CATN = { scholastic: 'Scholastic stationery (pencils, erasers, sharpeners, geometry boxes)', art: 'Scholastic art (crayons, sketch pens, colour pencils, paints)', office: 'Office supplies (pens, markers, adhesives, stamp pads)', kits: 'Kits & combos', hygiene: 'Hygiene (Uniclan diapers, wipes)', paper: 'Paper stationery (notebooks, drawing books)', hobby: 'Hobby & craft', fineArt: 'Fine art', bts: 'Back to school (bags, bottles)', others: 'Others' };
const catKeys = Object.keys(CATN), gps = FY26.gps;
const PEERS5 = ['DOMS', 'FLAIR', 'LINC', 'KOKUYOCMLN', 'NAVNETEDUL'];
const plOf = s => { const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).tables['profit-loss']; const g = (row, p) => S.rows[row][S.periods.findIndex(x => x.startsWith(p))]; return { s24: g('Sales', 'Mar 2024'), s25: g('Sales', 'Mar 2025'), s26: g('Sales', 'Mar 2026'), opm26: g('OPM %', 'Mar 2026') }; };
const PH = Object.fromEntries(PEERS5.map(s => [s, plOf(s)]));
const g2 = s => (PH[s].s26 / PH[s].s24 - 1) * 100, g1 = s => (PH[s].s26 / PH[s].s25 - 1) * 100;

const business = {
  id: 'business', nav: 'What DOMS does', kicker: 'The business', title: `What DOMS does: makes and sells ${DI.skus.toLocaleString('en-IN')} kinds of school and office stationery across nine categories, mostly under one brand, through ${DI.distributors.toLocaleString('en-IN')} distributors to ~1.45 lakh shops; 12% is exported, a third of that to F.I.L.A.`,
  blocks: [
    { p: `DOMS Industries is a kid-centric stationery and art-materials maker from Umbergaon, Gujarat. It sells pencils, erasers, sharpeners and geometry boxes (scholastic stationery, ${n1(FY26.categories.scholastic / gps * 100)}% of FY26 gross product sales), crayons, sketch pens, colour pencils and paints (scholastic art, ${n1(FY26.categories.art / gps * 100)}%), pens, markers and adhesives (office supplies, ${n1(FY26.categories.office / gps * 100)}%), kits and combos, notebooks, hobby and craft and fine-art products, school bags and, through 51.77%-owned Uniclan, baby diapers and wipes (${n1(FY26.categories.hygiene / gps * 100)}%). About 80% of sales carry the DOMS brand; the rest are C3, Amariz, Fixy Fix, Clapjoy, Wowper (diapers) and, from July 2026, Reynolds. Most products sell at ₹5-10 a piece or ₹30-60 a pack. **How it makes them:** ${CAP.facilities} manufacturing facilities with ~${CAP.operatingAreaMnSqft} mn sq ft of operating area on ~55 acres across five locations, and almost everything is made in-house: wood slats are seasoned and cut into pencils, sketch-pen caps, barrels, ink, reservoirs and packaging (tins via Micro Wood) are produced on site. **How it sells:** ${Q1.channel.generalTrade}% through general trade (${DI.superStockists}+ super-stockists, ${DI.distributors.toLocaleString('en-IN')}+ distributors, ~1.45 lakh retail outlets, ${DI.salesPeople.toLocaleString('en-IN')}+ sales staff), ${Q1.channel.modernTrade}% modern trade, e-commerce and quick commerce, ${Q1.channel.exports}% exports to 55+ countries (${Q1.channel.filaExports}% of sales to the F.I.L.A. group, ${Q1.channel.thirdPartyExports}% to others) and ${Q1.channel.others}% institutional and other (Q1FY27 mix).` },
    { pair: [
      { type: 'hbar', title: `FY26 gross product sales by category: ₹${n0(gps)} cr`, unit: '₹ crore, before trade schemes (revenue ₹2,326 cr)', x: catKeys.map(k => CATN[k].split(' (')[0]), series: [{ name: 'FY26', values: catKeys.map(k => Math.round(FY26.categories[k])), fmt: 'num' }], labels: 'all', source: 'AR FY26 Board\'s report' },
      { type: 'column', title: 'Channels, Q1FY27: general trade is 77% of sales', unit: '% of gross product sales', x: ['General trade', 'Modern trade, e-com, quick com', 'Exports: F.I.L.A.', 'Exports: others', 'Others'], series: [{ name: 'Share', values: [Q1.channel.generalTrade, Q1.channel.modernTrade, Q1.channel.filaExports, Q1.channel.thirdPartyExports, Q1.channel.others], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p22' },
    ] },
    { exhibit: { type: 'table', title: 'The group: DOMS and its subsidiaries (FY26)', head: ['Company', 'Stake', 'Business', 'Revenue (₹ cr)', 'Operating profit (₹ cr)', 'Since'], wide: [2], rows: [
      ['DOMS Industries (standalone)', '–', 'Stationery and art materials', n0(2049.6), n0(351.0), '2006'],
      ...C.subsidiaries.map(s => [s.name, `${s.stake}%`, s.business, s.rev26 != null ? n1(s.rev26) : '–', s.op26 != null ? n1(s.op26) : '–', s.from ? s.from.slice(0, 4) : '–']),
      { hl: true, cells: ['**Consolidated**', '', '', `**${n0(FY26.revenue)}**`, `**${n0(FY26.ebitda)}**`, ''] },
    ], source: 'AR FY26 Board\'s report (subsidiary performance; standalone revenue ₹2,049.6 cr, EBITDA ₹351.0 cr); note 43' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a 1973 Umbergaon pencil workshop, a 2012 tie-up with F.I.L.A. that brought know-how and export markets, a 2023 IPO, then five small acquisitions to widen the basket',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['Year', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.history.map(([y, e]) => [y, e, { '2012': 'F.I.L.A. becomes co-promoter: product know-how, exports to its group (₹176 cr in FY26)', '2023': 'IPO: ₹1,200 cr issue at ₹790, ₹335 cr net to the company; listed at ₹1,400 (+77%)', '2024': 'Hygiene segment created: ₹112 cr of revenue in FY25, ₹203 cr in FY26, at 8-9% margin', '2025': 'Pioneer (₹169 cr revenue) to 64%; more paper capacity in East India', '2026': 'Reynolds: ~₹130-140 cr of sales under Newell, for US$3.7 mn plus stock; F.I.L.A. down to 19%' }[y] || '–']),
    ], source: 'Q1FY27 presentation p14; AR FY26; IPO documents summarised by Chittorgarh and 5paisa' } },
    { p: `**Corporate actions since listing:** no bonus, split or buy-back; 1,100 ESOP shares allotted in FY26; ${n0(C.shares.mar26)} shares at Mar-26 (face value ₹10). F.I.L.A. sold 4.57% around December 2024-January 2025 and 7.00% (42,48,184 shares at ~₹2,200, ₹935 cr) on 17-Jun-2026; promoter holding fell from 74.95% to ${n1(G.promoterPctJun26)}%. Dividends: ₹3.15 a share for FY25 and ₹${FY26.dps} for FY26 (record date 27-Aug-2026). The share counts, prices and EPS in this report are all on the same basis (no adjustments needed).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a large, fragmented market where branded players are taking share from unorganised makers and imports; among listed peers DOMS grows fastest and earns the best margin',
  blocks: [
    { p: `The company puts India's stationery market at ~US$${D.industry.marketUsdBn2026} bn in 2026 (an industry estimate it cites; paper products are the largest part). It is fragmented: branded makers (DOMS; Hindustan Pencils' Nataraj and Apsara, unlisted; Kokuyo Camlin; Flair; Linc; Cello) compete with small local workshops and imports from China and Vietnam. Three things favour the organised players: **(1) GST.** The September 2025 rationalisation exempted pencils, sharpeners, erasers and exercise books, narrowing the price gap that unorganised supply enjoyed. **(2) Imports got dearer** as the rupee weakened against the yuan (~20%, an analyst's figure on the Q4FY26 call); management says this lets an aggressive-pricing brand discourage imports. **(3) Cost shocks:** when raw materials jump, small makers cannot absorb them; DOMS's stated policy is to raise prices less than costs to squeeze them (it did so in FY23 and again in 2026). A broker channel check (Nirmal Bang, April 2026) found DOMS at ~30% of pencils, legacy brands losing share and DOMS short of capacity. The store universe is 3.0-3.5 lakh stationery outlets, of which ~2.25 lakh can be served directly; DOMS reaches ~1.45 lakh.` },
    { exhibit: { type: 'table', title: 'Listed stationery peers (consolidated where available; FY26)', head: ['Company', 'Revenue FY26 (₹ cr)', 'Growth FY26', 'Two-year growth', 'Operating margin FY26', 'P/E at 30-Sep (x)', 'Note'], wide: [6], rows: PEERS5.map(s => [shortName(s), n0(PH[s].s26), pc(g1(s)), pc(g2(s)), `${PH[s].opm26}%`, n1(P[s].pe), rup(D.peers.notes[s])]), source: 'Screener.in (Kokuyo Camlin standalone); asof-peers.js at the NSE close' } },
    { callout: `**So what:** DOMS is the scale player in a market where the others are not growing. Over two years its revenue rose ${pc(g2('DOMS'))}; Flair ${pc(g2('FLAIR'))}, Linc ${pc(g2('LINC'))}, Kokuyo Camlin ${pc(g2('KOKUYOCMLN'))} and Navneet ${pc(g2('NAVNETEDUL'))}. Its operating margin (${PH.DOMS.opm26}%) is in line with Flair's and well above Linc's and Camlin's. The market prices that gap: DOMS trades at ${n1(P.DOMS.pe)}x trailing earnings, the other four at ${n1(P.LINC.pe)}-${n1(P.KOKUYOCMLN.pe)}x.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach DOMS? Yes, but the real driver is share gain and capacity, not market growth: DOMS grew 22% in FY26 while listed peers grew 0-16%',
  blocks: [
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Tailwind', 'Does it reach DOMS?', 'Evidence'], wide: [2], rows: [
      ['Shift from unorganised to branded', 'Yes', 'GST exemption on pencils, erasers, sharpeners and notebooks; DOMS ~30% of pencils and gaining (channel check); price restraint in cost spikes'],
      ['Premiumisation (better pens, art sets, kits)', 'Yes', `Office supplies +59% and kits +32% in FY26; Reynolds adds the ₹10-100 pen range; SKUs 3,800 → 4,800 in ~2.5 years`],
      ['Exports and the F.I.L.A. network', 'Partly', `Exports ~12% of sales; sales to F.I.L.A. ₹${n0(FI.salesToFilaFy26)} cr in FY26 vs ₹${n0(FI.salesToFilaFy25)} cr (flat for 2-3 years: US tariffs, weak Europe); flat in Q1FY27`],
      ['Modern trade, e-commerce, quick commerce', 'Small so far', `${Q1.channel.modernTrade}% of sales; growth led by baby hygiene (Q1 call)`],
      ['School enrolment and education spending', 'Neutral', 'Demand is steady and back-to-school seasonal; we see no evidence that market volume growth, rather than share, drives DOMS'],
      ['Lower crude prices', 'Against us now', '~70% of inputs crude-linked; the 2026 West Asia shock reversed the FY23-25 tailwind'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; Nirmal Bang (Apr-2026, via Business Today); GAM' } },
    { callout: '**Verdict:** the tailwinds are real but slow; DOMS\'s growth has come from taking share with new capacity and new products. That makes growth more controllable (it depends on DOMS building plants and launching SKUs, which it has done well) and more capital-hungry (it depends on capex). If capacity slips, so does growth: FY26\'s 3% growth in scholastic stationery, where capacity was full, is the proof.' },
  ],
};

module.exports = { business, history, industry, tailwind };
