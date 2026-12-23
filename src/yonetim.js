
import {
  urunleriGetir,
  urunGetir,
  urunEkle,
  urunGuncelle,
  urunSil,
  istatistikleriGetir,
  siparisleriGetir,
  siparisGuncelle,
  siparisSil
} from "./api.js";

import {
  KATEGORILER,
  DURUMLAR
} from "./config.js";

import {
  guvenliMetin,
  yukleniyor,
  hataEkrani,
  bosEkran,
  bildirim,
  durumEtiketi,
  tarihGoster
} from "./ekran.js";

import { fiyatGoster } from "./doviz.js";

let alan;
let duzenlenenId = null;

// Yönetim panelini oluşturma
export async function yonetimBaslat(kapsayici) {
  alan = kapsayici;
  duzenlenenId = null;

  alan.innerHTML = `
    <section class="yonetim-baslik">
      <h1>Şam Beach Yönetim Paneli</h1>
      <p>Ürünleri ve müşteri siparişlerini yönetin.</p>
    </section>

    <section class="istatistik-bolumu">

      <h2>📊 Restoran İstatistikleri</h2>

      <div id="istatistikler" class="istatistik-grid">
        ${yukleniyor()}
      </div>

    </section>

    <section class="urun-form-bolumu">

      <h2 id="form-baslik">Yeni Ürün Ekle</h2>

      <form id="urun-form">

        <label for="urun-ad">Ürün Adı</label>

        <input
          id="urun-ad"
          type="text"
          minlength="2"
          maxlength="40"
          required
          placeholder="Örneğin: Kabse"
        >

        <label for="urun-kategori">Kategori</label>

        <select id="urun-kategori" required>
          ${Object.entries(KATEGORILER).map(
            ([deger, ad]) => `
              <option value="${deger}">
                ${guvenliMetin(ad)}
              </option>
            `
          ).join("")}
        </select>

        <label for="urun-fiyat">Fiyat (TL)</label>

        <input
          id="urun-fiyat"
          type="number"
          min="1"
          max="2000"
          step="1"
          required
        >

        <label for="urun-aciklama">Açıklama</label>

        <textarea
          id="urun-aciklama"
          maxlength="200"
          rows="4"
        ></textarea>

        <label>
          <input id="urun-vejetaryen" type="checkbox">
          Vejetaryen Ürün
        </label>

        <label>
          <input
            id="urun-stok"
            type="checkbox"
            checked
          >
          Stokta Var
        </label>

        <div class="form-butonlar">

          <button id="urun-kaydet" type="submit">
            Ürünü Ekle
          </button>

          <button id="form-temizle" type="button">
            Formu Temizle
          </button>

        </div>

        <div id="form-sonuc"></div>

      </form>

    </section>

    <section class="urun-yonetim-bolumu">

      <h2>🍽️ Ürün Yönetimi</h2>

      <div class="tablo-kapsayici" id="yonetim-urunler">
        ${yukleniyor()}
      </div>

    </section>

    <section class="siparis-yonetim-bolumu">

      <h2>📋 Sipariş Yönetimi</h2>

      <select
        id="siparis-durum-filtre"
        aria-label="Sipariş durumu"
      >

        <option value="">Tüm Siparişler</option>

        ${Object.entries(DURUMLAR).map(
          ([deger, ad]) => `
            <option value="${deger}">
              ${guvenliMetin(ad)}
            </option>
          `
        ).join("")}

      </select>

      <button id="siparis-yenile" type="button">
        Siparişleri Yenile
      </button>

      <div id="yonetim-siparisler">
        ${yukleniyor()}
      </div>

    </section>
  `;

  yonetimOlaylari();

  await Promise.all([
    istatistikGoster(),
    yonetimUrunleriGoster(),
    yonetimSiparisleriGoster()
  ]);
}

// İstatistikleri gösterme
async function istatistikGoster() {
  const hedef = alan.querySelector("#istatistikler");

  hedef.innerHTML = yukleniyor();

  try {
    const veri = await istatistikleriGetir();

    hedef.innerHTML = `
      <div class="istatistik-kart">
        <span>🍽️</span>
        <h3>Toplam Ürün</h3>
        <strong>${Number(veri.toplamUrun)}</strong>
      </div>

      <div class="istatistik-kart">
        <span>💰</span>
        <h3>Ortalama Fiyat</h3>
        <strong>
          ${fiyatGoster(veri.ortalamaFiyat)}
        </strong>
      </div>

      <div class="istatistik-kart">
        <span>📦</span>
        <h3>Stokta Olmayan</h3>
        <strong>${Number(veri.stoktaOlmayan)}</strong>
      </div>

      ${Object.entries(veri.kategoriDagilimi).map(
        ([kategori, adet]) => `
          <div class="istatistik-kart">
            <h3>
              ${guvenliMetin(
                KATEGORILER[kategori] || kategori
              )}
            </h3>
            <strong>${Number(adet)}</strong>
          </div>
        `
      ).join("")}
    `;

  } catch (hata) {
    hedef.innerHTML = hataEkrani(hata);
  }
}

