
// API bağlantı adresi
export const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000/api";

// Proje bilgileri
export const PROJE = {
  ad: "Şam Beach",
  arapcaAd: "شام بيتش",
  ogrenci: "Şehid Şemma",
  ogrenciNo: "260053023",
  ders: "BPR103 Web Tasarımı ve Kodlama"
};

// Menü kategorileri
export const KATEGORILER = {
  "kahve": "Sıcak İçecekler",
  "soguk-icecek": "Soğuk İçecekler",
  "tatli": "Tatlılar",
  "atistirmalik": "Atıştırmalıklar",
  "ana-yemek": "Ana Yemekler"
};

// Sipariş durumları
export const DURUMLAR = {
  "hazirlaniyor": "Hazırlanıyor",
  "hazir": "Hazır",
  "teslim-edildi": "Teslim Edildi"
};

// Yerel depolama anahtarları
export const DEPOLAMA = {
  sepet: "odev2_sepet",
  paraBirimi: "odev2_paraBirimi",
  aktifSekme: "odev2_aktifSekme",
  sonSiparis: "odev2_sonSiparis"
};

// Döviz seçenekleri
export const PARA_BIRIMLERI = [
  "TRY",
  "USD",
  "EUR",
  "GBP"
];

// Döviz API adresi
export const DOVIZ_API =
  "https://api.frankfurter.app/latest";
