// Tata Communications: business-line build (core connectivity, digital portfolio, voice, subsidiaries and real estate).
// The engine runs a single-segment model (revenueGrowth + ebitdaMargin); TATACOMM.val.js writes those two arrays from this
// build, and TATACOMM.ctx.js checks that the build sums to the model's revenue and EBITDA (PLAYBOOK §7, single-segment note).
const KEYS = ['core', 'digital', 'voice', 'subsRE'];
const NAME = { core: 'Core connectivity', digital: 'Digital portfolio', voice: 'Voice', subsRE: 'Subsidiaries and real estate' };

function buildLines(AS) {
  const BL = AS.businessLines, n = AS.years.length;
  const rev = {}, ebitda = {};
  KEYS.forEach(k => {
    let r = BL.base[k];
    rev[k] = []; ebitda[k] = [];
    for (let i = 0; i < n; i++) { r *= 1 + BL.growth[k][i] / 100; rev[k].push(r); ebitda[k].push(r * BL.margin[k][i] / 100); }
  });
  const base = KEYS.reduce((s, k) => s + BL.base[k], 0);
  const sales = [], eb = [], growth = [], margin = [];
  for (let i = 0; i < n; i++) {
    const s = KEYS.reduce((t, k) => t + rev[k][i], 0), e = KEYS.reduce((t, k) => t + ebitda[k][i], 0) + (BL.oneOff[i] || 0);
    sales.push(s); eb.push(e);
    growth.push(Math.round((s / (i ? sales[i - 1] : base) - 1) * 1e4) / 100);
    margin.push(Math.round(e / s * 1e4) / 100);
  }
  return { KEYS, NAME, rev, ebitda, sales, eb, growth, margin, base };
}

module.exports = { buildLines, KEYS, NAME };
