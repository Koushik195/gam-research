// Swan Corp: look-through value and holding-company discount (house method, PLAYBOOK §4; GODREJIND pattern).
// Look-through value (LTV) = SDHI equity at market (Swan's effective 89.0%: Hazel Infra 89.90% x Swan 99%)
//   + Hazel Infra's interest-free loan to SDHI (Swan's 99%), at book
//   + Veritas (India) 55.01% at market
//   + everything else at attributable book: owners' equity less Swan's share of the shipyard's net assets
//     (shipyard segment net assets less SDHI's minority, x 99%) less 55.01% of Veritas' book.
// Discount = 1 - Swan market value / LTV. Inputs: deep.json holdcoHistory (closes, book at Mar-25 / Mar-26).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SWANCORP', 'research');
const D = JSON.parse(fs.readFileSync(path.join(RD, 'deep.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const H = D.holdcoHistory, B25 = H.book['Mar-25'], B26 = H.book['Mar-26'];
const SH = H.swanShares / 1e7, SDS = H.sdhiShares / 1e7, VS = H.veritasSharesHeld / 1e7, HZ = H.hazelOwned, VP = 0.5501;
const lerp = t => Object.fromEntries(Object.keys(B25).map(k => [k, B25[k] + (B26[k] - B25[k]) * t]));
const tOf = d => (d <= '2025-03-31' ? 0 : d >= '2026-03-31' ? 1 : { '2025-06-30': 0.25, '2025-09-30': 0.5, '2025-12-31': 0.75 }[d]);
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };

function row(d, swan, sdhi, ver) {
  const b = lerp(tOf(d)), hz = d >= '2026-03-31' ? H.hazelStake.fromMar26 : H.hazelStake.toMar26, pub = 1 - hz;
  const sdhiV = SDS * sdhi * hz * HZ, loanV = b.hazelLoanToSdhi * HZ, verV = VS * ver;
  const shipAttr = (b.shipyardNetAssets - pub * (b.shipyardNetAssets - b.hazelLoanToSdhi)) * HZ;
  const rest = b.equityOwners - shipAttr - VP * b.veritasNetWorth;
  const ltv = sdhiV + loanV + verV + rest, mcap = swan * SH;
  return { d, swan, sdhi, ver, stake: hz * HZ, sdhiV, loanV, verV, shipAttr, rest, ltv, mcap, disc: (1 - mcap / ltv) * 100, sdhiShare: sdhiV / ltv * 100 };
}
const hist = H.closes.map(([d, s, x, v]) => row(d, s, x, v));
const A = H.asOfCloses, now = row('2026-09-30', A.SWANCORP, A.SWANDEF, A.VERITAS);
const BREAK = '2026-03-31'; // first quarter-end after SDHI's OFS (Hazel sold 5.01% on ~19-Mar-2026): float doubled to ~10%, price tested by institutions
const post = hist.filter(r => r.d >= BREAK), pre = hist.filter(r => r.d < BREAK);
const medAll = med(hist.map(r => r.disc)), medPost = med(post.map(r => r.disc));
const derived = { base: Math.round(medPost), bull: 20, bear: Math.round(now.disc) };
// Bear also writes the LNG terminal down to half of Swan's 63% of Swan LNG's book net worth (AR FY26 AOC-1).
const slplNw = 2055.5, lngHaircut = 0.5 * 0.63 * slplNw;
const tpAt = (disc, ltv = now.ltv) => ltv * (1 - disc / 100) / SH;

module.exports = { H, SH, SDS, VS, hist, now, post, pre, medAll, medPost, derived, BREAK, lngHaircut, slplNw, tpAt, med, row };

if (require.main === module) {
  const f = v => Math.round(v).toLocaleString('en-IN');
  for (const r of [...hist, now]) console.log(r.d, r.swan, r.sdhi, r.ver, '| SDHI', f(r.sdhiV), 'loan', f(r.loanV), 'Veritas', f(r.verV), 'rest', f(r.rest), 'LTV', f(r.ltv), 'mcap', f(r.mcap), 'disc', r.disc.toFixed(1) + '%', 'SDHI share', r.sdhiShare.toFixed(0) + '%');
  console.log('median all', medAll.toFixed(1), '| median since', BREAK, medPost.toFixed(1), '| derived', JSON.stringify(derived), '| TP base', tpAt(derived.base).toFixed(1), 'bull', tpAt(derived.bull).toFixed(1), 'bear', tpAt(derived.bear, now.ltv - lngHaircut).toFixed(1));
}
