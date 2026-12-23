
import {
  DOVIZ_API,
  PARA_BIRIMLERI
} from "./config.js";

// Başlangıç döviz bilgileri
let kurlar = {
  TRY: 1
};

let kurTarihi = null;
let dovizHazir = false;

// Güncel döviz kurlarını getirme
export async function kurlariGetir() {
  try {
    const parametreler = new URLSearchParams({
      from: "TRY",
      to: "USD,EUR,GBP"
    });

    const yanit = await fetch(
      `${DOVIZ_API}?${parametreler.toString()}`
    );

    if (!yanit.ok) {
      throw new Error("Döviz bilgileri alınamadı.");
    }

    const veri = await yanit.json();

    if (
      !veri.rates ||
      !["USD", "EUR", "GBP"].every(
        birim => Number.isFinite(veri.rates[birim]) &&
          veri.rates[birim] > 0
      )
    ) {
      throw new Error("Geçersiz döviz bilgileri.");
    }

    kurlar = {
      TRY: 1,
      USD: veri.rates.USD,
      EUR: veri.rates.EUR,
      GBP: veri.rates.GBP
    };

    kurTarihi = veri.date;
    dovizHazir = true;

    return {
      basarili: true,
      kurlar: { ...kurlar },
      tarih: kurTarihi
    };

  } catch (hata) {
    console.warn("Döviz bağlantı hatası:", hata);

    kurlar = { TRY: 1 };
    kurTarihi = null;
    dovizHazir = false;

    return {
      basarili: false,
      kurlar: { TRY: 1 },
      mesaj: "Döviz bilgileri alınamadı. Fiyatlar TL gösteriliyor."
    };
  }
}

// TL fiyatını başka para birimine çevirme
export function fiyatDonustur(fiyat, paraBirimi = "TRY") {
  if (
    !PARA_BIRIMLERI.includes(paraBirimi) ||
    !kurlar[paraBirimi]
  ) {
    return Number(fiyat);
  }

  return Number(fiyat) * kurlar[paraBirimi];
}

// Fiyatı biçimlendirme
export function fiyatGoster(fiyat, paraBirimi = "TRY") {
  const birim = kurlar[paraBirimi]
    ? paraBirimi
    : "TRY";

  const tutar = fiyatDonustur(fiyat, birim);

  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: birim,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(tutar);
}

// Kullanılabilir para birimleri
export function kullanilabilirParaBirimleri() {
  return PARA_BIRIMLERI.filter(
    birim => kurlar[birim] !== undefined
  );
}

// Döviz bağlantı durumu
export function dovizDurumu() {
  return {
    hazir: dovizHazir,
    tarih: kurTarihi,
    kurlar: { ...kurlar }
  };
}
