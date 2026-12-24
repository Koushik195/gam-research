// Reliance Industries Q2FY27 results update (2-Nov-2026): revise assumptions.json after the 30-Oct-2026 results.
// Copy the initiation file to scratch before running (done: scratchpad/RELIANCE/q/assumptions.initiation.json).
// Does NOT run RELIANCE.sync.js: that script would re-impose the EV/EBITDA Jio parts. The eliminations line and the
// Sep-27E net-debt bridge are recomputed here with the same formulas (bridge() from RELIANCE.sync.js).
// Usage: node src/model.js RELIANCE && node tools/authoring/RELIANCE.update-Q2FY27.assump.js && node src/model.js RELIANCE
// (run twice until 'net debt unchanged': the bridge reads the built model).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FILE = path.join(ROOT, 'data', 'raw', 'RELIANCE', 'research', 'assumptions.json');
const MFILE = path.join(ROOT, 'data', 'models', 'RELIANCE.json');
const { bridge, JPL_ND } = require('./RELIANCE.sync');
const DATE = '2026-11-02';
// Jio Platforms listed on 28-Oct-2026 (fresh issue only, Rs30,188 cr at Rs1,119). Screener: market cap Rs12,58,874 cr at
// Rs1,367 => 920.9 cr shares; close Rs1,420.7 on 2-Nov-2026; RIL (promoter) 64.48% after the issue.
const JPL = { shares: 1258874 / 1367, px: 1420.7, ril: 0.6448 };
JPL.mcap = JPL.shares * JPL.px; JPL.stake = JPL.mcap * JPL.ril;

const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const S = k => as.segments.find(s => s.key === k);
as.asOf = DATE;
Object.assign(S('o2c'), { growth: [30, -10, 2], marginPct: [9.5, 9.4, 9.2] });
S('o2c')._q2Why = 'Q2FY27 O2C EBITDA Rs25,203 cr (+68% YoY, 10.9% margin; our path ~Rs17K cr): fuel cracks 3-3.7x YoY, polyester chain +33%, widest ethane advantage, crude switched between East and West of Suez. H1 Rs42,213 cr; management: "tracking annualized EBITDA well over Rs80,000 crores". H1 revenue Rs4.33 lakh cr. FY27E revenue +30% (was +22%), margin 9.5% (8.4%): ~Rs82K cr (was ~68K), H2 ~Rs40K cr as Hormuz flows recover. FY28-29E 9.4% / 9.2% (8.9%): ~Rs73K cr each, ~Rs7K cr above the initiation; we do not adopt the "structurally changed" view in full.';
Object.assign(S('jio'), { growth: [10.5, 14, 11], marginPct: [46, 46.5, 47] });
S('jio')._q2Why = 'Q2 JPL gross revenue Rs47,485 cr (+11.3%), Digital Services EBITDA Rs22,223 cr (+17.7%; 46.8% of gross), ARPU Rs218.8 with no tariff increase. H1 gross Rs93,446 cr: FY27E growth 10.5% (was 12%) with no tariff rise; margin +1.5 pp (FY27E 46%, then 46.5% / 47%). Jio is now valued at its market price, so these drivers move PAT, not the Jio part of the target.';
Object.assign(S('ret'), { growth: [7, 14, 14], marginPct: [6.8, 7.1, 7.7] });
S('ret')._q2Why = 'Q2 gross Rs91,716 cr (+6.4% adjusted), EBITDA Rs6,120 cr after a Rs108 cr 7-Eleven charge (6.7% of gross; 7.8% of net revenue, -120 bp YoY). Festive season moved wholly into Q3; online investment continues through FY27. FY27E growth 7% (7.8%), margin 6.8% (6.9%); FY28E 7.1% (7.2%). FY29E and the "2x EBITDA" objective (reaffirmed on the call) unchanged.';
as.interest = [33000, 31500, 30500];
as._q2InterestWhy = 'Q2 finance cost Rs8,481 cr (Q1 Rs8,337 cr). Jio Platforms raised Rs30,188 cr (fresh issue, listed 28-Oct-2026), largely to repay RJIL debt: ~Rs2K cr a year less interest from FY28E. Was 33.5K / 33K / 32K.';
// eliminations: hold the FY26 share of gross revenue (same formula as RELIANCE.sync.js)
const gross = ['o2c', 'ep', 'jio', 'ret', 'oth'], r = -S('elim').base / gross.reduce((t, k) => t + S(k).base, 0);
const tot = [0, 1, 2].map(i => gross.reduce((t, k) => t + S(k).base * S(k).growth.slice(0, i + 1).reduce((p, g) => p * (1 + g / 100), 1), 0));
const el = tot.map(x => -r * x);
S('elim').growth = el.map((x, i) => Math.round(((x / (i ? el[i - 1] : S('elim').base)) - 1) * 10000) / 100);

// valuation: Jio now listed -> house rule for listed stakes inside an operating company's SOTP (market less 20%)
const P = as.valuation.parts;
const keep = P.filter(p => !/^Jio Platforms|33\.57% of Jio|^Less: spectrum deferred|^Jio Platforms: RIL/.test(p.name));
const jv = d => Math.round(JPL.stake * (1 - d));
const jioPart = { name: "Jio Platforms: RIL's 64.48% at market less 20%", adj: { base: jv(0.2), bull: jv(0.1), bear: jv(0.3) },
  metricLabel: `64.48% x market cap Rs${Math.round(JPL.mcap).toLocaleString('en-IN')} cr (Rs${JPL.px} x ${Math.round(JPL.shares * 10) / 10} cr shares, 2-Nov-2026) less 20% (bull 10%, bear 30%)`,
  note: 'Listed 28-Oct-2026 (fresh issue only). Replaces the initiation\'s 7x Sep-28E EV/EBITDA less the 33.57% minority and spectrum dues (house rule: listed stakes inside an operating company\'s SOTP at market less 20%). JPL net debt and spectrum dues now sit inside its market value.' };
let M = JSON.parse(fs.readFileSync(MFILE, 'utf8'));
const B = bridge(M, as), nd = -Math.round((B.sep27 - JPL_ND) / 10) * 10;
const out = [];
for (const p of keep) {
  if (/^Retail \(100%\)/.test(p.name)) out.push(jioPart);
  if (/^Less: net debt/.test(p.name)) {
    out.push({ name: 'Less: net debt at Sep-27E excl. Jio Platforms (company basis)', adj: { base: nd, bull: nd, bear: nd },
      metricLabel: `Company net debt from our cash-flow bridge (half Mar-27E + half Mar-28E: Rs${Math.round(B.sep27).toLocaleString('en-IN')} cr) less JPL net debt (Rs27,579 cr, Mar-26)`,
      note: 'Sep-26 company net debt Rs1,17,140 cr (0.47x EBITDA). The Rs30,188 cr IPO cash is inside JPL and so inside its market value.' });
    continue;
  }
  out.push(p);
}
as.valuation.parts = out;
as.valuation._q2Why = 'Q2FY27: Jio Platforms listed on 28-Oct-2026, so the Jio part moves from EV/EBITDA to market less 20% (house rule for listed stakes). Its spectrum dues and net debt leave the RIL-level deductions. O2C, E&P and Retail multiples, JioStar, RCPL, New Energy, investments and leases unchanged.';
fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
console.log(`assumptions updated: elim growth ${S('elim').growth}; JPL mcap ${Math.round(JPL.mcap)}, RIL stake ${Math.round(JPL.stake)}, base part ${jv(0.2)}; net debt ex-JPL ${-nd} (bridge ${JSON.stringify(B)})`);
