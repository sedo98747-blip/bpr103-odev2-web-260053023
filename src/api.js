
// ŞAM BEACH
// Şehid Şemma - 260053023
// BPR103 Web Tasarımı ve Kodlama

import { API_URL } from "./config.js";

// =====================================
// GENEL API ISTEK FONKSIYONU
// =====================================

async function istek(adres, secenekler = {}) {
  const ayarlar = {
    ...secenekler,
    headers: {
      ...(secenekler.body
        ? { "Content-Type": "application/json" }
        : {}),
      ...secenekler.headers
    }
  };

  let cevap;

  try {
    cevap = await fetch(
      `${API_URL}${adres}`,
      ayarlar
    );
  } catch {
    throw new Error(
      "Sunucuya bağlanılamadı. Lütfen tekrar deneyiniz."
    );
  }

  if (cevap.status === 204) {
    return null;
  }

  let veri;

  try {
    veri = await cevap.json();
  } catch {
    throw new Error(
      "Sunucudan geçersiz cevap alındı."
    );
  }

  if (!cevap.ok) {
    const hata = new Error(
      veri?.hata || `Sunucu hatası: ${cevap.status}`
    );

    hata.ayrintilar = veri?.ayrintilar || [];
    hata.status = cevap.status;

    throw hata;
  }

  return veri;
}

// =====================================
// URUN LISTELEME VE FILTRELEME
// =====================================

export function urunleriGetir(filtreler = {}) {
  const parametreler = new URLSearchParams();

  Object.entries(filtreler).forEach(
    ([anahtar, deger]) => {
      if (
        deger !== "" &&
        deger !== null &&
        deger !== undefined &&
        deger !== false
      ) {
        parametreler.set(
          anahtar,
          String(deger)
        );
      }
    }
  );

  const sorgu = parametreler.toString();

  return istek(
    `/urunler${sorgu ? `?${sorgu}` : ""}`
  );
}

// =====================================
// URUN ISTATISTIKLERI
// =====================================

export function istatistikleriGetir() {
  return istek("/urunler/istatistik");
}

// =====================================
// TEK URUN GETIRME
// =====================================

export function urunGetir(id) {
  return istek(`/urunler/${id}`);
}

// =====================================
// YENI URUN EKLEME
// =====================================

export function urunEkle(urun) {
  return istek("/urunler", {
    method: "POST",
    body: JSON.stringify(urun)
  });
}

// =====================================
// URUN GUNCELLEME
// =====================================

export function urunGuncelle(id, urun) {
  return istek(`/urunler/${id}`, {
    method: "PUT",
    body: JSON.stringify(urun)
  });
}

// =====================================
// URUN SILME
// =====================================

export function urunSil(id) {
  return istek(`/urunler/${id}`, {
    method: "DELETE"
  });
}

// =====================================
// SIPARISLERI LISTELEME
// =====================================

export function siparisleriGetir(durum = "") {
  const parametreler = new URLSearchParams();

  if (durum) {
    parametreler.set("durum", durum);
  }

  const sorgu = parametreler.toString();

  return istek(
    `/siparisler${sorgu ? `?${sorgu}` : ""}`
  );
}

// =====================================
// TEK SIPARIS GETIRME
// =====================================

export function siparisGetir(id) {
  return istek(`/siparisler/${id}`);
}

// =====================================
// YENI SIPARIS OLUSTURMA
// =====================================

export function siparisOlustur(siparis) {
  return istek("/siparisler", {
    method: "POST",
    body: JSON.stringify(siparis)
  });
}

// =====================================
// SIPARIS DURUMU GUNCELLEME
// =====================================

export function siparisGuncelle(id, durum) {
  return istek(`/siparisler/${id}`, {
    method: "PUT",
    body: JSON.stringify({ durum })
  });
}

// =====================================
// SIPARIS IPTAL ETME
// =====================================

export function siparisSil(id) {
  return istek(`/siparisler/${id}`, {
    method: "DELETE"
  });
}