// Yönetim ürün listesini oluşturma
async function yonetimUrunleriGoster() {
  const hedef = alan.querySelector("#yonetim-urunler");

  hedef.innerHTML = yukleniyor();

  try {
    const urunler = await urunleriGetir();

    if (urunler.length === 0) {
      hedef.innerHTML = bosEkran("Henüz ürün bulunmuyor.");
      return;
    }

    hedef.innerHTML = `
      <table class="yonetim-tablo">

        <thead>
          <tr>
            <th>ID</th>
            <th>Ürün Adı</th>
            <th>Kategori</th>
            <th>Fiyat</th>
            <th>Vejetaryen</th>
            <th>Stok</th>
            <th>İşlemler</th>
          </tr>
        </thead>

        <tbody>

          ${urunler.map(urun => `
            <tr>

              <td>${Number(urun.id)}</td>

              <td>${guvenliMetin(urun.ad)}</td>

              <td>
                ${guvenliMetin(
                  KATEGORILER[urun.kategori]
                )}
              </td>

              <td>${fiyatGoster(urun.fiyat)}</td>

              <td>${urun.vejetaryen ? "Evet" : "Hayır"}</td>

              <td>
                ${urun.stokta ? "Var" : "Yok"}
              </td>

              <td>
                <button
                  type="button"
                  class="urun-duzenle"
                  data-id="${Number(urun.id)}"
                >
                  Düzenle
                </button>

                <button
                  type="button"
                  class="urun-sil"
                  data-id="${Number(urun.id)}"
                >
                  Sil
                </button>
              </td>

            </tr>
          `).join("")}

        </tbody>
      </table>
    `;

  } catch (hata) {
    hedef.innerHTML = hataEkrani(hata);
  }
}

// Ürün formunu temizleme
function formTemizle() {
  duzenlenenId = null;

  alan.querySelector("#urun-form").reset();

  alan.querySelector("#urun-stok").checked = true;

  alan.querySelector("#form-baslik").textContent =
    "Yeni Ürün Ekle";

  alan.querySelector("#urun-kaydet").textContent =
    "Ürünü Ekle";

  alan.querySelector("#form-sonuc").innerHTML = "";
}

// Ürün ekleme veya güncelleme
async function urunKaydet(olay) {
  olay.preventDefault();

  const sonuc = alan.querySelector("#form-sonuc");
  const buton = alan.querySelector("#urun-kaydet");

  const urun = {
    ad: alan.querySelector("#urun-ad").value.trim(),

    kategori: alan.querySelector("#urun-kategori").value,

    fiyat: Number(
      alan.querySelector("#urun-fiyat").value
    ),

    aciklama: alan.querySelector(
      "#urun-aciklama"
    ).value.trim(),

    vejetaryen: alan.querySelector(
      "#urun-vejetaryen"
    ).checked,

    stokta: alan.querySelector("#urun-stok").checked
  };

  buton.disabled = true;
  sonuc.innerHTML = yukleniyor("Ürün kaydediliyor...");

  try {
    if (duzenlenenId !== null) {
      await urunGuncelle(duzenlenenId, urun);
      bildirim("Ürün başarıyla güncellendi.");
    } else {
      await urunEkle(urun);
      bildirim("Yeni ürün başarıyla eklendi.");
    }

    formTemizle();

    await Promise.all([
      istatistikGoster(),
      yonetimUrunleriGoster()
    ]);

  } catch (hata) {
    sonuc.innerHTML = hataEkrani(hata);

  } finally {
    buton.disabled = false;
  }
}

// Ürün düzenleme
async function urunDuzenle(id) {
  try {
    const urun = await urunGetir(id);

    duzenlenenId = id;

    alan.querySelector("#urun-ad").value =
      urun.ad;

    alan.querySelector("#urun-kategori").value =
      urun.kategori;

    alan.querySelector("#urun-fiyat").value =
      urun.fiyat;

    alan.querySelector("#urun-aciklama").value =
      urun.aciklama;

    alan.querySelector("#urun-vejetaryen").checked =
      urun.vejetaryen;

    alan.querySelector("#urun-stok").checked =
      urun.stokta;

    alan.querySelector("#form-baslik").textContent =
      "Ürün Düzenle";

    alan.querySelector("#urun-kaydet").textContent =
      "Değişiklikleri Kaydet";

    alan.querySelector("#form-sonuc").innerHTML = "";

    alan.querySelector("#urun-form").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  } catch (hata) {
    bildirim(hata.message, "hata");
  }
}

// Ürün silme
async function urunSilme(id) {
  const onay = window.confirm(
    "Bu ürünü silmek istediğinize emin misiniz?"
  );

  if (!onay) return;

  try {
    await urunSil(id);

    if (duzenlenenId === id) {
      formTemizle();
    }

    bildirim("Ürün başarıyla silindi.");

    await Promise.all([
      istatistikGoster(),
      yonetimUrunleriGoster()
    ]);

  } catch (hata) {
    bildirim(hata.message, "hata");
  }
}

