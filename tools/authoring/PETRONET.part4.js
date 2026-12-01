// Petronet LNG report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, forecasts.
const X = require('./PETRONET.ctx');
const { C, D, A, F, AS, b, n0, n1, pc, OI26, ttmOI, gross26, OIB, ST } = X;
const Q1 = C.q1fy27, Q4 = C.q4fy26;

const guidance = {
  id: 'q1fy27', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: volume −6%, EBITDA +32%, thanks to ₹494 cr of trading and inventory gains',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['LNG processed (TBTU)', '220', String(Q1.volumeTbtu), pc((Q1.volumeTbtu / 220 - 1) * 100)],
      ['Dahej utilisation', '92% of 17.5 mmtpa', `${Q1.dahejUtilPct}% of 22.5 mmtpa`, 'Capacity +29%'],
      ['Revenue (₹ cr)', '11,880', n0(Q1.consolidated.revenue), pc((Q1.consolidated.revenue / 11880 - 1) * 100)],
      ['EBITDA (₹ cr)', '1,159', n0(Q1.consolidated.ebitda), pc((Q1.consolidated.ebitda / 1159 - 1) * 100)],
      ['of which trading + inventory gains', '–', '494', ''],
      ['EBITDA per mmBtu (₹)', '52.7', n1(Q1.consolidated.ebitda * 10 / Q1.volumeTbtu), `₹${n1((Q1.consolidated.ebitda - 494) * 10 / Q1.volumeTbtu)} without the gains`],
      ['Other income (₹ cr)', '217', n0(Q1.consolidated.otherIncome), pc((Q1.consolidated.otherIncome / 217 - 1) * 100)],
      { hl: true, cells: ['**Net profit (₹ cr)**', '**842**', `**${n0(Q1.consolidated.pat)}**`, `**${pc((Q1.consolidated.pat / 842 - 1) * 100)}**`] },
    ], source: 'Screener.in; press release and call (13-Aug-2026); PL 13-Aug-2026' } },
    { exhibit: { type: 'table', title: 'What management said (May-Aug 2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: [
      ...Q4.notes.map(t => ['5-May-2026', 'Q4FY26 call', t]),
      ...Q1.call.map(t => ['13-Aug-2026', 'Q1FY27 call', t]),
    ], source: 'Call transcripts filed with BSE (11-May-2026 and 19-Aug-2026)' } },
    { callout: '**Momentum:** Emkay\'s Kochi visit (27-Sep-2026) found Q2 volumes better than Q1, and HSIE (28-Sep) expects the tolling-heavy mix to persist in the near term. Neither saw Qatari loadings resume by late September. So FY27 depends on when the force majeure ends; FY28-29 depends on the tariff in the 2028 contracts.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash-backed, but recent profits lean on one-offs and on interest income that is about to fall',
  blocks: [
    { bullets: [
      `**Cash conversion is strong.** Cash from operations was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of net profit; receivables are ~9-25 days.`,
      '**One-offs inflate the last two quarters:** Q4FY26 included a ₹496 cr net reversal of use-or-pay provisions (₹550 cr reversed, ₹41 cr new provisions, ₹13 cr waiver) and ₹213 cr of trading and inventory gains; Q1FY27 ₹494 cr of trading and inventory gains. Without them EBITDA per mmBtu was ~₹50-53, below the ₹59 reported for FY26.',
      `**Use-or-pay accounting:** dues are booked as revenue when billed and then provided for on a time basis (₹307 cr provision at Mar-26); collections reverse provisions, and dues "retired" by later cargoes are waived (₹121 cr in FY26). This makes EBITDA lumpy in both directions.`,
      `**Other income is real but temporary:** FY26 ₹${n0(OI26.total)} cr (₹${n0(OI26.bankDeposits)} cr interest on deposits) plus ₹${n0(OI26.jvShare)} cr JV share; TTM to Jun-26 ₹${n0(ttmOI)} cr before the JV share. It falls as the ₹${n0(gross26)} cr cash pile funds the projects: our build ₹${OIB.interest.join(' / ₹')} cr of interest plus ₹${OIB.jv.join(' / ₹')} cr JV share and small items = ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr.`,
      '**Ind AS 116:** ship charters are leases; in FY26 they added ₹322 cr to depreciation and ₹228 cr to finance cost and improved gross margin by ₹629 cr (company). With the Qatar trade suspended the charters are suspended too.',
    ] },
    { callout: '**Accounting flag: AMBER.** Unqualified audit and a simple business, but reported EBITDA moves by ₹500 cr a quarter on use-or-pay provisioning and trading/inventory items, and customers have not all confirmed their use-or-pay balances (AR FY26 note 14).' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `GAIL, ONGC, Indian Oil and BPCL own 12.5% each (50% together), unchanged since listing. In Jun-2026 foreign investors held ${OH.fii}%, domestic institutions ${OH.dii}% and individuals and others ${OH.public}%. At Mar-2026 the largest outside holders were SBI PSU Fund (4.21%), DSP Regular Savings Fund (2.59%), a Kotak Nifty Midcap 150 index fund (2.15%), Norway's Government Pension Fund Global (1.36%) and Seafarer Overseas Growth & Income (1.13%).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p + '%']), source: `${OH.asOf}. ${OH.src}` } },
  { callout: '**Our read:** the four promoters are also the customers who book Dahej and buy the Qatari gas, and they nominate directors. That is why Petronet exists and why Dahej is full in normal years. It is also why tariff and use-or-pay talks are gentle: the people paying sit on both sides of the table. No promoter has sold, and none has a reason to; the risk is commercial, not an overhang of stock.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: clean and conservative, with the conflicts built into the ownership',
  blocks: [
    { p: `Management: ${C.management.md}; ${C.management.cfo}. ${C.management.board}. Auditor: ${C.management.auditor}.` },
    { verdicts: [
      ['Related parties', 'Watch', 'Promoters are the main customers (sales, regas bookings, use-or-pay)', 'Commercial terms are negotiated with shareholders'],
      ['Capital allocation', 'Watch', '₹20,685 cr petchem with undisclosed returns; Gopalpur ₹6,355 cr', 'The biggest decision in the company\'s history, made while the core faces re-contracting'],
      ['Dividends', 'Good', 'DPS ₹10 in FY24-26; management will try to keep it through the capex cycle', '~3.5% yield at the as-of price'],
      ['Disclosure', 'Moderate', 'Quarterly calls; volumes and utilisation disclosed; segment and project economics not', 'Petchem returns and tariff terms are black boxes'],
      ['Balance sheet discipline', 'Good', 'No borrowings at Mar-26; leases only', 'Net debt stays modest even at the capex peak in our model'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; call transcripts; GAM Research' },
  ],
};

const s = k => ST.find(x => x.short === k);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, below the street for FY28',
  blocks: [
    { p: `EBITDA comes from the volume build (${AS.build.volume.join(' / ')} TBTU) times EBITDA per mmBtu (₹${AS.build.ebitdaPerMmbtu.join(' / ₹')}); revenue from long-term sales volume × LNG price plus tolling volume × tariff. Capex ₹${AS.capex.map(n0).join(' / ₹')} cr, depreciation at ${AS.depRateOnGrossBlock}% of gross block (the engine depreciates capex from the year it is spent; we set the rate so Sep-28E depreciation is ~₹1,150 cr, which understates FY27E by ~₹90 cr), finance cost ₹${AS.interest.join(' / ₹')} cr, tax ${AS.taxRate[0]}% (JV share included in other income), payout ~38-40% (DPS ~₹10). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Other income (forecasts incl. JV share)', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'PL', 'Emkay', 'HSIE', 'MOSL', 'BOBCAPS', 'Consensus'], rows: [
      ['EBITDA FY27E / FY28E (₹ cr)', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '5,220 / 6,300', '5,610 / 6,832', '5,874 / 5,911', '5,330 / 6,020', '5,196 / 7,247', '5,450 / 6,400'],
      { hl: true, cells: ['**EPS FY27E / FY28E (₹)**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', s('PL').eps, s('Emkay').eps.replace(' / FY29E 32.7', ''), s('HSIE').eps.replace(' / FY29E 26.0', ''), '~23.9 / ~24.9', s('BOBCAPS').eps, '25.0 / 28.1'] },
      ['Volume FY28E', `${AS.build.volume[1]} TBTU`, '', '~991 TBTU', '20.8 MMT', '', '20.7 MMT', '', ''],
    ], source: 'Broker notes 13-Aug to 28-Sep-2026 (see Street view); consensus as quoted by HSIE (Bloomberg)' } },
    { callout: '**Why we are below the street for FY28:** (1) fewer TBTU than Emkay and MOSL (we do not assume Dahej fills its new capacity quickly); (2) no trading windfall after FY27; (3) we let the cash pile run down and its interest income with it, rather than borrowing for petchem while keeping deposits (PL\'s model keeps ~₹1,000 cr of other income while adding ₹11,000 cr of debt, and only ~₹300 cr of net interest). Our FY28E is close to HSIE and MOSL.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
