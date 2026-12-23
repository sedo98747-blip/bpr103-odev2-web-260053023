
import { KATEGORILER, DURUMLAR } from "./config.js";
import { fiyatGoster } from "./doviz.js";

// HTML güvenliği
export function guvenliMetin(deger) {
  return String(deger ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Kategori simgeleri
const simgeler = {
  "kahve": "☕",
  "soguk-icecek": "🍹",
  "tatli": "🍰",
  "atistirmalik": "🥙",
  "ana-yemek": "🍽️"
};

// Ürün kartı oluşturma
export function urunKarti(urun, paraBirimi = "TRY") {
  return `
    <article class="urun-karti">

      <div class="urun-gorsel">
        ${simgeler[urun.kategori] || "🍴"}
      </div>

      <div class="urun-icerik">

        <span class="kategori">
          ${guvenliMetin(KATEGORILER[urun.kategori])}
        </span>

        <h3>${guvenliMetin(urun.ad)}</h3>

        <p>${guvenliMetin(urun.aciklama)}</p>

        <div class="etiketler">

          ${urun.vejetaryen
            ? '<span class="vejetaryen">🌿 Vejetaryen</span>'
            : ""}

          ${urun.stokta
            ? '<span class="stok-var">Stokta var</span>'
            : '<span class="stok-yok">Stokta yok</span>'}

        </div>

        <div class="urun-alt">

          <strong class="fiyat">
            ${fiyatGoster(urun.fiyat, paraBirimi)}
          </strong>

          <button
            type="button"
            class="sepet-ekle"
            data-id="${Number(urun.id)}"
            ${urun.stokta ? "" : "disabled"}
          >
            ${urun.stokta ? "Sepete Ekle +" : "Tükendi"}
          </button>

        </div>
      </div>
    </article>
  `;
}

// Yükleniyor ekranı
export function yukleniyor(
  mesaj = "Bilgiler yükleniyor..."
) {
  return `
    <div class="yukleniyor" role="status">
      <div class="spinner"></div>
      <p>${guvenliMetin(mesaj)}</p>
    </div>
  `;
}

// Hata ekranı
export function hataEkrani(hata) {
  const mesaj = hata instanceof Error
    ? hata.message
    : hata;

  const ayrintilar = Array.isArray(hata?.ayrintilar)
    ? hata.ayrintilar
    : [];

  return `
    <div class="hata-kutusu" role="alert">
      <span>⚠️</span>
      <h3>Bir hata oluştu</h3>
      <p>${guvenliMetin(mesaj)}</p>

      ${ayrintilar.length
        ? `<ul>${ayrintilar.map(
            a => `<li>${guvenliMetin(a)}</li>`
          ).join("")}</ul>`
        : ""}
    </div>
  `;
}

// Boş liste ekranı
export function bosEkran(
  mesaj = "Gösterilecek bilgi bulunamadı."
) {
  return `
    <div class="bos-kutu">
      <span>📋</span>
      <p>${guvenliMetin(mesaj)}</p>
    </div>
  `;
}

// Başarı ekranı
export function basariEkrani(mesaj) {
  return `
    <div class="basari-kutusu" role="status">
      <span>✓</span>
      <p>${guvenliMetin(mesaj)}</p>
    </div>
  `;
}

// Bildirim gösterme
export function bildirim(mesaj, tur = "basari") {
  const eski = document.querySelector(".bildirim");

  if (eski) {
    eski.remove();
  }

  const kutu = document.createElement("div");

  kutu.className = tur === "hata"
    ? "bildirim hata"
    : "bildirim basari";

  kutu.setAttribute("role", "status");

  kutu.textContent =
    `${tur === "hata" ? "⚠️" : "✓"} ${mesaj}`;

  document.body.appendChild(kutu);

  setTimeout(() => {
    kutu.remove();
  }, 3500);
}

// Sipariş durum etiketi
export function durumEtiketi(durum) {
  const gecerliDurum = Object.hasOwn(DURUMLAR, durum)
    ? durum
    : "bilinmiyor";

  return `
    <span class="durum ${gecerliDurum}">
      ${guvenliMetin(DURUMLAR[gecerliDurum] || "Bilinmiyor")}
    </span>
  `;
}

// Tarih biçimlendirme
export function tarihGoster(tarih) {
  const deger = new Date(tarih);

  if (Number.isNaN(deger.getTime())) {
    return "Tarih bilinmiyor";
  }

  return deger.toLocaleString("tr-TR");
}
