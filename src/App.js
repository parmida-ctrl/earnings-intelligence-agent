import { useState, useEffect, useCallback, useRef } from "react";

const MOCK_COMPANIES = [
  // ── Technology (18) ──
  { ticker: "AAPL", name: "Apple Inc.", sector: "Technology", mcap: "3.4T" },
  { ticker: "MSFT", name: "Microsoft Corp.", sector: "Technology", mcap: "3.1T" },
  { ticker: "NVDA", name: "NVIDIA Corp.", sector: "Technology", mcap: "2.8T" },
  { ticker: "AMZN", name: "Amazon.com", sector: "Technology", mcap: "2.1T" },
  { ticker: "CRM", name: "Salesforce Inc.", sector: "Technology", mcap: "275B" },
  { ticker: "ORCL", name: "Oracle Corp.", sector: "Technology", mcap: "340B" },
  { ticker: "ADBE", name: "Adobe Inc.", sector: "Technology", mcap: "210B" },
  { ticker: "CSCO", name: "Cisco Systems", sector: "Technology", mcap: "230B" },
  { ticker: "IBM", name: "IBM Corp.", sector: "Technology", mcap: "195B" },
  { ticker: "NOW", name: "ServiceNow Inc.", sector: "Technology", mcap: "175B" },
  { ticker: "INTC", name: "Intel Corp.", sector: "Technology", mcap: "105B" },
  { ticker: "AMD", name: "Advanced Micro Devices", sector: "Technology", mcap: "195B" },
  { ticker: "INTU", name: "Intuit Inc.", sector: "Technology", mcap: "175B" },
  { ticker: "AMAT", name: "Applied Materials", sector: "Technology", mcap: "145B" },
  { ticker: "PANW", name: "Palo Alto Networks", sector: "Technology", mcap: "120B" },
  { ticker: "SNPS", name: "Synopsys Inc.", sector: "Technology", mcap: "82B" },
  { ticker: "KLAC", name: "KLA Corp.", sector: "Technology", mcap: "95B" },
  { ticker: "CRWD", name: "CrowdStrike Holdings", sector: "Technology", mcap: "78B" },
  // ── Financials (20) ──
  { ticker: "JPM", name: "JPMorgan Chase", sector: "Financials", mcap: "680B" },
  { ticker: "BLK", name: "BlackRock Inc.", sector: "Financials", mcap: "145B" },
  { ticker: "GS", name: "Goldman Sachs", sector: "Financials", mcap: "175B" },
  { ticker: "V", name: "Visa Inc.", sector: "Financials", mcap: "590B" },
  { ticker: "BAC", name: "Bank of America", sector: "Financials", mcap: "335B" },
  { ticker: "MS", name: "Morgan Stanley", sector: "Financials", mcap: "165B" },
  { ticker: "C", name: "Citigroup Inc.", sector: "Financials", mcap: "125B" },
  { ticker: "SCHW", name: "Charles Schwab", sector: "Financials", mcap: "135B" },
  { ticker: "MA", name: "Mastercard Inc.", sector: "Financials", mcap: "440B" },
  { ticker: "AXP", name: "American Express", sector: "Financials", mcap: "185B" },
  { ticker: "ICE", name: "Intercontinental Exchange", sector: "Financials", mcap: "88B" },
  { ticker: "BX", name: "Blackstone Inc.", sector: "Financials", mcap: "170B" },
  { ticker: "COF", name: "Capital One Financial", sector: "Financials", mcap: "72B" },
  { ticker: "WFC", name: "Wells Fargo & Co.", sector: "Financials", mcap: "210B" },
  { ticker: "USB", name: "U.S. Bancorp", sector: "Financials", mcap: "72B" },
  { ticker: "PNC", name: "PNC Financial Services", sector: "Financials", mcap: "78B" },
  { ticker: "TFC", name: "Truist Financial", sector: "Financials", mcap: "55B" },
  { ticker: "KKR", name: "KKR & Co.", sector: "Financials", mcap: "110B" },
  { ticker: "SPGI", name: "S&P Global Inc.", sector: "Financials", mcap: "155B" },
  { ticker: "CME", name: "CME Group Inc.", sector: "Financials", mcap: "82B" },
  // ── Healthcare (14) ──
  { ticker: "UNH", name: "UnitedHealth Group", sector: "Healthcare", mcap: "480B" },
  { ticker: "JNJ", name: "Johnson & Johnson", sector: "Healthcare", mcap: "380B" },
  { ticker: "LLY", name: "Eli Lilly & Co.", sector: "Healthcare", mcap: "720B" },
  { ticker: "ABBV", name: "AbbVie Inc.", sector: "Healthcare", mcap: "310B" },
  { ticker: "PFE", name: "Pfizer Inc.", sector: "Healthcare", mcap: "145B" },
  { ticker: "MRK", name: "Merck & Co.", sector: "Healthcare", mcap: "265B" },
  { ticker: "TMO", name: "Thermo Fisher Scientific", sector: "Healthcare", mcap: "210B" },
  { ticker: "AMGN", name: "Amgen Inc.", sector: "Healthcare", mcap: "155B" },
  { ticker: "ISRG", name: "Intuitive Surgical", sector: "Healthcare", mcap: "170B" },
  { ticker: "GILD", name: "Gilead Sciences", sector: "Healthcare", mcap: "110B" },
  { ticker: "BMY", name: "Bristol-Myers Squibb", sector: "Healthcare", mcap: "105B" },
  { ticker: "SYK", name: "Stryker Corp.", sector: "Healthcare", mcap: "130B" },
  { ticker: "MDT", name: "Medtronic plc", sector: "Healthcare", mcap: "110B" },
  { ticker: "ZTS", name: "Zoetis Inc.", sector: "Healthcare", mcap: "82B" },
  // ── Energy (12) ──
  { ticker: "XOM", name: "Exxon Mobil Corp.", sector: "Energy", mcap: "460B" },
  { ticker: "CVX", name: "Chevron Corp.", sector: "Energy", mcap: "280B" },
  { ticker: "SLB", name: "Schlumberger Ltd.", sector: "Energy", mcap: "62B" },
  { ticker: "COP", name: "ConocoPhillips", sector: "Energy", mcap: "130B" },
  { ticker: "EOG", name: "EOG Resources", sector: "Energy", mcap: "72B" },
  { ticker: "PXD", name: "Pioneer Natural Res.", sector: "Energy", mcap: "58B" },
  { ticker: "WMB", name: "Williams Companies", sector: "Energy", mcap: "55B" },
  { ticker: "OKE", name: "ONEOK Inc.", sector: "Energy", mcap: "48B" },
  { ticker: "MPC", name: "Marathon Petroleum", sector: "Energy", mcap: "58B" },
  { ticker: "PSX", name: "Phillips 66", sector: "Energy", mcap: "52B" },
  { ticker: "VLO", name: "Valero Energy", sector: "Energy", mcap: "45B" },
  { ticker: "HAL", name: "Halliburton Co.", sector: "Energy", mcap: "28B" },
  // ── Consumer Discretionary (14) ──
  { ticker: "TSLA", name: "Tesla Inc.", sector: "Consumer Discretionary", mcap: "780B" },
  { ticker: "NKE", name: "Nike Inc.", sector: "Consumer Discretionary", mcap: "115B" },
  { ticker: "SBUX", name: "Starbucks Corp.", sector: "Consumer Discretionary", mcap: "105B" },
  { ticker: "HD", name: "Home Depot Inc.", sector: "Consumer Discretionary", mcap: "370B" },
  { ticker: "MCD", name: "McDonald's Corp.", sector: "Consumer Discretionary", mcap: "215B" },
  { ticker: "LOW", name: "Lowe's Companies", sector: "Consumer Discretionary", mcap: "140B" },
  { ticker: "TJX", name: "TJX Companies", sector: "Consumer Discretionary", mcap: "125B" },
  { ticker: "BKNG", name: "Booking Holdings", sector: "Consumer Discretionary", mcap: "155B" },
  { ticker: "CMG", name: "Chipotle Mexican Grill", sector: "Consumer Discretionary", mcap: "78B" },
  { ticker: "ORLY", name: "O'Reilly Automotive", sector: "Consumer Discretionary", mcap: "68B" },
  { ticker: "ROST", name: "Ross Stores Inc.", sector: "Consumer Discretionary", mcap: "52B" },
  { ticker: "MAR", name: "Marriott Intl.", sector: "Consumer Discretionary", mcap: "78B" },
  { ticker: "GM", name: "General Motors", sector: "Consumer Discretionary", mcap: "52B" },
  { ticker: "F", name: "Ford Motor Co.", sector: "Consumer Discretionary", mcap: "42B" },
  // ── Consumer Staples (12) ──
  { ticker: "PG", name: "Procter & Gamble", sector: "Consumer Staples", mcap: "380B" },
  { ticker: "KO", name: "Coca-Cola Co.", sector: "Consumer Staples", mcap: "265B" },
  { ticker: "COST", name: "Costco Wholesale", sector: "Consumer Staples", mcap: "390B" },
  { ticker: "PEP", name: "PepsiCo Inc.", sector: "Consumer Staples", mcap: "230B" },
  { ticker: "WMT", name: "Walmart Inc.", sector: "Consumer Staples", mcap: "580B" },
  { ticker: "PM", name: "Philip Morris Intl.", sector: "Consumer Staples", mcap: "195B" },
  { ticker: "CL", name: "Colgate-Palmolive", sector: "Consumer Staples", mcap: "78B" },
  { ticker: "MDLZ", name: "Mondelez Intl.", sector: "Consumer Staples", mcap: "92B" },
  { ticker: "KHC", name: "Kraft Heinz Co.", sector: "Consumer Staples", mcap: "42B" },
  { ticker: "STZ", name: "Constellation Brands", sector: "Consumer Staples", mcap: "42B" },
  { ticker: "GIS", name: "General Mills", sector: "Consumer Staples", mcap: "38B" },
  { ticker: "SJM", name: "J.M. Smucker Co.", sector: "Consumer Staples", mcap: "14B" },
  // ── Industrials (14) ──
  { ticker: "CAT", name: "Caterpillar Inc.", sector: "Industrials", mcap: "175B" },
  { ticker: "HON", name: "Honeywell Intl.", sector: "Industrials", mcap: "145B" },
  { ticker: "UNP", name: "Union Pacific Corp.", sector: "Industrials", mcap: "150B" },
  { ticker: "GE", name: "GE Aerospace", sector: "Industrials", mcap: "210B" },
  { ticker: "RTX", name: "RTX Corp.", sector: "Industrials", mcap: "155B" },
  { ticker: "DE", name: "Deere & Company", sector: "Industrials", mcap: "115B" },
  { ticker: "LMT", name: "Lockheed Martin", sector: "Industrials", mcap: "125B" },
  { ticker: "FDX", name: "FedEx Corp.", sector: "Industrials", mcap: "68B" },
  { ticker: "UPS", name: "United Parcel Service", sector: "Industrials", mcap: "105B" },
  { ticker: "BA", name: "Boeing Co.", sector: "Industrials", mcap: "115B" },
  { ticker: "NOC", name: "Northrop Grumman", sector: "Industrials", mcap: "72B" },
  { ticker: "GD", name: "General Dynamics", sector: "Industrials", mcap: "78B" },
  { ticker: "WM", name: "Waste Management", sector: "Industrials", mcap: "82B" },
  { ticker: "EMR", name: "Emerson Electric", sector: "Industrials", mcap: "62B" },
  // ── Real Estate (8) ──
  { ticker: "AMT", name: "American Tower Corp.", sector: "Real Estate", mcap: "88B" },
  { ticker: "PLD", name: "Prologis Inc.", sector: "Real Estate", mcap: "110B" },
  { ticker: "EQIX", name: "Equinix Inc.", sector: "Real Estate", mcap: "78B" },
  { ticker: "SPG", name: "Simon Property Group", sector: "Real Estate", mcap: "52B" },
  { ticker: "O", name: "Realty Income Corp.", sector: "Real Estate", mcap: "48B" },
  { ticker: "CCI", name: "Crown Castle Intl.", sector: "Real Estate", mcap: "42B" },
  { ticker: "DLR", name: "Digital Realty Trust", sector: "Real Estate", mcap: "48B" },
  { ticker: "PSA", name: "Public Storage", sector: "Real Estate", mcap: "52B" },
  // ── Utilities (8) ──
  { ticker: "NEE", name: "NextEra Energy", sector: "Utilities", mcap: "155B" },
  { ticker: "DUK", name: "Duke Energy Corp.", sector: "Utilities", mcap: "88B" },
  { ticker: "SO", name: "Southern Company", sector: "Utilities", mcap: "92B" },
  { ticker: "D", name: "Dominion Energy", sector: "Utilities", mcap: "48B" },
  { ticker: "AEP", name: "American Electric Power", sector: "Utilities", mcap: "52B" },
  { ticker: "SRE", name: "Sempra Energy", sector: "Utilities", mcap: "52B" },
  { ticker: "EXC", name: "Exelon Corp.", sector: "Utilities", mcap: "42B" },
  { ticker: "XEL", name: "Xcel Energy Inc.", sector: "Utilities", mcap: "35B" },
  // ── Materials (10) ──
  { ticker: "LIN", name: "Linde plc", sector: "Materials", mcap: "210B" },
  { ticker: "FCX", name: "Freeport-McMoRan", sector: "Materials", mcap: "62B" },
  { ticker: "APD", name: "Air Products & Chem.", sector: "Materials", mcap: "65B" },
  { ticker: "NEM", name: "Newmont Corp.", sector: "Materials", mcap: "52B" },
  { ticker: "SHW", name: "Sherwin-Williams", sector: "Materials", mcap: "88B" },
  { ticker: "ECL", name: "Ecolab Inc.", sector: "Materials", mcap: "62B" },
  { ticker: "DD", name: "DuPont de Nemours", sector: "Materials", mcap: "35B" },
  { ticker: "NUE", name: "Nucor Corp.", sector: "Materials", mcap: "38B" },
  { ticker: "VMC", name: "Vulcan Materials", sector: "Materials", mcap: "32B" },
  { ticker: "MLM", name: "Martin Marietta", sector: "Materials", mcap: "35B" },
  // ── Communication Services (10) ──
  { ticker: "GOOGL", name: "Alphabet Inc.", sector: "Communication Services", mcap: "2.0T" },
  { ticker: "META", name: "Meta Platforms", sector: "Communication Services", mcap: "1.4T" },
  { ticker: "DIS", name: "Walt Disney Co.", sector: "Communication Services", mcap: "195B" },
  { ticker: "NFLX", name: "Netflix Inc.", sector: "Communication Services", mcap: "310B" },
  { ticker: "CMCSA", name: "Comcast Corp.", sector: "Communication Services", mcap: "165B" },
  { ticker: "TMUS", name: "T-Mobile US", sector: "Communication Services", mcap: "240B" },
  { ticker: "VZ", name: "Verizon Comm.", sector: "Communication Services", mcap: "175B" },
  { ticker: "T", name: "AT&T Inc.", sector: "Communication Services", mcap: "155B" },
  { ticker: "CHTR", name: "Charter Comm.", sector: "Communication Services", mcap: "52B" },
  { ticker: "EA", name: "Electronic Arts", sector: "Communication Services", mcap: "38B" },
];

