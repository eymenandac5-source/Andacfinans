import type {
  CryptoItem,
  FundItem,
  MarketSnapshot,
  NewsArticle,
  PricePoint,
  StockItem,
} from '../types/finance.ts';

function buildSeries(base: number, points: number, drift: number, volatility: number, seed: number): PricePoint[] {
  const result: PricePoint[] = [];
  let current = base;
  const now = new Date('2026-11-15T00:00:00Z');
  for (let i = points - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const wave = Math.sin((points - i + seed) * 0.48) * volatility + Math.cos((points - i) * 0.23 + seed) * (volatility * 0.45);
    current = Math.max(base * 0.55, current * (1 + drift + wave));
    result.push({
      date: d.toISOString().slice(0, 10),
      value: Number(current.toFixed(base < 10 ? 4 : 2)),
    });
  }
  return result;
}

export const USD_TRY_RATE = 34.82;
export const EUR_TRY_RATE = 37.45;

const liveCryptoPriceCache = new Map<string, { priceTry: number; dailyChangePct: number }>();

export function updateLiveCryptoPriceCache(items: CryptoItem[]): void {
  liveCryptoPriceCache.clear();
  for (const item of items) {
    if (item.dataSource === 'live' && Number.isFinite(item.priceTry) && item.priceTry > 0) {
      liveCryptoPriceCache.set(item.id, { priceTry: item.priceTry, dailyChangePct: item.change24hPct });
    }
  }
}

export const DEMO_FUNDS: FundItem[] = [
  {
    id: 'fund-aft',
    code: 'AFT',
    name: 'Ak Portföy Yeni Teknolojiler Yabancı Hisse Senedi Fonu',
    founder: 'Ak Portföy Yönetimi A.Ş.',
    category: 'Teknoloji',
    price: 0.7482,
    currency: 'TRY',
    dailyChangePct: 1.42,
    weeklyChangePct: 3.85,
    monthlyChangePct: 8.94,
    yearlyChangePct: 64.18,
    riskLevel: 6,
    managementFeePct: 2.9,
    aumMillionTry: 14820,
    investorCount: 118420,
    benchmark: '%95 NASDAQ-100 Teknoloji Endeksi + %5 BIST-KYD Repo',
    description:
      'Küresel yarı iletkenler, bulut bilişim, yapay zeka altyapısı ve kurumsal yazılım liderlerine odaklanan yüksek büyüme potansiyelli tematik yabancı hisse senedi fonu.',
    history: buildSeries(0.66, 30, 0.0042, 0.011, 1),
  },
  {
    id: 'fund-mac',
    code: 'MAC',
    name: 'Marmara Capital Hisse Senedi Fonu (HSYF)',
    founder: 'Marmara Capital Portföy Yönetimi A.Ş.',
    category: 'Hisse Senedi',
    price: 0.5194,
    currency: 'TRY',
    dailyChangePct: 0.88,
    weeklyChangePct: 2.41,
    monthlyChangePct: 6.12,
    yearlyChangePct: 52.4,
    riskLevel: 6,
    managementFeePct: 2.1,
    aumMillionTry: 8940,
    investorCount: 74210,
    benchmark: '%90 BIST 100 Getiri Endeksi + %10 BIST-KYD Mevduat TL',
    description:
      'Değer yatırımı disiplini ile Borsa İstanbul’da iskontolu işlem gören, nakit akışı güçlü ve kurumsal yönetişimi yüksek şirketlere uzun vadeli yatırım yapar.',
    history: buildSeries(0.47, 30, 0.0031, 0.009, 2),
  },
  {
    id: 'fund-yay',
    code: 'YAY',
    name: 'Yapı Kredi Portföy Yabancı Teknoloji Sektörü Hisse Senedi Fonu',
    founder: 'Yapı Kredi Portföy Yönetimi A.Ş.',
    category: 'Teknoloji',
    price: 1.2845,
    currency: 'TRY',
    dailyChangePct: 1.19,
    weeklyChangePct: 3.12,
    monthlyChangePct: 7.45,
    yearlyChangePct: 59.85,
    riskLevel: 6,
    managementFeePct: 2.75,
    aumMillionTry: 11350,
    investorCount: 95100,
    benchmark: '%95 S&P Global Technology Index + %5 BIST-KYD Repo',
    description:
      'ABD ve Avrupa teknoloji borsalarında işlem gören büyük ölçekli inovasyon şirketlerinin hisse senetlerinden oluşan çeşitlendirilmiş portföy.',
    history: buildSeries(1.16, 30, 0.0034, 0.01, 3),
  },
  {
    id: 'fund-tcd',
    code: 'TCD',
    name: 'Tacirler Portföy Değişken Fon',
    founder: 'Tacirler Portföy Yönetimi A.Ş.',
    category: 'Değişken',
    price: 2.864,
    currency: 'TRY',
    dailyChangePct: -0.46,
    weeklyChangePct: 1.15,
    monthlyChangePct: 4.92,
    yearlyChangePct: 48.1,
    riskLevel: 5,
    managementFeePct: 2.5,
    aumMillionTry: 6410,
    investorCount: 51380,
    benchmark: 'BIST-KYD 1 Aylık Mevduat TL + %4 Ek Getiri Hedefi',
    description:
      'Piyasa koşullarına göre hisse senedi, borçlanma araçları ve türev enstrümanlar arasında aktif varlık dağılımı uygulayan esnek yönetimli değişken fon.',
    history: buildSeries(2.69, 30, 0.0021, 0.008, 4),
  },
  {
    id: 'fund-kpc',
    code: 'KPC',
    name: 'Kuveyt Türk Portföy Katılım Hisse Senedi Fonu',
    founder: 'Kuveyt Türk Portföy Yönetimi A.Ş.',
    category: 'Katılım',
    price: 0.4126,
    currency: 'TRY',
    dailyChangePct: 0.64,
    weeklyChangePct: 1.94,
    monthlyChangePct: 5.38,
    yearlyChangePct: 44.72,
    riskLevel: 6,
    managementFeePct: 2.15,
    aumMillionTry: 4720,
    investorCount: 43890,
    benchmark: '%90 BIST Katılım 50 Getiri Endeksi + %10 Kira Sertifikaları',
    description:
      'Katılım finans ilkelerine uygunluk taramasından geçen Borsa İstanbul sanayi, perakende ve teknoloji şirketlerine yatırım yapan katılım hisse fonu.',
    history: buildSeries(0.38, 30, 0.0026, 0.007, 5),
  },
  {
    id: 'fund-ti2',
    code: 'TI2',
    name: 'İş Portföy BIST 100 Dışı Şirketler Hisse Senedi Fonu',
    founder: 'İş Portföy Yönetimi A.Ş.',
    category: 'Hisse Senedi',
    price: 0.6318,
    currency: 'TRY',
    dailyChangePct: -0.32,
    weeklyChangePct: 0.87,
    monthlyChangePct: 3.64,
    yearlyChangePct: 41.25,
    riskLevel: 6,
    managementFeePct: 2.4,
    aumMillionTry: 3980,
    investorCount: 38240,
    benchmark: '%90 BIST Tüm-100 Endeksi + %10 BIST-KYD Repo',
    description:
      'BIST 100 endeksi dışında kalan ancak yüksek büyüme ivmesi ve ihracat potansiyeli taşıyan orta ölçekli şirketlere odaklanan hisse fonu.',
    history: buildSeries(0.60, 30, 0.0018, 0.009, 6),
  },
  {
    id: 'fund-ppz',
    code: 'PPZ',
    name: 'Azimut Portföy Para Piyasası (TL) Fonu',
    founder: 'Azimut Portföy Yönetimi A.Ş.',
    category: 'Para Piyasası',
    price: 1.9428,
    currency: 'TRY',
    dailyChangePct: 0.14,
    weeklyChangePct: 0.96,
    monthlyChangePct: 4.18,
    yearlyChangePct: 53.9,
    riskLevel: 1,
    managementFeePct: 1.15,
    aumMillionTry: 22650,
    investorCount: 162300,
    benchmark: 'BIST-KYD ÖSBA + Ters Repo Endeksi',
    description:
      'Vadesine 184 günden az kalmış yüksek likiditeli ters repo, mevduat ve kısa vadeli borçlanma araçlarıyla düşük volatilite hedefleyen likit fon.',
    history: buildSeries(1.86, 30, 0.0014, 0.0005, 7),
  },
];

