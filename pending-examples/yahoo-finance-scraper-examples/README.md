# yahoo-finance-scraper-examples

Runnable examples (Python + JavaScript) for the [Yahoo Finance Scraper](https://apify.com/bovi/yahoo-finance-scraper) Apify actor.

Scrapes live stock quotes and historical OHLCV price data from Yahoo Finance —
stocks, ETFs, cryptocurrencies, market indices, and forex pairs. No API key,
no Yahoo Finance account, no proxy required. Two modes: real-time snapshots
and bar-level history for any date range.

## Quick start

### Python

```bash
pip install apify-client
APIFY_TOKEN=<your token> python example.py
```

### JavaScript

```bash
npm install apify-client
APIFY_TOKEN=<your token> node example.js
```

Both scripts run one `quote` call and one `history` call and print the
records. Get an Apify API token from your
[Apify Console → Settings → Integrations](https://console.apify.com/account/integrations).

## Input

| Field | Type | Default | Description |
|---|---|---|---|
| `mode` | string | `quote` | `quote` (real-time snapshot) or `history` (OHLCV bars) |
| `symbols` | array | required | Ticker symbols, e.g. `["AAPL", "BTC-USD", "^GSPC"]`. Up to 100 for quote mode. |
| `range` | string | `1mo` | History mode only: `1d`, `5d`, `1mo`, `3mo`, `6mo`, `1y`, `2y`, `5y`, `10y`, `ytd`, `max` |
| `interval` | string | `1d` | History mode only: `1m`, `2m`, `5m`, `15m`, `30m`, `60m`, `90m`, `1h`, `1d`, `1wk`, `1mo` |
| `maxItems` | integer | 1000 | Maximum total records across all symbols. `0` = no limit. |
| `adjustedClose` | boolean | `true` | History mode only: include `adj_close` (split/dividend adjusted). |
| `includePrePost` | boolean | `false` | History mode only: include pre-market and after-hours bars. |

See [`sample_output.json`](./sample_output.json) for real-shaped output — one `quote` record and one `history` bar.

## Output — unified schema, quote and history modes share one row shape

| Field | Type | Mode |
|---|---|---|
| `symbol` | string | both |
| `name`, `quote_type` | string | quote |
| `currency`, `exchange` | string | both |
| `regular_price`, `prev_close`, `open`, `day_high`, `day_low` | float | quote (`open`/`day_high`/`day_low` also carry the bar's values in history mode) |
| `volume` | integer | both |
| `market_cap`, `price_change_pct` | float | quote |
| `fifty_two_week_high`, `fifty_two_week_low` | float | quote |
| `trailing_pe`, `forward_pe`, `dividend_yield` | float | quote |
| `market_state` | string | quote — `REGULAR` / `PRE` / `POST` / `CLOSED` |
| `timestamp` | string | quote — ISO 8601 UTC quote time |
| `date` | string | history — `YYYY-MM-DD` |
| `close`, `adj_close` | float | history |
| `mode` | string | both — `"quote"` or `"history"` |
| `scraped_at` | string | both — ISO 8601 UTC run timestamp |
| `parse_confidence` | float | both — 0.0–1.0 |
| `warnings` | array | both — machine-readable warning codes |

Unused fields for a given mode are `null`, never omitted — the row shape is fixed.

## Supported symbol types

| Type | Examples |
|---|---|
| US equities | AAPL, MSFT, GOOGL, TSLA, NVDA |
| ETFs | SPY, QQQ, VTI, GLD, TLT |
| Crypto | BTC-USD, ETH-USD, SOL-USD |
| Indices | ^GSPC (S&P 500), ^DJI (Dow), ^IXIC (Nasdaq) |
| Forex | EURUSD=X, GBPUSD=X, USDJPY=X |
| International | ASML.AS, 7203.T, BABA |

## License

MIT — see [LICENSE](./LICENSE).