const QUARTERS = ["Q1 2026", "Q4 2025", "Q3 2025", "Q2 2025"];

// ── Fallback simulated data (used when no API key) ──
function generateEarningsData(ticker) {
  const seed = ticker.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const r = (min, max, offset = 0) => {
    const x = Math.sin(seed + offset) * 10000;
    return min + (x - Math.floor(x)) * (max - min);
  };
  const baseEps = r(1.5, 8.0);
  const baseRev = r(10, 100);
  return QUARTERS.map((q, i) => {
    const growth = 1 + r(-0.05, 0.15, i * 7);
    const epsEstimate = +(baseEps * growth * (1 + (3 - i) * 0.02)).toFixed(2);
    const beatMag = r(-0.15, 0.25, i * 13);
    const epsActual = +(epsEstimate * (1 + beatMag * 0.1)).toFixed(2);
    const revEstimate = +(baseRev * growth * (1 + (3 - i) * 0.03)).toFixed(2);
    const revBeat = r(-0.08, 0.12, i * 19);
    const revActual = +(revEstimate * (1 + revBeat * 0.1)).toFixed(2);
    const epsSurprise = +(((epsActual - epsEstimate) / epsEstimate) * 100).toFixed(1);
    const revSurprise = +(((revActual - revEstimate) / revEstimate) * 100).toFixed(1);
    return { quarter: q, epsEstimate, epsActual, epsSurprise, revEstimate, revActual, revSurprise, reported: i > 0 };
  });
}