export const DEMO_CRYPTO: CryptoItem[] = [
  {
    id: 'crypto-btc',
    symbol: 'BTC',
    name: 'Bitcoin',
    category: 'Layer 1',
    priceUsd: 91450,
    priceTry: Math.round(91450 * USD_TRY_RATE),
    change24hPct: 2.84,
    change7dPct: 7.42,
    marketCapUsdBillion: 1810.4,
    volume24hUsdMillion: 48200,
    circulatingSupply: '19.78M BTC',
    description:
      'Merkeziyetsiz dijital değer saklama aracı ve Proof-of-Work mutabakat ağıyla çalışan en yüksek piyasa değerine sahip kripto varlık.',
    history: buildSeries(83500, 30, 0.0032, 0.018, 11),
  },
  {
    id: 'crypto-eth',
    symbol: 'ETH',
    name: 'Ethereum',
    category: 'Layer 1',
    priceUsd: 3185,
    priceTry: Math.round(3185 * USD_TRY_RATE),
    change24hPct: 1.96,
    change7dPct: 5.18,
    marketCapUsdBillion: 383.6,
    volume24hUsdMillion: 24900,
    circulatingSupply: '120.4M ETH',
    description:
      'Akıllı sözleşmeler, merkeziyetsiz finans (DeFi) protokolleri ve kurumsal tokenizasyon altyapısı için lider Katman-1 blokzincir ağı.',
    history: buildSeries(2920, 30, 0.0029, 0.02, 12),
  },
  {
    id: 'crypto-sol',
    symbol: 'SOL',
    name: 'Solana',
    category: 'Layer 1',
    priceUsd: 214.6,
    priceTry: Math.round(214.6 * USD_TRY_RATE),
    change24hPct: 4.15,
    change7dPct: 11.3,
    marketCapUsdBillion: 101.8,
    volume24hUsdMillion: 7450,
    circulatingSupply: '474.2M SOL',
    description:
      'Yüksek işlem kapasitesi ve düşük gecikme süresiyle merkeziyetsiz borsalar ve tüketici uygulamaları için optimize edilmiş blokzincir ekosistemi.',
    history: buildSeries(184, 30, 0.0052, 0.025, 13),
  },
  {
    id: 'crypto-avax',
    symbol: 'AVAX',
    name: 'Avalanche',
    category: 'Layer 1',
    priceUsd: 35.4,
    priceTry: Math.round(35.4 * USD_TRY_RATE),
    change24hPct: -1.34,
    change7dPct: 2.9,
    marketCapUsdBillion: 14.5,
    volume24hUsdMillion: 690,
    circulatingSupply: '409.6M AVAX',
    description:
      'Alt-ağ (Subnet) mimarisi ile kurumsal finans kurumlarının özel blokzincir ağları kurmasına olanak tanıyan akıllı sözleşme platformu.',
    history: buildSeries(33.2, 30, 0.0022, 0.022, 14),
  },
  {
    id: 'crypto-xrp',
    symbol: 'XRP',
    name: 'XRP',
    category: 'Ödeme',
    priceUsd: 0.892,
    priceTry: Number((0.892 * USD_TRY_RATE).toFixed(2)),
    change24hPct: 6.12,
    change7dPct: 18.4,
    marketCapUsdBillion: 50.8,
    volume24hUsdMillion: 4120,
    circulatingSupply: '56.9B XRP',
    description:
      'Sınır ötesi kurumsal ödemeler ve likidite transferlerinde düşük maliyetli mutabakat sağlamak üzere tasarlanmış dijital varlık.',
    history: buildSeries(0.71, 30, 0.0074, 0.024, 15),
  },
  {
    id: 'crypto-link',
    symbol: 'LINK',
    name: 'Chainlink',
    category: 'Altyapı',
    priceUsd: 14.85,
    priceTry: Number((14.85 * USD_TRY_RATE).toFixed(2)),
    change24hPct: -0.78,
    change7dPct: 4.05,
    marketCapUsdBillion: 9.3,
    volume24hUsdMillion: 520,
    circulatingSupply: '626.8M LINK',
    description:
      'Blokzincirler arası veri akışı (CCIP) ve gerçek dünya fiyat beslemeleri sunan merkeziyetsiz oracle altyapısı.',
    history: buildSeries(13.8, 30, 0.0025, 0.019, 16),
  },
  {
    id: 'crypto-bnb',
    symbol: 'BNB',
    name: 'BNB',
    category: 'Layer 1',
    priceUsd: 628.4,
    priceTry: Math.round(628.4 * USD_TRY_RATE),
    change24hPct: 0.94,
    change7dPct: 3.12,
    marketCapUsdBillion: 91.2,
    volume24hUsdMillion: 1890,
    circulatingSupply: '145.1M BNB',
    description:
      'BNB Smart Chain ağında işlem ücretleri, doğrulayıcı staking ve ekosistem yönetişiminde kullanılan yerel varlık.',
    history: buildSeries(595, 30, 0.0018, 0.014, 17),
  },
];

