import { DEMO_CRYPTO, USD_TRY_RATE, updateLiveCryptoPriceCache } from './marketData.ts';
import type { CryptoItem, PricePoint } from '../types/finance.ts';

const BINANCE_BASE = 'https://api.binance.com';
const SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'AVAXUSDT', 'XRPUSDT', 'LINKUSDT', 'BNBUSDT'];
const CACHE_TTL_MS = 12_000;

let cachedResponse: LiveCryptoResponse | null = null;
let cachedAt = 0;

export interface LiveCryptoResponse {
  isLive: boolean;
  provider: string;
  updatedAt: string | null;
  refreshIntervalSeconds: number;
  fxIsLive: boolean;
  notice: string;
  items: CryptoItem[];
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
  if (!response.ok) throw new Error(`Piyasa sağlayıcısı HTTP ${response.status} yanıtı verdi.`);
  return response.json() as Promise<T>;
}

async function getUsdTryRate(): Promise<{ rate: number; live: boolean }> {
  try {
    const data = await fetchJson<{ result?: string; rates?: { TRY?: number } }>('https://open.er-api.com/v6/latest/USD');
    const rate = Number(data.rates?.TRY);
    if (data.result === 'success' && Number.isFinite(rate) && rate > 0) return { rate, live: true };
  } catch {
    // Do not fail the crypto feed if the FX provider is temporarily unavailable.
  }
  return { rate: USD_TRY_RATE, live: false };
}

interface BinanceTicker {
  symbol: string;
  lastPrice: string;
  priceChangePercent: string;
  quoteVolume: string;
}

type BinanceKline = [number, string, string, string, string, string, number, string, number, string, string, string];

export async function getLiveCryptoMarket(force = false): Promise<LiveCryptoResponse> {
  if (!force && cachedResponse && Date.now() - cachedAt < CACHE_TTL_MS) return cachedResponse;

  try {
    const [tickers, fx] = await Promise.all([
      fetchJson<BinanceTicker[]>(`${BINANCE_BASE}/api/v3/ticker/24hr`),
      getUsdTryRate(),
    ]);
    const tickerMap = new Map(tickers.map((ticker) => [ticker.symbol, ticker]));

    const items = await Promise.all(DEMO_CRYPTO.map(async (demo) => {
      const pair = `${demo.symbol}USDT`;
      if (!SYMBOLS.includes(pair)) return { ...demo, dataSource: 'demo' as const };
      const ticker = tickerMap.get(pair);
      if (!ticker) return { ...demo, dataSource: 'demo' as const };

      const klines = await fetchJson<BinanceKline[]>(`${BINANCE_BASE}/api/v3/klines?symbol=${pair}&interval=1d&limit=30`)
        .catch(() => [] as BinanceKline[]);
      const history: PricePoint[] = klines.map((kline) => ({
        date: new Date(kline[0]).toISOString().slice(0, 10),
        value: Number(kline[4]),
      }));
      const priceUsd = Number(ticker.lastPrice);
      const firstClose = klines.length > 7 ? Number(klines[klines.length - 8][4]) : 0;
      const lastClose = klines.length ? Number(klines[klines.length - 1][4]) : priceUsd;
      const change7dPct = firstClose > 0 ? ((lastClose / firstClose) - 1) * 100 : 0;
      const volume24hUsdMillion = Number(ticker.quoteVolume) / 1_000_000;

      return {
        ...demo,
        priceUsd,
        priceTry: Number((priceUsd * fx.rate).toFixed(2)),
        change24hPct: Number(ticker.priceChangePercent),
        change7dPct: Number(change7dPct.toFixed(2)),
        // Binance spot ticker does not provide circulating supply or market cap.
        marketCapUsdBillion: 0,
        volume24hUsdMillion: Number(volume24hUsdMillion.toFixed(2)),
        circulatingSupply: 'Bu veri Binance Spot API tarafından sağlanmıyor',
        history,
        dataSource: 'live' as const,
        lastUpdatedAt: new Date().toISOString(),
        fxIsLive: fx.live,
      };
    }));

    const liveCount = items.filter((item) => item.dataSource === 'live').length;
    if (!liveCount) throw new Error('Binance tarafından desteklenen varlıklar için canlı veri alınamadı.');

    const updatedAt = new Date().toISOString();
    const response: LiveCryptoResponse = {
      isLive: liveCount === items.length,
      provider: 'Binance Spot API',
      updatedAt,
      refreshIntervalSeconds: 15,
      fxIsLive: fx.live,
      notice: `Canlı kripto fiyatları Binance Spot API üzerinden alınır. Fiyatlar USDT kotasyonludur ve USD karşılığı yaklaşık gösterilir. TRY dönüşümü ${fx.live ? 'güncel döviz kuru' : 'geçici referans kur'} kullanır. Piyasa değeri ve dolaşımdaki arz Binance Spot ticker verisinde bulunmadığından gösterilmez. Veriler gecikmeli olabilir; yatırım tavsiyesi değildir.`,
      items,
    };
    updateLiveCryptoPriceCache(items);
    cachedResponse = response;
    cachedAt = Date.now();
    return response;
  } catch (error) {
    if (cachedResponse) return { ...cachedResponse, notice: `${cachedResponse.notice} Son yenileme başarısız; son başarılı veri gösteriliyor.` };
    throw error;
  }
}