// ── Live FMP API fetch ──
const FMP_BASE = "https://financialmodelingprep.com/api/v3";

async function fetchLiveEarnings(ticker, apiKey) {
  try {
    const res = await fetch(
      `${FMP_BASE}/earnings-surprises/${ticker}?apikey=${apiKey}`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const surprises = await res.json();

    if (!Array.isArray(surprises) || surprises.length === 0) return null;

    // Take the most recent 8 quarters
    const recent = surprises.slice(0, 8);

    return recent.map((q) => {
      const date = new Date(q.date);
      const qNum = Math.ceil((date.getMonth() + 1) / 3);
      const quarter = `Q${qNum} ${date.getFullYear()}`;
      const epsEstimate = +(q.estimatedEarning || 0);
      const epsActual = +(q.actualEarningResult || 0);
      const epsSurprise = epsEstimate !== 0 ? +(((epsActual - epsEstimate) / Math.abs(epsEstimate)) * 100).toFixed(1) : 0;

      // FMP earnings-surprises endpoint doesn't include revenue, so we fetch separately
      // For now use the EPS data which is the most critical for beat/miss analysis
      return {
        quarter,
        date: q.date,
        epsEstimate: +epsEstimate.toFixed(2),
        epsActual: +epsActual.toFixed(2),
        epsSurprise,
        revEstimate: null,
        revActual: null,
        revSurprise: null,
        reported: true,
      };
    });
  } catch (err) {
    console.error(`Failed to fetch earnings for ${ticker}:`, err);
    return null;
  }
}

async function fetchRevenueData(ticker, apiKey) {
  try {
    const res = await fetch(
      `${FMP_BASE}/income-statement/${ticker}?period=quarter&limit=8&apikey=${apiKey}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;

    // Return a map of date → revenue data
    const map = {};
    for (const item of data) {
      const date = item.date;
      map[date] = {
        revActual: +(item.revenue / 1e9).toFixed(2),
        revEstimate: item.revenueEstimated ? +(item.revenueEstimated / 1e9).toFixed(2) : null,
      };
    }
    return map;
  } catch {
    return null;
  }
}

async function fetchFullEarnings(ticker, apiKey) {
  const [earnings, revenueMap] = await Promise.all([
    fetchLiveEarnings(ticker, apiKey),
    fetchRevenueData(ticker, apiKey),
  ]);

  if (!earnings) return null;

  // Merge revenue data into earnings by matching dates
  return earnings.map((q) => {
    const rev = revenueMap?.[q.date];
    if (rev) {
      const revEstimate = rev.revEstimate || rev.revActual;
      const revSurprise = revEstimate ? +(((rev.revActual - revEstimate) / Math.abs(revEstimate)) * 100).toFixed(1) : 0;
      return { ...q, revActual: rev.revActual, revEstimate, revSurprise };
    }
    return q;
  });
}

const Spinner = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <div
      style={{
        width: 18,
        height: 18,
        border: "2px solid rgba(200,170,120,0.25)",
        borderTopColor: "#C8AA78",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }}
    />
    <span style={{ color: "#8A8579", fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>
      Generating analysis…
    </span>
  </div>
);

const SurpriseChip = ({ value, label }) => {
  const beat = value > 0;
  const miss = value < 0;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "3px 10px",
        borderRadius: 4,
        fontSize: 12,
        fontWeight: 600,
        fontFamily: "'JetBrains Mono', monospace",
        background: beat ? "rgba(76,140,100,0.1)" : miss ? "rgba(180,70,60,0.1)" : "rgba(140,140,140,0.1)",
        color: beat ? "#3D7A52" : miss ? "#A8453B" : "#777",
        border: `1px solid ${beat ? "rgba(76,140,100,0.2)" : miss ? "rgba(180,70,60,0.2)" : "rgba(140,140,140,0.2)"}`,
      }}
    >
      {beat ? "▲" : miss ? "▼" : "—"} {value > 0 ? "+" : ""}
      {value}% {label}
    </div>
  );
};

const BarChart = ({ data }) => {
  const max = Math.max(...data.map((d) => Math.abs(d.value)), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80, padding: "0 4px" }}>
      {data.map((d, i) => {
        const h = (Math.abs(d.value) / max) * 60;
        const beat = d.value >= 0;
        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <span
              style={{
                fontSize: 9,
                fontFamily: "'JetBrains Mono', monospace",
                color: beat ? "#3D7A52" : "#A8453B",
                marginBottom: 2,
                fontWeight: 600,
              }}
            >
              {d.value > 0 ? "+" : ""}
              {d.value}%
            </span>
            <div
              style={{
                width: "100%",
                maxWidth: 32,
                height: h,
                borderRadius: "3px 3px 0 0",
                background: beat
                  ? "linear-gradient(180deg, #4C8C64, #3D7A52)"
                  : "linear-gradient(180deg, #C45A50, #A8453B)",
                opacity: 0.85,
                transition: "height 0.4s ease",
              }}
            />
            <span style={{ fontSize: 9, color: "#8A8579", marginTop: 3, fontFamily: "'DM Sans', sans-serif" }}>
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default function EarningsIntelligenceAgent() {
  const [watchlist, setWatchlist] = useState(["COF", "AAPL", "JPM", "LLY", "XOM", "TSLA", "PG", "CAT", "NEE", "GOOGL"]);
  const [selectedTicker, setSelectedTicker] = useState(null);
  const [earningsData, setEarningsData] = useState({});
  const [analysis, setAnalysis] = useState({});
  const [loading, setLoading] = useState({});
  const [loadingData, setLoadingData] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [sectorFilter, setSectorFilter] = useState("All");
  const [view, setView] = useState("dashboard");
  const [apiKey, setApiKey] = useState("");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [dataSource, setDataSource] = useState("simulated"); // "simulated" | "live"
  const [lastRefreshed, setLastRefreshed] = useState(null);
  const [fetchErrors, setFetchErrors] = useState({});
  const analysisRef = useRef(null);

  // Load simulated data on mount
  useEffect(() => {
    const data = {};
    MOCK_COMPANIES.forEach((c) => {
      data[c.ticker] = generateEarningsData(c.ticker);
    });
    setEarningsData(data);
  }, []);

  // Fetch live data for a single ticker
  const fetchTickerData = useCallback(async (ticker, key) => {
    setLoadingData((p) => ({ ...p, [ticker]: true }));
    setFetchErrors((p) => ({ ...p, [ticker]: null }));
    try {
      const result = await fetchFullEarnings(ticker, key);
      if (result && result.length > 0) {
        setEarningsData((p) => ({ ...p, [ticker]: result }));
        return true;
      } else {
        setFetchErrors((p) => ({ ...p, [ticker]: "No data available" }));
        return false;
      }
    } catch (err) {
      setFetchErrors((p) => ({ ...p, [ticker]: err.message }));
      return false;
    } finally {
      setLoadingData((p) => ({ ...p, [ticker]: false }));
    }
  }, []);

  // Fetch live data for all watchlist tickers
  const refreshAllData = useCallback(async (key) => {
    const k = key || apiKey;
    if (!k) return;

    setDataSource("live");
    // Fetch in batches of 5 to avoid rate limiting
    const batches = [];
    for (let i = 0; i < watchlist.length; i += 5) {
      batches.push(watchlist.slice(i, i + 5));
    }
    for (const batch of batches) {
      await Promise.all(batch.map((t) => fetchTickerData(t, k)));
      if (batches.indexOf(batch) < batches.length - 1) {
        await new Promise((r) => setTimeout(r, 500)); // small delay between batches
      }
    }
    setLastRefreshed(new Date());
  }, [apiKey, watchlist, fetchTickerData]);

  // Connect API key and fetch data
  const connectApi = useCallback(async () => {
    if (!apiKeyInput.trim()) return;
    const key = apiKeyInput.trim();
    setApiKey(key);
    setShowSettings(false);
    await refreshAllData(key);
  }, [apiKeyInput, refreshAllData]);

  const getCompany = (ticker) => MOCK_COMPANIES.find((c) => c.ticker === ticker);

  const runAnalysis = useCallback(
    async (ticker) => {
      if (loading[ticker]) return;
      setLoading((p) => ({ ...p, [ticker]: true }));
      setSelectedTicker(ticker);
      setView("detail");

      // If API connected, fetch fresh data for this ticker
      if (apiKey) {
        await fetchTickerData(ticker, apiKey);
      }

      const company = getCompany(ticker);
      // Re-read from state after potential update — use a ref-based approach
      const data = earningsData[ticker];
      if (!company || !data) {
        setLoading((p) => ({ ...p, [ticker]: false }));
        return;
      }

      try {
        const prompt = `You are an equity research analyst at a top asset management firm. Analyze these earnings results for ${company.name} (${ticker}).

Data Source: ${dataSource === "live" ? "LIVE from Financial Modeling Prep API" : "Simulated"}

Earnings Data (most recent quarters):
${data
  .map(
    (q) =>
      `${q.quarter}${q.reported ? "" : " (UPCOMING - estimates only)"}:
  EPS: Estimate $${q.epsEstimate} | Actual ${q.reported ? "$" + q.epsActual : "N/A"} | Surprise: ${q.reported ? q.epsSurprise + "%" : "N/A"}
  Revenue ($B): ${q.revEstimate != null ? "Estimate $" + q.revEstimate + "B" : "N/A"} | ${q.revActual != null ? "Actual $" + q.revActual + "B" : "N/A"} | ${q.revSurprise != null ? "Surprise: " + q.revSurprise + "%" : "N/A"}`
  )
  .join("\n")}

Provide a concise analyst-grade earnings brief (about 250 words) covering:
1. **Headline Verdict** — one sentence: beat/miss/inline plus the key takeaway
2. **EPS & Revenue Trend** — pattern across recent quarters, consistency of beats/misses
3. **What Drove Results** — plausible drivers for this sector (${company.sector}) based on the data patterns
4. **Forward Guidance Signal** — what the trend suggests about upcoming quarters
5. **Key Risk** — one risk factor an AM/IM analyst should watch

Write in the direct, confident tone used in morning research notes at firms like BlackRock, PIMCO, or Wellington. No disclaimers. Use concrete numbers from the data.`;

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{ role: "user", content: prompt }],
          }),
        });

        const result = await response.json();
        const text = result.content?.map((c) => c.text || "").join("") || "Analysis unavailable.";
        setAnalysis((p) => ({ ...p, [ticker]: text }));
      } catch (err) {
        setAnalysis((p) => ({
          ...p,
          [ticker]: "Unable to generate analysis. Please try again.",
        }));
      } finally {
        setLoading((p) => ({ ...p, [ticker]: false }));
      }
    },
    [earningsData, loading, apiKey, dataSource, fetchTickerData]
  );

  const toggleWatchlist = (ticker) => {
    setWatchlist((prev) =>
      prev.includes(ticker) ? prev.filter((t) => t !== ticker) : [...prev, ticker]
    );
  };

  const ALL_SECTORS = ["All", ...Array.from(new Set(MOCK_COMPANIES.map((c) => c.sector))).sort()];
  const availableToAdd = MOCK_COMPANIES.filter(
    (c) => !watchlist.includes(c.ticker) && (sectorFilter === "All" || c.sector === sectorFilter)
  );
  const selectedCompany = selectedTicker ? getCompany(selectedTicker) : null;
  const selectedData = selectedTicker ? earningsData[selectedTicker] : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');
        @keyframes spin { to { transform: rotate(360deg) } }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-8px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
      <div
        style={{
          minHeight: "100vh",
          background: "#FAF8F5",
          color: "#2C2A26",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #1C1B18 0%, #2C2A26 60%, #3A3630 100%)",
            padding: "28px 32px 24px",
            borderBottom: "1px solid rgba(200,170,120,0.15)",
          }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#C8AA78",
                      boxShadow: "0 0 8px rgba(200,170,120,0.5)",
                    }}
                  />
                  <h1
                    style={{
                      margin: 0,
                      fontSize: 22,
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 700,
                      color: "#F5F0E8",
                      letterSpacing: "0.02em",
                    }}
                  >
                    Earnings Intelligence Agent
                  </h1>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <p style={{ margin: 0, fontSize: 12, color: "#8A8579", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    AI-Powered Earnings Analysis · {watchlist.length} Companies Tracked
                  </p>
                  <span style={{
                    fontSize: 9,
                    padding: "2px 8px",
                    borderRadius: 10,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: dataSource === "live" ? "rgba(76,140,100,0.2)" : "rgba(200,170,120,0.2)",
                    color: dataSource === "live" ? "#4C8C64" : "#C8AA78",
                  }}>
                    {dataSource === "live" ? "● Live" : "● Simulated"}
                  </span>
                </div>
                {lastRefreshed && (
                  <p style={{ margin: 0, fontSize: 10, color: "#6A6560", marginTop: 2 }}>
                    Last refreshed: {lastRefreshed.toLocaleTimeString()}
                  </p>
                )}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => { setView("dashboard"); setSelectedTicker(null); }}
                  style={{
                    padding: "7px 16px",
                    borderRadius: 5,
                    border: "1px solid rgba(200,170,120,0.3)",
                    background: view === "dashboard" ? "rgba(200,170,120,0.15)" : "transparent",
                    color: view === "dashboard" ? "#C8AA78" : "#8A8579",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}
                >
                  Dashboard
                </button>
                {selectedTicker && (
                  <button
                    onClick={() => setView("detail")}
                    style={{
                      padding: "7px 16px",
                      borderRadius: 5,
                      border: "1px solid rgba(200,170,120,0.3)",
                      background: view === "detail" ? "rgba(200,170,120,0.15)" : "transparent",
                      color: view === "detail" ? "#C8AA78" : "#8A8579",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      transition: "all 0.2s",
                    }}
                  >
                    {selectedTicker} Detail
                  </button>
                )}
                {apiKey && (
                  <button
                    onClick={() => refreshAllData()}
                    style={{
                      padding: "7px 16px",
                      borderRadius: 5,
                      border: "1px solid rgba(76,140,100,0.4)",
                      background: "transparent",
                      color: "#4C8C64",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      transition: "all 0.2s",
                    }}
                  >
                    ↻ Refresh
                  </button>
                )}
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  style={{
                    padding: "7px 16px",
                    borderRadius: 5,
                    border: "1px solid rgba(200,170,120,0.3)",
                    background: showSettings ? "rgba(200,170,120,0.15)" : "transparent",
                    color: showSettings ? "#C8AA78" : "#8A8579",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}
                >
                  ⚙ API
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* API Settings Panel */}
        {showSettings && (
          <div style={{
            background: "linear-gradient(135deg, #23221F, #2C2A26)",
            borderBottom: "1px solid rgba(200,170,120,0.15)",
            padding: "20px 32px",
            animation: "fadeUp 0.2s ease",
          }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
              <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8A8579", marginBottom: 10, fontWeight: 600 }}>
                Financial Modeling Prep API
              </div>
              <div style={{ fontSize: 12, color: "#6A6560", marginBottom: 12, lineHeight: 1.6 }}>
                Connect a free API key from{" "}
                <a href="https://financialmodelingprep.com/developer/docs/" target="_blank" rel="noreferrer"
                  style={{ color: "#C8AA78", textDecoration: "none" }}>
                  financialmodelingprep.com
                </a>
                {" "}to pull live earnings data (EPS actuals vs. estimates, revenue, and surprise %).
                Free tier gives 250 requests/day — plenty for a watchlist this size.
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                <input
                  type="text"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Paste your FMP API key here..."
                  style={{
                    flex: 1,
                    minWidth: 260,
                    padding: "9px 14px",
                    borderRadius: 5,
                    border: "1px solid rgba(200,170,120,0.25)",
                    background: "rgba(0,0,0,0.2)",
                    color: "#F5F0E8",
                    fontSize: 13,
                    fontFamily: "'JetBrains Mono', monospace",
                    outline: "none",
                  }}
                  onKeyDown={(e) => e.key === "Enter" && connectApi()}
                />
                <button
                  onClick={connectApi}
                  style={{
                    padding: "9px 20px",
                    borderRadius: 5,
                    border: "none",
                    background: apiKeyInput.trim() ? "#C8AA78" : "rgba(200,170,120,0.3)",
                    color: apiKeyInput.trim() ? "#1C1B18" : "#8A8579",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: apiKeyInput.trim() ? "pointer" : "default",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}
                >
                  {apiKey ? "Reconnect" : "Connect & Fetch"}
                </button>
                {apiKey && (
                  <button
                    onClick={() => {
                      setApiKey("");
                      setDataSource("simulated");
                      setLastRefreshed(null);
                      const data = {};
                      MOCK_COMPANIES.forEach((c) => { data[c.ticker] = generateEarningsData(c.ticker); });
                      setEarningsData(data);
                    }}
                    style={{
                      padding: "9px 14px",
                      borderRadius: 5,
                      border: "1px solid rgba(180,70,60,0.3)",
                      background: "transparent",
                      color: "#A8453B",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    Disconnect
                  </button>
                )}
              </div>
              {apiKey && (
                <div style={{ marginTop: 10, fontSize: 11, color: "#4C8C64", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4C8C64", display: "inline-block" }} />
                  Connected — pulling live data from FMP
                </div>
              )}
            </div>
          </div>
        )}

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 32px 48px" }}>
          {/* DASHBOARD VIEW */}
          {view === "dashboard" && (
            <div style={{ animation: "fadeUp 0.4s ease" }}>
              {/* Quick Stats Row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 28 }}>
                {(() => {
                  const allData = watchlist.flatMap((t) => (earningsData[t] || []).filter((q) => q.reported));
                  const beats = allData.filter((q) => q.epsSurprise > 0).length;
                  const misses = allData.filter((q) => q.epsSurprise < 0).length;
                  const avgSurprise = allData.length ? (allData.reduce((s, q) => s + q.epsSurprise, 0) / allData.length).toFixed(1) : 0;
                  return [
                    { label: "Watchlist", value: watchlist.length, sub: "companies" },
                    { label: "EPS Beats", value: beats, sub: `of ${allData.length} quarters` },
                    { label: "EPS Misses", value: misses, sub: `of ${allData.length} quarters` },
                    { label: "Avg Surprise", value: `${avgSurprise}%`, sub: "EPS surprise" },
                  ].map((s, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E8E4DD",
                        borderRadius: 8,
                        padding: "16px 18px",
                        animation: `slideIn 0.3s ease ${i * 0.05}s both`,
                      }}
                    >
                      <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8A8579", marginBottom: 6 }}>
                        {s.label}
                      </div>
                      <div style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Playfair Display', serif", color: "#2C2A26" }}>
                        {s.value}
                      </div>
                      <div style={{ fontSize: 11, color: "#A09A90" }}>{s.sub}</div>
                    </div>
                  ));
                })()}
              </div>

              {/* Watchlist Table */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <h2
                  style={{
                    margin: 0,
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#2C2A26",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  Watchlist
                </h2>
                <button
                  onClick={() => setShowAdd(!showAdd)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 5,
                    border: "1px solid #C8AA78",
                    background: showAdd ? "#C8AA78" : "transparent",
                    color: showAdd ? "#1C1B18" : "#C8AA78",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}
                >
                  {showAdd ? "Done" : "+ Add"}
                </button>
              </div>

              {showAdd && (
                <div
                  style={{
                    marginBottom: 16,
                    padding: "14px 16px",
                    background: "#FFFFFF",
                    border: "1px dashed #D4CFC6",
                    borderRadius: 8,
                    animation: "fadeUp 0.2s ease",
                  }}
                >
                  {/* Sector filter pills */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #F0ECE6" }}>
                    {ALL_SECTORS.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSectorFilter(s)}
                        style={{
                          padding: "4px 11px",
                          borderRadius: 20,
                          border: sectorFilter === s ? "1px solid #C8AA78" : "1px solid #E8E4DD",
                          background: sectorFilter === s ? "rgba(200,170,120,0.15)" : "transparent",
                          color: sectorFilter === s ? "#8A7A5A" : "#8A8579",
                          fontSize: 11,
                          fontWeight: 600,
                          cursor: "pointer",
                          fontFamily: "'DM Sans', sans-serif",
                          transition: "all 0.15s",
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize: 10, color: "#A09A90", marginBottom: 8, letterSpacing: "0.04em" }}>
                    {availableToAdd.length} companies available · {MOCK_COMPANIES.length} total universe
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {availableToAdd.map((c) => (
                      <button
                        key={c.ticker}
                        onClick={() => toggleWatchlist(c.ticker)}
                        style={{
                          padding: "5px 12px",
                          borderRadius: 4,
                          border: "1px solid #D4CFC6",
                          background: "#FAF8F5",
                          color: "#2C2A26",
                          fontSize: 12,
                          cursor: "pointer",
                          fontFamily: "'DM Sans', sans-serif",
                          transition: "all 0.15s",
                        }}
                      >
                        + {c.ticker}
                      </button>
                    ))}
                    {availableToAdd.length === 0 && (
                      <span style={{ fontSize: 12, color: "#A09A90", fontStyle: "italic" }}>
                        All {sectorFilter} companies are in your watchlist
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {watchlist.map((ticker, i) => {
                  const company = getCompany(ticker);
                  const data = earningsData[ticker];
                  if (!company) return null;
                  const latest = data ? data.find((q) => q.reported) : null;
                  return (
                    <div
                      key={ticker}
                      onClick={() => runAnalysis(ticker)}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr auto",
                        alignItems: "center",
                        gap: 16,
                        padding: "16px 20px",
                        background: "#FFFFFF",
                        border: "1px solid #E8E4DD",
                        borderRadius: 8,
                        cursor: "pointer",
                        transition: "all 0.2s",
                        animation: `slideIn 0.3s ease ${i * 0.04}s both`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#C8AA78";
                        e.currentTarget.style.boxShadow = "0 2px 12px rgba(200,170,120,0.12)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#E8E4DD";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontWeight: 600,
                              fontSize: 15,
                              color: "#2C2A26",
                            }}
                          >
                            {ticker}
                          </span>
                          <span
                            style={{
                              fontSize: 10,
                              padding: "2px 7px",
                              borderRadius: 3,
                              background: "rgba(200,170,120,0.12)",
                              color: "#8A7A5A",
                              fontWeight: 600,
                              textTransform: "uppercase",
                              letterSpacing: "0.04em",
                            }}
                          >
                            {company.sector}
                          </span>
                        </div>
                        <div style={{ fontSize: 12, color: "#8A8579", marginTop: 3 }}>
                          {company.name} · {company.mcap}
                        </div>
                      </div>
                      {loadingData[ticker] ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ width: 12, height: 12, border: "2px solid rgba(200,170,120,0.25)", borderTopColor: "#C8AA78", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                          <span style={{ fontSize: 11, color: "#8A8579" }}>Fetching…</span>
                        </div>
                      ) : latest ? (
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <SurpriseChip value={latest.epsSurprise} label="EPS" />
                          {latest.revSurprise != null && <SurpriseChip value={latest.revSurprise} label="Rev" />}
                        </div>
                      ) : null}
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWatchlist(ticker);
                          }}
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 4,
                            border: "1px solid #E8E4DD",
                            background: "transparent",
                            color: "#A09A90",
                            fontSize: 14,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.15s",
                          }}
                          title="Remove from watchlist"
                        >
                          ×
                        </button>
                        <span style={{ color: "#C8AA78", fontSize: 16 }}>→</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* DETAIL VIEW */}
          {view === "detail" && selectedCompany && selectedData && (
            <div style={{ animation: "fadeUp 0.35s ease" }}>
              <button
                onClick={() => setView("dashboard")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "6px 0",
                  border: "none",
                  background: "none",
                  color: "#C8AA78",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  marginBottom: 20,
                }}
              >
                ← Back to Watchlist
              </button>

              {/* Company Header */}
              <div
                style={{
                  background: "linear-gradient(135deg, #1C1B18, #2C2A26)",
                  borderRadius: 10,
                  padding: "24px 28px",
                  marginBottom: 20,
                  border: "1px solid rgba(200,170,120,0.1)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#F5F0E8",
                    }}
                  >
                    {selectedTicker}
                  </h2>
                  <div>
                    <div style={{ color: "#D4CFC6", fontSize: 14, fontWeight: 500 }}>{selectedCompany.name}</div>
                    <div style={{ color: "#8A8579", fontSize: 12 }}>
                      {selectedCompany.sector} · Market Cap {selectedCompany.mcap}
                      {dataSource === "live" && (
                        <span style={{ marginLeft: 8, fontSize: 9, padding: "2px 6px", borderRadius: 8, background: "rgba(76,140,100,0.2)", color: "#4C8C64", fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                          Live Data
                        </span>
                      )}
                    </div>
                    {fetchErrors[selectedTicker] && (
                      <div style={{ color: "#A8453B", fontSize: 11, marginTop: 4 }}>
                        ⚠ {fetchErrors[selectedTicker]} — showing cached/simulated data
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* EPS Surprise Chart */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #E8E4DD",
                    borderRadius: 8,
                    padding: "18px 20px",
                  }}
                >
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8A8579", marginBottom: 12 }}>
                    EPS Surprise History
                  </div>
                  <BarChart
                    data={selectedData
                      .filter((q) => q.reported)
                      .reverse()
                      .map((q) => ({ value: q.epsSurprise, label: q.quarter.replace("20", "'") }))}
                  />
                </div>
                <div
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #E8E4DD",
                    borderRadius: 8,
                    padding: "18px 20px",
                  }}
                >
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8A8579", marginBottom: 12 }}>
                    Revenue Surprise History
                  </div>
                  <BarChart
                    data={selectedData
                      .filter((q) => q.reported && q.revSurprise != null)
                      .reverse()
                      .map((q) => ({ value: q.revSurprise, label: q.quarter.replace("20", "'") }))}
                  />
                </div>
              </div>

              {/* Quarterly Data Table */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E8E4DD",
                  borderRadius: 8,
                  overflow: "hidden",
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    padding: "14px 20px",
                    borderBottom: "1px solid #E8E4DD",
                    fontSize: 10,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#8A8579",
                    fontWeight: 600,
                  }}
                >
                  Quarterly Earnings Data
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #E8E4DD" }}>
                        {["Quarter", "EPS Est.", "EPS Act.", "EPS Δ", "Rev Est. ($B)", "Rev Act. ($B)", "Rev Δ"].map((h) => (
                          <th
                            key={h}
                            style={{
                              padding: "10px 14px",
                              textAlign: "left",
                              fontWeight: 600,
                              fontSize: 10,
                              textTransform: "uppercase",
                              letterSpacing: "0.06em",
                              color: "#8A8579",
                              background: "#FDFCFA",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {selectedData.map((q, i) => (
                        <tr
                          key={i}
                          style={{
                            borderBottom: i < selectedData.length - 1 ? "1px solid #F0ECE6" : "none",
                            background: !q.reported ? "rgba(200,170,120,0.04)" : "transparent",
                          }}
                        >
                          <td style={{ padding: "10px 14px", fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>
                            {q.quarter}
                            {!q.reported && (
                              <span
                                style={{
                                  marginLeft: 6,
                                  fontSize: 9,
                                  padding: "2px 5px",
                                  borderRadius: 3,
                                  background: "rgba(200,170,120,0.15)",
                                  color: "#8A7A5A",
                                  fontWeight: 600,
                                }}
                              >
                                EST
                              </span>
                            )}
                          </td>
                          <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                            ${q.epsEstimate}
                          </td>
                          <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                            {q.reported ? `$${q.epsActual}` : "—"}
                          </td>
                          <td style={{ padding: "10px 14px" }}>
                            {q.reported ? <SurpriseChip value={q.epsSurprise} label="" /> : "—"}
                          </td>
                          <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                            {q.revEstimate != null ? `$${q.revEstimate}B` : "—"}
                          </td>
                          <td style={{ padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}>
                            {q.revActual != null ? `$${q.revActual}B` : "—"}
                          </td>
                          <td style={{ padding: "10px 14px" }}>
                            {q.revSurprise != null ? <SurpriseChip value={q.revSurprise} label="" /> : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI Analysis */}
              <div
                ref={analysisRef}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E8E4DD",
                  borderRadius: 8,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "14px 20px",
                    borderBottom: "1px solid #E8E4DD",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: analysis[selectedTicker] ? "#4C8C64" : loading[selectedTicker] ? "#C8AA78" : "#A09A90",
                        boxShadow: loading[selectedTicker] ? "0 0 6px rgba(200,170,120,0.5)" : "none",
                        transition: "all 0.3s",
                      }}
                    />
                    <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "#8A8579", fontWeight: 600 }}>
                      AI Earnings Analysis
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setAnalysis((p) => ({ ...p, [selectedTicker]: undefined }));
                      runAnalysis(selectedTicker);
                    }}
                    disabled={loading[selectedTicker]}
                    style={{
                      padding: "5px 12px",
                      borderRadius: 4,
                      border: "1px solid #D4CFC6",
                      background: "transparent",
                      color: "#8A8579",
                      fontSize: 11,
                      cursor: loading[selectedTicker] ? "not-allowed" : "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      opacity: loading[selectedTicker] ? 0.5 : 1,
                    }}
                  >
                    ↻ Regenerate
                  </button>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  {loading[selectedTicker] && !analysis[selectedTicker] ? (
                    <Spinner />
                  ) : analysis[selectedTicker] ? (
                    <div
                      style={{
                        fontSize: 13.5,
                        lineHeight: 1.75,
                        color: "#3A3630",
                        fontFamily: "'DM Sans', sans-serif",
                        whiteSpace: "pre-wrap",
                        animation: "fadeUp 0.4s ease",
                      }}
                    >
                      {analysis[selectedTicker].split(/(\*\*[^*]+\*\*)/).map((part, i) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                          return (
                            <strong key={i} style={{ color: "#2C2A26", fontWeight: 600 }}>
                              {part.slice(2, -2)}
                            </strong>
                          );
                        }
                        return <span key={i}>{part}</span>;
                      })}
                    </div>
                  ) : (
                    <div style={{ color: "#A09A90", fontSize: 13, fontStyle: "italic" }}>
                      Click a company from your watchlist to generate an AI-powered earnings brief.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