export const DEMO_STOCKS: StockItem[] = [
  {
    id: 'stock-tuprs',
    ticker: 'TUPRS',
    name: 'Tüpraş - Türkiye Petrol Rafinerileri A.Ş.',
    sector: 'Enerji ve Rafineri',
    priceTry: 162.4,
    dailyChangePct: 1.85,
    monthlyChangePct: 6.72,
    yearlyChangePct: 24.5,
    dividendYieldPct: 9.42,
    payoutRatioPct: 68.5,
    peRatio: 7.4,
    pbRatio: 1.38,
    marketCapBillionTry: 312.9,
    nextDividendDate: '2027-04-03',
    lastDividendPerShareTry: 11.94,
    revenueGrowthPct: 18.4,
    netMarginPct: 7.2,
    roePct: 26.8,
    companySummary:
      'Türkiye’nin en büyük sanayi kuruluşu olan Tüpraş, dört rafinerisi ve yüksek nakit yaratma kapasitesiyle Borsa İstanbul’un düzenli temettü ödeyen ana hisselerinden biridir.',
    history: buildSeries(148, 30, 0.0031, 0.012, 21),
    dividendHistory: [
      { year: 2026, exDate: '2026-09-28', paymentDate: '2026-10-01', grossPerShareTry: 11.94, netPerShareTry: 10.75, yieldAtExPct: 7.48, status: 'Ödendi' },
      { year: 2026, exDate: '2026-04-03', paymentDate: '2026-04-07', grossPerShareTry: 10.37, netPerShareTry: 9.33, yieldAtExPct: 6.12, status: 'Ödendi' },
      { year: 2025, exDate: '2025-09-27', paymentDate: '2025-10-01', grossPerShareTry: 11.93, netPerShareTry: 10.74, yieldAtExPct: 7.15, status: 'Ödendi' },
      { year: 2025, exDate: '2025-04-03', paymentDate: '2025-04-05', grossPerShareTry: 10.38, netPerShareTry: 9.34, yieldAtExPct: 5.95, status: 'Ödendi' },
      { year: 2024, exDate: '2024-03-10', paymentDate: '2024-03-14', grossPerShareTry: 6.49, netPerShareTry: 5.84, yieldAtExPct: 6.84, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-froto',
    ticker: 'FROTO',
    name: 'Ford Otomotiv Sanayi A.Ş.',
    sector: 'Otomotiv',
    priceTry: 1042.0,
    dailyChangePct: 2.15,
    monthlyChangePct: 8.4,
    yearlyChangePct: 31.2,
    dividendYieldPct: 6.85,
    payoutRatioPct: 54.0,
    peRatio: 9.8,
    pbRatio: 3.12,
    marketCapBillionTry: 365.6,
    nextDividendDate: '2026-12-04',
    lastDividendPerShareTry: 43.3,
    revenueGrowthPct: 24.1,
    netMarginPct: 8.9,
    roePct: 38.4,
    companySummary:
      'Avrupa ticari araç üretiminin kritik üssü olan Ford Otosan, ihracat ağırlıklı döviz bazlı gelir yapısı ve yılda iki kez temettü ödeme geleneğiyle öne çıkar.',
    history: buildSeries(955, 30, 0.0029, 0.013, 22),
    dividendHistory: [
      { year: 2026, exDate: '2026-12-04', paymentDate: '2026-12-08', grossPerShareTry: 28.5, netPerShareTry: 25.65, yieldAtExPct: 2.74, status: 'Planlanan' },
      { year: 2026, exDate: '2026-04-04', paymentDate: '2026-04-08', grossPerShareTry: 43.3, netPerShareTry: 38.97, yieldAtExPct: 4.18, status: 'Ödendi' },
      { year: 2025, exDate: '2025-11-22', paymentDate: '2025-11-26', grossPerShareTry: 14.25, netPerShareTry: 12.83, yieldAtExPct: 1.48, status: 'Ödendi' },
      { year: 2025, exDate: '2025-04-08', paymentDate: '2025-04-12', grossPerShareTry: 43.3, netPerShareTry: 38.97, yieldAtExPct: 4.22, status: 'Ödendi' },
      { year: 2024, exDate: '2024-10-30', paymentDate: '2024-11-01', grossPerShareTry: 29.75, netPerShareTry: 26.78, yieldAtExPct: 4.95, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-doas',
    ticker: 'DOAS',
    name: 'Doğuş Otomotiv Servis ve Ticaret A.Ş.',
    sector: 'Otomotiv',
    priceTry: 238.5,
    dailyChangePct: -0.92,
    monthlyChangePct: 2.1,
    yearlyChangePct: 15.8,
    dividendYieldPct: 10.65,
    payoutRatioPct: 72.0,
    peRatio: 5.2,
    pbRatio: 1.15,
    marketCapBillionTry: 52.4,
    nextDividendDate: '2026-12-18',
    lastDividendPerShareTry: 18.18,
    revenueGrowthPct: 11.8,
    netMarginPct: 10.4,
    roePct: 31.2,
    companySummary:
      'Türkiye otomotiv distribütörlüğünün lider oyuncularından Doğuş Otomotiv, yüksek temettü dağıtım oranı ve güçlü serbest nakit akışıyla temettü yatırımcılarının odağında yer alır.',
    history: buildSeries(228, 30, 0.0014, 0.014, 23),
    dividendHistory: [
      { year: 2026, exDate: '2026-12-18', paymentDate: '2026-12-22', grossPerShareTry: 12.5, netPerShareTry: 11.25, yieldAtExPct: 5.24, status: 'Planlanan' },
      { year: 2026, exDate: '2026-04-19', paymentDate: '2026-04-23', grossPerShareTry: 18.18, netPerShareTry: 16.36, yieldAtExPct: 7.12, status: 'Ödendi' },
      { year: 2025, exDate: '2025-04-19', paymentDate: '2025-04-23', grossPerShareTry: 22.72, netPerShareTry: 20.45, yieldAtExPct: 8.64, status: 'Ödendi' },
      { year: 2024, exDate: '2024-08-29', paymentDate: '2024-09-01', grossPerShareTry: 11.36, netPerShareTry: 10.22, yieldAtExPct: 4.82, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-enjsa',
    ticker: 'ENJSA',
    name: 'Enerjisa Enerji A.Ş.',
    sector: 'Elektrik Dağıtım',
    priceTry: 64.85,
    dailyChangePct: 0.74,
    monthlyChangePct: 4.6,
    yearlyChangePct: 29.4,
    dividendYieldPct: 5.88,
    payoutRatioPct: 62.0,
    peRatio: 11.2,
    pbRatio: 1.44,
    marketCapBillionTry: 76.6,
    nextDividendDate: '2027-04-16',
    lastDividendPerShareTry: 3.65,
    revenueGrowthPct: 21.3,
    netMarginPct: 6.1,
    roePct: 21.5,
    companySummary:
      'Türkiye’nin lider elektrik dağıtım ve perakende satış şirketi Enerjisa, regüle tarife modeli sayesinde öngörülebilir nakit akışı ve istikrarlı temettü politikası sunar.',
    history: buildSeries(60.5, 30, 0.0023, 0.01, 24),
    dividendHistory: [
      { year: 2026, exDate: '2026-04-16', paymentDate: '2026-04-20', grossPerShareTry: 3.65, netPerShareTry: 3.29, yieldAtExPct: 5.75, status: 'Ödendi' },
      { year: 2025, exDate: '2025-04-16', paymentDate: '2025-04-18', grossPerShareTry: 2.79, netPerShareTry: 2.51, yieldAtExPct: 4.88, status: 'Ödendi' },
      { year: 2024, exDate: '2024-04-11', paymentDate: '2024-04-13', grossPerShareTry: 2.3, netPerShareTry: 2.07, yieldAtExPct: 6.1, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-ttrak',
    ticker: 'TTRAK',
    name: 'Türk Traktör ve Ziraat Makineleri A.Ş.',
    sector: 'Sanayi ve Tarım',
    priceTry: 786.0,
    dailyChangePct: 1.12,
    monthlyChangePct: 3.9,
    yearlyChangePct: 19.6,
    dividendYieldPct: 8.15,
    payoutRatioPct: 70.0,
    peRatio: 8.6,
    pbRatio: 3.45,
    marketCapBillionTry: 78.6,
    nextDividendDate: '2027-04-02',
    lastDividendPerShareTry: 62.95,
    revenueGrowthPct: 15.2,
    netMarginPct: 12.6,
    roePct: 44.1,
    companySummary:
      'Yurt içi pazar liderliği ve güçlü ihracat hacmiyle Türk Traktör, BIST Temettü Endeksi’nde yüksek özsermaye kârlılığı ve kesintisiz temettü geçmişiyle bilinir.',
    history: buildSeries(740, 30, 0.0021, 0.011, 25),
    dividendHistory: [
      { year: 2026, exDate: '2026-04-02', paymentDate: '2026-04-06', grossPerShareTry: 62.95, netPerShareTry: 56.66, yieldAtExPct: 7.82, status: 'Ödendi' },
      { year: 2025, exDate: '2025-04-02', paymentDate: '2025-04-04', grossPerShareTry: 62.96, netPerShareTry: 56.66, yieldAtExPct: 7.45, status: 'Ödendi' },
      { year: 2024, exDate: '2024-03-31', paymentDate: '2024-04-04', grossPerShareTry: 39.26, netPerShareTry: 35.33, yieldAtExPct: 6.72, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-eregl',
    ticker: 'EREGL',
    name: 'Ereğli Demir ve Çelik Fabrikaları T.A.Ş.',
    sector: 'Metal Ana Sanayi',
    priceTry: 51.4,
    dailyChangePct: -1.15,
    monthlyChangePct: 1.85,
    yearlyChangePct: 18.2,
    dividendYieldPct: 4.12,
    payoutRatioPct: 48.0,
    peRatio: 13.4,
    pbRatio: 0.92,
    marketCapBillionTry: 179.9,
    nextDividendDate: '2027-05-15',
    lastDividendPerShareTry: 1.95,
    revenueGrowthPct: 14.0,
    netMarginPct: 7.8,
    roePct: 11.4,
    companySummary:
      'Türkiye’nin en büyük yassı çelik üreticisi Erdemir, entegre tesis yatırımları ve döviz bazlı fiyatlama gücü ile sanayi döngülerinde kilit gösterge şirketlerden biridir.',
    history: buildSeries(49.2, 30, 0.0015, 0.013, 26),
    dividendHistory: [
      { year: 2026, exDate: '2026-05-18', paymentDate: '2026-05-22', grossPerShareTry: 1.95, netPerShareTry: 1.76, yieldAtExPct: 3.9, status: 'Ödendi' },
      { year: 2025, exDate: '2025-05-20', paymentDate: '2025-05-23', grossPerShareTry: 0.5, netPerShareTry: 0.45, yieldAtExPct: 1.12, status: 'Ödendi' },
      { year: 2022, exDate: '2022-03-22', paymentDate: '2022-03-24', grossPerShareTry: 4.45, netPerShareTry: 4.01, yieldAtExPct: 13.4, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-bimas',
    ticker: 'BIMAS',
    name: 'BİM Birleşik Mağazalar A.Ş.',
    sector: 'Perakende Ticaret',
    priceTry: 548.5,
    dailyChangePct: 0.55,
    monthlyChangePct: 5.2,
    yearlyChangePct: 46.8,
    dividendYieldPct: 2.75,
    payoutRatioPct: 42.0,
    peRatio: 15.6,
    pbRatio: 4.18,
    marketCapBillionTry: 333.0,
    nextDividendDate: '2026-12-10',
    lastDividendPerShareTry: 10.0,
    revenueGrowthPct: 34.6,
    netMarginPct: 4.4,
    roePct: 32.5,
    companySummary:
      'Yüksek mağaza ağı verimliliği ve borçsuz bilançosu ile BİM, enflasyonist ortamlarda nakit akışını koruyan ve düzenli temettü dağıtan savunmacı perakende lideridir.',
    history: buildSeries(510, 30, 0.0025, 0.009, 27),
    dividendHistory: [
      { year: 2026, exDate: '2026-12-10', paymentDate: '2026-12-14', grossPerShareTry: 6.0, netPerShareTry: 5.4, yieldAtExPct: 1.09, status: 'Planlanan' },
      { year: 2026, exDate: '2026-06-12', paymentDate: '2026-06-16', grossPerShareTry: 10.0, netPerShareTry: 9.0, yieldAtExPct: 1.88, status: 'Ödendi' },
      { year: 2025, exDate: '2025-12-18', paymentDate: '2025-12-20', grossPerShareTry: 4.0, netPerShareTry: 3.6, yieldAtExPct: 0.92, status: 'Ödendi' },
    ],
  },
  {
    id: 'stock-sise',
    ticker: 'SISE',
    name: 'Türkiye Şişe ve Cam Fabrikaları A.Ş.',
    sector: 'Cam ve Kimyasallar',
    priceTry: 44.18,
    dailyChangePct: 0.36,
    monthlyChangePct: 2.95,
    yearlyChangePct: 12.4,
    dividendYieldPct: 2.15,
    payoutRatioPct: 28.0,
    peRatio: 10.9,
    pbRatio: 0.85,
    marketCapBillionTry: 135.3,
    nextDividendDate: '2027-05-28',
    lastDividendPerShareTry: 0.72,
    revenueGrowthPct: 16.5,
    netMarginPct: 9.1,
    roePct: 14.2,
    companySummary:
      'Küresel ölçekte dört kıtada üretim yapan Şişecam, soda külü ve düz cam segmentlerindeki lider konumuyla uzun vadeli kurumsal portföylerin temel bileşenlerindendir.',
    history: buildSeries(42.1, 30, 0.0015, 0.011, 28),
    dividendHistory: [
      { year: 2026, exDate: '2026-05-29', paymentDate: '2026-06-02', grossPerShareTry: 0.72, netPerShareTry: 0.65, yieldAtExPct: 1.65, status: 'Ödendi' },
      { year: 2025, exDate: '2025-05-31', paymentDate: '2025-06-04', grossPerShareTry: 0.72, netPerShareTry: 0.65, yieldAtExPct: 1.52, status: 'Ödendi' },
    ],
  },
];

export const DEMO_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'TCMB Enflasyon Raporu Sonrası Bankacılık ve Sanayi Endekslerinde Seçici Alımlar Hızlandı',
    category: 'Türkiye Ekonomisi',
    source: 'Andaç Ekonomi Masası',
    publishedAt: '2026-11-15T08:30:00Z',
    readTimeMin: 4,
    imageKey: 'turkey_economy',
    relatedTickers: ['TUPRS', 'BIMAS', 'FROTO'],
    summary:
      'Merkez Bankası’nın dezenflasyon patikasına ilişkin öngörülebilirlik vurgusu, Borsa İstanbul’da orta vadeli yabancı kurumsal ilgisini destekliyor.',
    content: [
      'Türkiye Cumhuriyet Merkez Bankası tarafından yayımlanan son Enflasyon Raporu sunumunda sıkı para politikası duruşunun kararlılıkla sürdürüleceğine yönelik mesajlar, finansal istikrar beklentilerini güçlendirdi.',
      'Raporun ardından sabit getirili menkul kıymetler piyasasında uzun vadeli tahvil faizleri yatay bir dengede kalırken, Borsa İstanbul’da özellikle güçlü nakit pozisyonuna sahip ve düzenli temettü ödeyen sanayi şirketlerine yönelik kurumsal talep artışı gözlemlendi.',
      'Analistler, önümüzdeki çeyrekte şirketlerin finansman maliyetlerindeki dengelenme ile birlikte ihracat odaklı otomotiv, perakende ve enerji dağıtım sektörlerinin marjlarını koruyabileceğini değerlendiriyor.',
    ],
  },
  {
    id: 'news-2',
    title: 'Küresel Merkez Bankaları Faiz Patikasında Veri Odaklı Temkinli Duruşu Koruyor',
    category: 'Merkez Bankaları',
    source: 'Küresel Piyasalar Bülteni',
    publishedAt: '2026-11-15T06:45:00Z',
    readTimeMin: 5,
    imageKey: 'central_banks',
    relatedTickers: ['AFT', 'YAY'],
    summary:
      'Fed ve Avrupa Merkez Bankası yetkilileri, çekirdek hizmet enflasyonundaki katılığı izlerken faiz indirim hızını büyüme verilerine göre kalibre ediyor.',
    content: [
      'ABD Merkez Bankası (Fed) ve Avrupa Merkez Bankası (ECB) üyelerinden gelen son açıklamalar, para politikasında gevşeme adımlarının aceleye getirilmeyeceğine işaret etti.',
      'ABD 10 yıllık Hazine tahvili getirilerindeki oynaklık teknoloji hisselerinde kısa vadeli kâr realizasyonlarını tetiklese de bilanço kârlılığı yüksek büyük ölçekli teknoloji şirketlerine olan kurumsal akımlar devam ediyor.',
      'Uzmanlar, küresel varlık dağılımında dengeli hisse-tahvil ağırlığının ve döviz bazlı tematik fonların portföy dayanıklılığı açısından önemini koruduğunu belirtiyor.',
    ],
  },
  {
    id: 'news-3',
    title: 'Kurumsal Saklama Talebi Artarken Bitcoin ve Ethereum Ağlarında Hacim Genişliyor',
    category: 'Kripto Para',
    source: 'Dijital Varlık Araştırma',
    publishedAt: '2026-11-14T19:15:00Z',
    readTimeMin: 4,
    imageKey: 'crypto_market',
    relatedTickers: ['BTC', 'ETH', 'SOL'],
    summary:
      'Spot ETF girişleri ve kurumsal soğuk cüzdan saklama altyapılarındaki genişleme, önde gelen kripto varlıklarda likidite derinliğini artırıyor.',
    content: [
      'Küresel dijital varlık piyasalarında haftalık net kurumsal girişlerin art arda dördüncü haftada da pozitif bölgede kalması, Bitcoin fiyatının psikolojik direnç bölgelerinin üzerinde tutunmasını sağladı.',
      'Ethereum tarafında ise Katman-2 ölçeklenme çözümlerindeki işlem hacmi rekor seviyelere ulaşırken, kurumsal varlık yöneticilerinin tokenize hazine bonosu ürünleri için Ethereum ağını tercih etmesi dikkat çekiyor.',
      'Piyasa uzmanları, kripto varlıkların yüksek volatilite profili nedeniyle toplam portföy risk bütçesi çerçevesinde kademeli ve disiplinli pozisyon yönetiminin kritik olduğunu hatırlatıyor.',
    ],
  },
  {
    id: 'news-4',
    title: 'BIST Temettü Endeksi Şirketlerinden 2026 Son Çeyrek Dağıtım Takvimi Güncellemeleri',
    category: 'Borsa',
    source: 'Borsa İstanbul Analiz',
    publishedAt: '2026-11-14T14:20:00Z',
    readTimeMin: 3,
    imageKey: 'global_markets',
    relatedTickers: ['FROTO', 'DOAS', 'BIMAS'],
    summary:
      'Otomotiv ve gıda perakendesi sektörlerindeki öncü şirketler, yılın ikinci dönem kâr payı avansı ve temettü ödeme tarihlerini KAP üzerinden paylaştı.',
    content: [
      'Borsa İstanbul’da düzenli temettü ödeme alışkanlığı ile öne çıkan Ford Otosan, Doğuş Otomotiv ve BİM Birleşik Mağazalar, Aralık ayında gerçekleştirilecek nakit kâr payı ödemelerine ilişkin takvimlerini netleştirdi.',
      'Yüksek faiz ortamında bile güçlü işletme sermayesi yönetimi sayesinde net nakit üreten şirketlerin temettü verimleri, uzun vadeli bireysel emeklilik ve yatırım fonlarının portföy tercihlerinde belirleyici rol oynuyor.',
      'Temettü yatırımcılarının hak kullanım (ex-dividend) tarihlerinden önceki işlem gününü dikkate alarak nakit akışı planlaması yapmaları önem taşıyor.',
    ],
  },
  {
    id: 'news-5',
    title: 'TEFAS Yatırım Fonlarında Teknoloji ve Katılım Fonlarına Net Girişler Sürüyor',
    category: 'Yatırım Fonları',
    source: 'Fon Analiz Merkezi',
    publishedAt: '2026-11-14T10:10:00Z',
    readTimeMin: 4,
    imageKey: 'global_markets',
    relatedTickers: ['AFT', 'MAC', 'KPC', 'PPZ'],
    summary:
      'Bireysel yatırımcı sayısı yükselmeye devam ederken, para piyasası fonlarının yanı sıra tematik teknoloji ve hisse fonları öne çıkıyor.',
    content: [
      'Son bir ayda TEFAS platformu üzerinden işlem gören yatırım fonlarının toplam portföy büyüklüğü yeni bir eşiği aşarken, yatırımcıların tek hisse riski yerine profesyonel portföy yönetimini tercih ettiği görülüyor.',
      'Para piyasası fonları kısa vadeli likidite yönetimi için ana park alanı olmayı sürdürürken, orta ve uzun vadeli birikimlerde yabancı teknoloji fonları ve yerli değer odaklı hisse senedi fonları öne çıkıyor.',
    ],
  },
  {
    id: 'news-6',
    title: 'Tüpraş ve Enerjisa Yenilenebilir Enerji Yatırımlarında Kapasite Artış Hedeflerini Yükseltti',
    category: 'Şirket Haberleri',
    source: 'Sanayi & Enerji Raporu',
    publishedAt: '2026-11-13T16:40:00Z',
    readTimeMin: 4,
    imageKey: 'energy_industry',
    relatedTickers: ['TUPRS', 'ENJSA'],
    summary:
      'Sürdürülebilir enerji dönüşümü kapsamında sıfır karbonlu elektrik üretimi ve yeşil hidrojen projelerine ayrılan sermaye harcamaları hızlanıyor.',
    content: [
      'Türkiye’nin enerji dönüşümünde öncü rol üstlenen Tüpraş ve Enerjisa, 2030 stratejik dönüşüm planları doğrultusunda rüzgar ve güneş enerjisi santrali yatırımlarını hızlandırdı.',
      'Şirket yönetimlerinin paylaştığı sunumlara göre yeşil enerji yatırımlarının uzun vadede FAVÖK marjlarına istikrarlı katkı sunması ve karbon maliyetlerine karşı doğal koruma sağlaması bekleniyor.',
    ],
  },
  {
    id: 'news-7',
    title: 'Avrupa ve Asya İmalat PMI Verileri Küresel Büyüme Görünümünde Ayrışmaya İşaret Ediyor',
    category: 'Dünya Ekonomisi',
    source: 'Makro Strateji Notu',
    publishedAt: '2026-11-13T09:00:00Z',
    readTimeMin: 3,
    imageKey: 'turkey_economy',
    relatedTickers: ['EREGL', 'SISE'],
    summary:
      'Euro Bölgesi sanayi aktivitesindeki yavaşlamaya karşın ABD hizmet sektörü ve Asya teknoloji ihracatı küresel ticareti dengeliyor.',
    content: [
      'Küresel satın alma yöneticileri endeksleri (PMI), imalat sanayi ile hizmet sektörü arasındaki büyüme farkının yılın son çeyreğinde de devam ettiğini ortaya koydu.',
      'Küresel çelik ve cam talebindeki toparlanma sinyalleri, Avrupa’ya ihracat yapan Türk sanayi şirketlerinin sipariş defterleri açısından yakından izleniyor.',
    ],
  },
];

export const MARKET_SNAPSHOT: MarketSnapshot = {
  isDemo: true,
  dataSourceNotice:
    'Gösterilen piyasa fiyatları, fon değerleri ve endeks verileri gösterim amaçlı DEMO veri setidir. Gerçek borsa veya aracı kurum emri iletilmez.',
  usdTryRate: USD_TRY_RATE,
  eurTryRate: EUR_TRY_RATE,
  bist100: { value: 9428.65, changePct: 1.34 },
  gramGoldTry: { value: 2948.4, changePct: 0.78 },
  demoPortfolioSeries: buildSeries(980000, 30, 0.0042, 0.0085, 99),
  topMovers: [
    { id: 'crypto-xrp', symbol: 'XRP', name: 'XRP', assetType: 'crypto', priceLabel: '$0,89', changePct: 6.12 },
    { id: 'crypto-sol', symbol: 'SOL', name: 'Solana', assetType: 'crypto', priceLabel: '$214,60', changePct: 4.15 },
    { id: 'stock-froto', symbol: 'FROTO', name: 'Ford Otosan', assetType: 'stock', priceLabel: '₺1.042,00', changePct: 2.15 },
    { id: 'stock-tuprs', symbol: 'TUPRS', name: 'Tüpraş', assetType: 'stock', priceLabel: '₺162,40', changePct: 1.85 },
    { id: 'crypto-avax', symbol: 'AVAX', name: 'Avalanche', assetType: 'crypto', priceLabel: '$35,40', changePct: -1.34 },
    { id: 'stock-eregl', symbol: 'EREGL', name: 'Erdemir', assetType: 'stock', priceLabel: '₺51,40', changePct: -1.15 },
    { id: 'stock-doas', symbol: 'DOAS', name: 'Doğuş Otomotiv', assetType: 'stock', priceLabel: '₺238,50', changePct: -0.92 },
    { id: 'fund-tcd', symbol: 'TCD', name: 'Tacirler Değişken', assetType: 'fund', priceLabel: '₺2,8640', changePct: -0.46 },
  ],
};

export function findAssetPriceTry(
  assetType: 'fund' | 'crypto' | 'stock',
  assetId: string
): { symbol: string; name: string; priceTry: number; dailyChangePct: number } | null {
  if (assetType === 'fund') {
    const f = DEMO_FUNDS.find((item) => item.id === assetId);
    if (!f) return null;
    return { symbol: f.code, name: f.name, priceTry: f.price, dailyChangePct: f.dailyChangePct };
  }
  if (assetType === 'crypto') {
    const live = liveCryptoPriceCache.get(assetId);
    const c = DEMO_CRYPTO.find((item) => item.id === assetId);
    if (live && c) return { symbol: c.symbol, name: c.name, priceTry: live.priceTry, dailyChangePct: live.dailyChangePct };
    if (!c) return null;
    return { symbol: c.symbol, name: c.name, priceTry: c.priceTry, dailyChangePct: c.change24hPct };
  }
  const s = DEMO_STOCKS.find((item) => item.id === assetId);
  if (!s) return null;
  return { symbol: s.ticker, name: s.name, priceTry: s.priceTry, dailyChangePct: s.dailyChangePct };
}
