// Mindspace REIT: writes the derived drivers into assumptions.json (dist growth, payout, P/DPU multiples) and the
// reasons for each driver. Run after a model build, then rebuild: node tools/authoring/MINDSPACE.sync.js && node src/model.js MINDSPACE
const X = require('./MINDSPACE.ctx');
const { fs, path, RD, n0, n1, n2, bridge, growWant, payoutWant, OWN, PEERS, sectorMv, MULT, FY26B, Q1B } = X;
const P = path.join(RD, 'assumptions.json');
const J = JSON.parse(fs.readFileSync(P, 'utf8'));
const [port, dist] = J.segments;
const b = bridge, dp = b.map(x => n2(x.dpu)).join(' / ');

dist.growth = growWant;
J.payout = payoutWant;
const part = J.valuation.parts[0];
part.multiple = { base: MULT.base, bull: MULT.bull, bear: MULT.bear };

port._why = 'FY27E +23.8%: a full year of the two Chennai parks bought in Q1 (Commerzone Pallikaranai 2.6 msf; One Radial 2.6 msf) and the sponsor assets bought in Jan-2026, on top of Q1FY27 revenue of Rs946 cr (Screener; Rs3,784 cr annualised, with the Chennai parks in for only part of the quarter). FY28E +14.6% and FY29E +11.4%: 4.7 msf of FY27 deliveries leasing up, the 1.45 msf of vacant Chennai space filling (management: by Mar-2027) and leases re-priced at expiry (in-place rent Rs81 vs market Rs96.8 psf pm; Hyderabad 39.7% below market).';
port._marginWhy = 'EBITDA margin 75.8% in FY26 and 75.5% in Q1FY27 (Screener). 75.5% in FY27E (the Chennai parks, 55% economically occupied, carry full costs), then 76.5% / 77% as occupancy rises from 90.7% committed towards management\'s ~97% and as the low-margin power and facility-management income shrinks in the mix.';
dist._why = `Built, not assumed: EBITDA less cash tax, interest and minorities' share plus NDCF working-capital and other adjustments (MINDSPACE.ctx.js). Distributions Rs${b.map(x => n0(x.dist)).join(' / ')} cr; DPU Rs${dp} on 66.20 cr units. FY26 calibration: our bridge leaves Rs${n1(FY26B.other)} cr unexplained against Rs1,516 cr distributed (4%); Q1FY27 Rs${n1(Q1B.other)} cr against Rs441.5 cr. Management distributes 96-97% of NDCF.`;
J.reit._why = 'Cash tax 12.5% / 11.5% / 11% of EBITDA (13.8% in FY26, 12.5% in Q1FY27): SPVs move from the 35% bracket to 28.6% under the amended law (CFO, Q1FY27 call; not yet quantified, so we take only part). Working-capital and other NDCF adjustments 11% / 9% / 7% of EBITDA (12.1% in FY26 and 11.7% in Q1FY27 of Screener EBITDA, counting the gap between Screener and company EBITDA; tapered because not all of these items recur). Minorities Rs50 / 70 / 90 cr: 49% of One Radial\'s cash flow as it leases up. Units 66,19,93,482 (30-Jun-2026), held flat.';
J._capexWhy = 'FY27E Rs5,300 cr: the two Chennai acquisitions closed in Q1 (net debt rose Rs3,832 cr in the quarter after the May-2026 unit issue) plus about Rs1,700 cr of construction. FY28E-FY29E Rs1,700 / 1,600 cr: the balance of Rs5,415 cr of approved capex on 10.2 msf under construction and future (Q1FY27 presentation). No further acquisitions assumed.';
J._depWhy = 'Depreciation at 1.67% of gross block, the FY26 rate on average gross block (Rs479 cr on Rs28,652 cr, Screener): investment property depreciated over long lives.';
J._otherTreasuryWhy = 'Minorities treated as debt in the DCF: Rs750 cr at book (Mar-2026) plus our estimate of 49% of One Radial\'s equity, Rs870 cr (49% x (Rs3,000 cr price for 100% - Rs1,223 cr Radial debt)); the price split was not disclosed.';
J._otherIncomeWhy = 'Interest on deposits and investments; Rs50 cr in FY26 net of fair-value items. Rs100 / 90 / 90 cr on lower cash after the acquisitions.';
J._interestWhy = 'Gross debt Rs17,644 cr at 7.42% (Jun-2026) is Rs1,309 cr a year; less interest capitalised on construction (CFO: about half the year on assets delivered) gives Rs1,120 cr in FY27E (Q1FY27 Rs256 cr). Rs1,330 / 1,480 cr as construction is funded with debt and capitalisation stops; cost held at 7.4-7.5% (58% of debt matures FY27-FY29).';
J._taxWhy = 'Tax plus minorities as % of PBT (Screener profit for EPS is after minorities): 44% in FY26. 38% / 35% / 34% as SPVs move to the 28.6% regime and deferred tax on fair-value items settles. Profit matters here only for the payout line.';
J._payoutWhy = `Payout = our distributions / profit to unitholders (${payoutWant.map(n1).join('% / ')}%), so the model's cash dividends equal the distributions we forecast. REITs distribute cash flow, not profit: depreciation is not deducted from NDCF.`;
J.dcf._betaWhy = 'The engine discounts free cash flow to the firm at one rate, so we set it to Mindspace\'s WACC: cost of equity 11.3% (beta 0.8, the bottom of the house 0.8-1.1 range: contracted rent from multinational tenants), post-tax cost of debt 5.6% (7.42% less tax at the SPVs), net debt 32% of enterprise value at 30-Sep-2026 (Rs15,405 cr net debt; Rs33,143 cr market value). WACC = 0.68 x 11.3% + 0.32 x 5.6% = 9.5%, so beta 0.5 gives 6.5% + 0.5 x 6% = 9.5%. As for EMBASSY.';
J.dcf._tgWhy = 'Contracted escalations and India\'s nominal growth support rents; older buildings need refurbishment: 4.5% nominal, as for Embassy.';
J.dcf._fadeGrowthWhy = 'Revenue growth fades to 5.5% by year 10: escalations plus some new space on land already owned.';
J.dcf._fadeCapexWhy = 'Capex falls to 12% of revenue once the current pipeline is built.';
J.scenarios.bull.narrative = `Occupancy reaches 97% by Mar-2027, Hyderabad leases re-price towards Rs120-130 psf pm and the tax change lifts NDCF: distributions grow 3 points a year faster and units trade at ${MULT.bull}x DPU (the 75th percentile of their own history, adjusted for the REIT set).`;
J.scenarios.bear.narrative = `Chennai lease-up slips, rates rise on the 58% of debt that matures in three years and technology tenants (36% of rent) shed space: distributions grow 4 points a year slower and units trade at ${MULT.bear}x DPU (the 25th percentile, adjusted).`;
part.note = `${MULT.base}x = own one-year-forward P/DPU median since 1-Apr-2021 (${n2(OWN.med)}x, ${OWN.n} weekly points, DPU before the Rs0.77 FY25 tax refund) x (1 + ${n1(sectorMv)}%), the median move of ${PEERS.map(p => `${p.sym === 'BIRET' ? 'Brookfield' : 'Embassy'} ${n1(p.move)}%`).join(' and ')} (trailing P/DPU at 30-Sep-2026 against five-year median), rounded to the half-turn. Bull ${MULT.bull}x and bear ${MULT.bear}x: 75th and 25th percentiles x the same move.`;
J.valuation.blend.methods[0].why = 'Unitholders own a distribution stream: price per unit of distribution is how REITs are bought, sold and compared. Sep-28E = half FY28E + half FY29E.';
J.valuation.blend.methods[1].why = 'Cross-check only: free cash flow to the firm at a 9.5% WACC. Not blended into the target.';
fs.writeFileSync(P, JSON.stringify(J, null, 1));
console.log('synced: dist growth', growWant, 'payout', payoutWant, 'multiple', part.multiple);