// Siparişleri listeleme
async function yonetimSiparisleriGoster() {
  const hedef = alan.querySelector(
    "#yonetim-siparisler"
  );

  const filtre = alan.querySelector(
    "#siparis-durum-filtre"
  ).value;

  hedef.innerHTML = yukleniyor(
    "Siparişler yükleniyor..."
  );

  try {
    const siparisler = await siparisleriGetir(filtre);

    if (siparisler.length === 0) {
      hedef.innerHTML = bosEkran(
        "Gösterilecek sipariş bulunamadı."
      );
      return;
    }

    hedef.innerHTML = siparisler.map(siparis => `
      <article class="yonetim-siparis-karti">

        <div class="siparis-baslik">

          <h3>Sipariş #${Number(siparis.id)}</h3>

          ${durumEtiketi(siparis.durum)}

        </div>

        <p>
          <strong>Masa:</strong>
          ${Number(siparis.masaNo)}
        </p>

        <p>
          <strong>Tarih:</strong>
          ${tarihGoster(siparis.tarih)}
        </p>

        <h4>Sipariş İçeriği</h4>

        <ul class="siparis-kalemleri">

          ${siparis.kalemler.map(kalem => `
            <li>
              ${guvenliMetin(kalem.ad)}
              × ${Number(kalem.adet)}
              —
              ${fiyatGoster(kalem.araToplam)}
            </li>
          `).join("")}

        </ul>

        <p class="siparis-toplam">
          <strong>
            Toplam: ${fiyatGoster(siparis.toplam)}
          </strong>
        </p>

        <div class="siparis-islemleri">

          ${siparis.durum === "hazirlaniyor" ? `
            <button
              type="button"
              class="siparis-durum-degistir"
              data-id="${Number(siparis.id)}"
              data-durum="hazir"
            >
              Hazır Olarak İşaretle
            </button>

            <button
              type="button"
              class="siparis-iptal"
              data-id="${Number(siparis.id)}"
            >
              Siparişi İptal Et
            </button>
          ` : ""}

          ${siparis.durum === "hazir" ? `
            <button
              type="button"
              class="siparis-durum-degistir"
              data-id="${Number(siparis.id)}"
              data-durum="teslim-edildi"
            >
              Teslim Edildi
            </button>
          ` : ""}

          ${siparis.durum === "teslim-edildi" ? `
            <span class="tamamlandi">
              ✓ Sipariş tamamlandı
            </span>
          ` : ""}

        </div>

      </article>
    `).join("");

  } catch (hata) {
    hedef.innerHTML = hataEkrani(hata);
  }
}

// Sipariş durumunu değiştirme
async function siparisDurumDegistir(id, durum) {
  try {
    await siparisGuncelle(id, durum);

    bildirim("Sipariş durumu güncellendi.");

    await yonetimSiparisleriGoster();

  } catch (hata) {
    bildirim(hata.message, "hata");
  }
}

// Sipariş iptal etme
async function siparisIptalEt(id) {
  const onay = window.confirm(
    "Bu siparişi iptal etmek istediğinize emin misiniz?"
  );

  if (!onay) return;

  try {
    await siparisSil(id);

    bildirim("Sipariş başarıyla iptal edildi.");

    await yonetimSiparisleriGoster();

  } catch (hata) {
    bildirim(hata.message, "hata");
  }
}

// Yönetim panelindeki olayları bağlama
function yonetimOlaylari() {

  alan.querySelector("#urun-form")
    .addEventListener("submit", urunKaydet);

  alan.querySelector("#form-temizle")
    .addEventListener("click", formTemizle);

  alan.querySelector("#siparis-durum-filtre")
    .addEventListener(
      "change",
      yonetimSiparisleriGoster
    );

  alan.querySelector("#siparis-yenile")
    .addEventListener(
      "click",
      yonetimSiparisleriGoster
    );

  // Ürün düzenleme ve silme butonları
  alan.querySelector("#yonetim-urunler")
    .addEventListener("click", async olay => {

      const buton = olay.target.closest(
        "button[data-id]"
      );

      if (!buton || buton.disabled) return;

      const id = Number(buton.dataset.id);

      buton.disabled = true;

      try {
        if (buton.classList.contains("urun-duzenle")) {
          await urunDuzenle(id);
        }

        if (buton.classList.contains("urun-sil")) {
          await urunSilme(id);
        }

      } finally {
        buton.disabled = false;
      }
    });

  // Sipariş yönetimi butonları
  alan.querySelector("#yonetim-siparisler")
    .addEventListener("click", async olay => {

      const buton = olay.target.closest(
        "button[data-id]"
      );

      if (!buton || buton.disabled) return;

      const id = Number(buton.dataset.id);

      buton.disabled = true;

      try {
        if (
          buton.classList.contains(
            "siparis-durum-degistir"
          )
        ) {
          await siparisDurumDegistir(
            id,
            buton.dataset.durum
          );
        }

        if (
          buton.classList.contains("siparis-iptal")
        ) {
          await siparisIptalEt(id);
        }

      } finally {
        buton.disabled = false;
      }
    });
}
