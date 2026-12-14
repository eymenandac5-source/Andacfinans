# Andaç Finans

React + TypeScript arayüzü ve Express sunucusundan oluşan finansal piyasa takip uygulaması.

## Yerel çalıştırma

- Node.js 20 veya üzeri gerekir.
- `npm install`
- `.env.example` dosyasını `.env` olarak kopyalayın ve `SESSION_SECRET` değerini güçlü, rastgele bir değerle değiştirin.
- `npm run dev`

## Canlı kripto verisi

`/api/markets/crypto-live` sunucu tarafında Binance Spot API'den BTC, ETH, SOL, AVAX, XRP, LINK ve BNB için fiyat, 24 saatlik değişim, hacim ve günlük mum verilerini alır. Arayüz yaklaşık 15 saniyede bir yeniler. TRY karşılığı için Open ER API üzerinden USD/TRY kuru alınır. Bu kaynaklardan biri erişilemezse uygulama son başarılı veriyi korur veya demo verisini açıkça demo olarak işaretler.

Binance Spot ticker verisi dolaşımdaki arzı ve piyasa değerini sağlamadığından bu alanlar canlı modda boş gösterilir. Kripto fiyatları USDT kotasyonludur; USD karşılığı yaklaşık kabul edilir.

## Önemli

- Fon, BIST hisse, temettü, haber ve genel piyasa özeti bölümleri bu sürümde hâlâ demo veri içerir.
- Kripto fiyat akışı bilgilendirme amaçlıdır; emir iletimi veya yatırım tavsiyesi sunmaz.
- API anahtarları ve sırlar istemci koduna eklenmemelidir.
