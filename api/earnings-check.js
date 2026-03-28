const WATCHLIST = ["COF","AAPL","JPM","LLY","XOM","TSLA","PG","CAT","NEE","GOOGL"];
const NAMES = {COF:"Capital One Financial",AAPL:"Apple Inc.",JPM:"JPMorgan Chase",LLY:"Eli Lilly",XOM:"Exxon Mobil",TSLA:"Tesla Inc.",PG:"Procter & Gamble",CAT:"Caterpillar Inc.",NEE:"NextEra Energy",GOOGL:"Alphabet Inc."};

async function fetchRecent(ticker, key) {
  try {
    const r = await fetch(`https://financialmodelingprep.com/api/v3/earnings-surprises/${ticker}?apikey=${key}`);
    if (!r.ok) return null;
    const d = await r.json();
    if (!Array.isArray(d) || !d.length) return null;
    const latest = d[0];
    const diffH = (new Date() - new Date(latest.date)) / 36e5;
    if (diffH > 48) return null;
    const est = +(latest.estimatedEarning || 0);
    const act = +(latest.actualEarningResult || 0);
    const surp = est !== 0 ? +(((act - est) / Math.abs(est)) * 100).toFixed(1) : 0;
    return { ticker, name: NAMES[ticker] || ticker, date: latest.date, est: est.toFixed(2), act: act.toFixed(2), surp, beat: surp > 0, miss: surp < 0 };
  } catch { return null; }
}

function slackMsg(reps) {
  const h = `:chart_with_upwards_trend: *Earnings Alert* — ${reps.length} report(s)\n\n`;
  const lines = reps.map(r => {
    const icon = r.beat ? ":large_green_circle:" : r.miss ? ":red_circle:" : ":white_circle:";
    const v = r.beat ? "BEAT" : r.miss ? "MISS" : "INLINE";
    return `${icon} *${r.ticker}* ${r.name}\n    $${r.act} vs est $${r.est} → *${v}* (${r.surp > 0 ? "+" : ""}${r.surp}%)`;
  });
  return h + lines.join("\n\n");
}

function emailHtml(reps) {
  const rows = reps.map(r => {
    const c = r.beat ? "#3D7A52" : r.miss ? "#A8453B" : "#777";
    const v = r.beat ? "BEAT" : r.miss ? "MISS" : "INLINE";
    const a = r.beat ? "▲" : r.miss ? "▼" : "—";
    return `<tr><td style="padding:12px 16px;border-bottom:1px solid #E8E4DD;font-family:monospace;font-weight:700">${r.ticker}</td><td style="padding:12px 16px;border-bottom:1px solid #E8E4DD">${r.name}</td><td style="padding:12px 16px;border-bottom:1px solid #E8E4DD;font-family:monospace">$${r.act}</td><td style="padding:12px 16px;border-bottom:1px solid #E8E4DD;font-family:monospace">$${r.est}</td><td style="padding:12px 16px;border-bottom:1px solid #E8E4DD;font-weight:700;color:${c}">${a} ${v} (${r.surp > 0 ? "+" : ""}${r.surp}%)</td></tr>`;
  }).join("");
  const url = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "#";
  return `<div style="font-family:-apple-system,sans-serif;max-width:680px;margin:0 auto;background:#FAF8F5;padding:32px"><div style="background:linear-gradient(135deg,#1C1B18,#2C2A26);border-radius:10px;padding:24px 28px;margin-bottom:24px"><h1 style="margin:0;color:#F5F0E8;font-size:20px">Earnings Intelligence Alert</h1><p style="margin:6px 0 0;color:#8A8579;font-size:12px;text-transform:uppercase">${reps.length} report(s) · ${new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}</p></div><table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #E8E4DD;border-radius:8px"><thead><tr style="background:#FDFCFA"><th style="padding:10px 16px;text-align:left;font-size:10px;text-transform:uppercase;color:#8A8579">Ticker</th><th style="padding:10px 16px;text-align:left;font-size:10px;text-transform:uppercase;color:#8A8579">Company</th><th style="padding:10px 16px;text-align:left;font-size:10px;text-transform:uppercase;color:#8A8579">EPS Act.</th><th style="padding:10px 16px;text-align:left;font-size:10px;text-transform:uppercase;color:#8A8579">EPS Est.</th><th style="padding:10px 16px;text-align:left;font-size:10px;text-transform:uppercase;color:#8A8579">Result</th></tr></thead><tbody>${rows}</tbody></table><div style="margin-top:20px;text-align:center"><a href="${url}" style="display:inline-block;padding:10px 24px;background:#C8AA78;color:#1C1B18;text-decoration:none;border-radius:6px;font-weight:600;font-size:13px">View Full Analysis →</a></div></div>`;
}

async function sendSlack(msg) {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return false;
  try { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: msg }) }); return r.ok; } catch { return false; }
}

async function sendEmail(html, count) {
  const key = process.env.RESEND_API_KEY, to = process.env.ALERT_EMAIL;
  if (!key || !to) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` }, body: JSON.stringify({ from: "Earnings Agent <onboarding@resend.dev>", to: [to], subject: `Earnings Alert: ${count} watchlist compan${count === 1 ? "y" : "ies"} reported`, html }) });
    return r.ok;
  } catch { return false; }
}

export default async function handler(req, res) {
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ error: "Unauthorized" });
  const fmpKey = process.env.FMP_API_KEY;
  if (!fmpKey) return res.status(500).json({ error: "FMP_API_KEY not set" });

  const results = [];
  for (let i = 0; i < WATCHLIST.length; i += 5) {
    const batch = WATCHLIST.slice(i, i + 5);
    const br = await Promise.all(batch.map(t => fetchRecent(t, fmpKey)));
    results.push(...br.filter(Boolean));
    if (i + 5 < WATCHLIST.length) await new Promise(r => setTimeout(r, 500));
  }

  if (!results.length) return res.status(200).json({ message: "No new earnings", checked: WATCHLIST.length, timestamp: new Date().toISOString() });

  const [slackOk, emailOk] = await Promise.all([sendSlack(slackMsg(results)), sendEmail(emailHtml(results), results.length)]);
  return res.status(200).json({ message: `${results.length} report(s) found`, reports: results.map(r => `${r.ticker}: ${r.beat ? "BEAT" : r.miss ? "MISS" : "INLINE"} ${r.surp}%`), notifications: { slack: slackOk, email: emailOk }, timestamp: new Date().toISOString() });
}
