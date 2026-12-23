
import confetti from "canvas-confetti";

import {
  urunleriGetir,
  siparisOlustur,
  siparisGetir
} from "./api.js";

import {
  KATEGORILER,
  DEPOLAMA
} from "./config.js";

import {
  kurlariGetir,
  fiyatGoster,
  kullanilabilirParaBirimleri
} from "./doviz.js";

import {
  urunKarti,
  yukleniyor,
  hataEkrani,
  bosEkran,
  bildirim,
  durumEtiketi,
  guvenliMetin,
  tarihGoster
} from "./ekran.js";

// Yerel depolama
function depodanOku(anahtar, varsayilan) {
  try {
    return JSON.parse(
      localStorage.getItem(anahtar)
    ) ?? varsayilan;
  } catch {
    return varsayilan;
  }
}

// Müşteri bilgileri
let urunler = [];

let sepet = depodanOku(DEPOLAMA.sepet, []);

if (!Array.isArray(sepet)) {
  sepet = [];
}

let paraBirimi =
  localStorage.getItem(DEPOLAMA.paraBirimi) || "TRY";

let sonSiparis =
  localStorage.getItem(DEPOLAMA.sonSiparis) || "";

let alan;
let istekNo = 0;

// Menü filtreleri
let filtreler = {
  kategori: "",
  ara: "",
  vejetaryen: false,
  stokta: false,
  enFazlaFiyat: "",
  sirala: ""
};

// Sepeti kaydetme
function sepetiKaydet() {
  localStorage.setItem(
    DEPOLAMA.sepet,
    JSON.stringify(sepet)
  );
}

// Müşteri ekranını oluşturma
export async function musteriBaslat(kapsayici) {
  alan = kapsayici;

  alan.innerHTML = `
    <section class="hero">
      <div class="hero-icerik">
        <span>شام بيتش</span>
        <h1>Şam Beach</h1>
        <p>Şam'ın eşsiz lezzetleri, Akdeniz'in huzuru.</p>
        <a href="#menu-baslik" class="hero-buton">
          Menüyü Keşfet
        </a>
      </div>
    </section>

    <section class="menu-bolumu">

      <h2 id="menu-baslik">Menümüz</h2>

      <div class="filtreler">

        <input
          id="urun-ara"
          type="search"
          placeholder="Ürün ara..."
          aria-label="Ürün ara"
        >

        <select id="kategori-sec" aria-label="Kategori">
          <option value="">Tüm Kategoriler</option>

          ${Object.entries(KATEGORILER).map(
            ([deger, ad]) => `
              <option value="${deger}">
                ${guvenliMetin(ad)}
              </option>
            `
          ).join("")}

        </select>

        <select id="fiyat-sirala" aria-label="Sıralama">
          <option value="">Varsayılan Sıralama</option>
          <option value="fiyat-artan">
            En Düşük Fiyat
          </option>
          <option value="fiyat-azalan">
            En Yüksek Fiyat
          </option>
        </select>

        <input
          id="en-fazla-fiyat"
          type="number"
          min="0"
          placeholder="En fazla fiyat (TL)"
          aria-label="En fazla fiyat"
        >

        <select id="para-birimi" aria-label="Para birimi">
          <option value="TRY">Türk Lirası</option>
        </select>

        <label>
          <input id="vejetaryen-filtre" type="checkbox">
          Vejetaryen
        </label>

        <label>
          <input id="stok-filtre" type="checkbox">
          Sadece Stokta Olanlar
        </label>

        <button id="filtre-temizle" type="button">
          Filtreleri Temizle
        </button>

      </div>

      <p id="doviz-bilgi"></p>

      <div id="urun-listesi" class="urun-grid">
        ${yukleniyor("Menü yükleniyor...")}
      </div>

    </section>

    <section class="sepet-bolumu">

      <h2>🛒 Sepetim</h2>

      <div id="sepet-listesi"></div>

      <div id="sepet-toplam"></div>

      <label for="masa-no">Masa Numarası</label>

      <select id="masa-no">
        <option value="">Masa Seçiniz</option>

        ${Array.from({ length: 30 }, (_, i) => `
          <option value="${i + 1}">
            Masa ${i + 1}
          </option>
        `).join("")}

      </select>

      <button id="siparis-ver" type="button">
        Siparişi Tamamla
      </button>

      <div id="siparis-sonuc"></div>

    </section>

    <section class="takip-bolumu">

      <h2>📋 Sipariş Takibi</h2>

      <input
        id="takip-id"
        type="number"
        min="1"
        value="${guvenliMetin(sonSiparis)}"
        placeholder="Sipariş numaranız"
        aria-label="Sipariş numarası"
      >

      <button id="siparis-sorgula" type="button">
        Siparişi Sorgula
      </button>

      <div id="takip-sonuc"></div>

    </section>
  `;

  olaylariBagla();

  try {
    const [menu, doviz] = await Promise.all([
      urunleriGetir(filtreler),
      kurlariGetir()
    ]);

    urunler = menu;

    const birimler = kullanilabilirParaBirimleri();

    if (!birimler.includes(paraBirimi)) {
      paraBirimi = "TRY";
    }

    const secim = alan.querySelector("#para-birimi");

    secim.innerHTML = birimler.map(birim => `
      <option value="${birim}">
        ${birim}
      </option>
    `).join("");

    secim.value = paraBirimi;

    alan.querySelector("#doviz-bilgi").textContent =
      doviz.basarili
        ? `Döviz kuru tarihi: ${doviz.tarih}`
        : doviz.mesaj;

    urunleriGoster();
    sepetiGoster();

  } catch (hata) {
    alan.querySelector("#urun-listesi").innerHTML =
      hataEkrani(hata);

    sepetiGoster();
  }
}

// Ürünleri ekranda gösterme
function urunleriGoster() {
  const liste = alan.querySelector("#urun-listesi");

  if (urunler.length === 0) {
    liste.innerHTML = bosEkran(
      "Aramanıza uygun ürün bulunamadı."
    );
    return;
  }

  liste.innerHTML = urunler.map(
    urun => urunKarti(urun, paraBirimi)
  ).join("");
}

// Filtrelere göre API'den ürün getirme
async function filtreleriUygula() {
  const mevcutIstek = ++istekNo;

  filtreler = {
    kategori: alan.querySelector("#kategori-sec").value,
    ara: alan.querySelector("#urun-ara").value.trim(),
    vejetaryen: alan.querySelector(
      "#vejetaryen-filtre"
    ).checked,
    stokta: alan.querySelector("#stok-filtre").checked,
    enFazlaFiyat: alan.querySelector(
      "#en-fazla-fiyat"
    ).value,
    sirala: alan.querySelector("#fiyat-sirala").value
  };

  alan.querySelector("#urun-listesi").innerHTML =
    yukleniyor();

  try {
    const sonuc = await urunleriGetir(filtreler);

    if (mevcutIstek !== istekNo) return;

    urunler = sonuc;

    urunleriGoster();

  } catch (hata) {
    if (mevcutIstek !== istekNo) return;

    alan.querySelector("#urun-listesi").innerHTML =
      hataEkrani(hata);
  }
}

// Sepete ürün ekleme
function sepeteEkle(id) {
  const urun = urunler.find(u => u.id === id);

  if (!urun || !urun.stokta) {
    bildirim("Bu ürün stokta bulunmuyor.", "hata");
    return;
  }

  const mevcut = sepet.find(
    u => u.urunId === id
  );

  if (mevcut) {
    if (mevcut.adet >= 10) {
      bildirim(
        "Bir üründen en fazla 10 adet ekleyebilirsiniz.",
        "hata"
      );
      return;
    }

    mevcut.adet++;

  } else {
    sepet.push({
      urunId: urun.id,
      ad: urun.ad,
      fiyat: urun.fiyat,
      adet: 1
    });
  }

  sepetiKaydet();
  sepetiGoster();

  bildirim(`${urun.ad} sepete eklendi.`);
}

// Sepet ürün adedini değiştirme
function adetDegistir(id, fark) {
  const urun = sepet.find(
    u => u.urunId === id
  );

  if (!urun) return;

  const yeniAdet = urun.adet + fark;

  if (yeniAdet > 10) {
    bildirim("En fazla 10 adet eklenebilir.", "hata");
    return;
  }

  if (yeniAdet <= 0) {
    sepettenSil(id);
    return;
  }

  urun.adet = yeniAdet;

  sepetiKaydet();
  sepetiGoster();
}

// Sepetten ürün silme
function sepettenSil(id) {
  sepet = sepet.filter(
    u => u.urunId !== id
  );

  sepetiKaydet();
  sepetiGoster();

  bildirim("Ürün sepetten kaldırıldı.");
}



// Sepeti ekranda gösterme
function sepetiGoster() {
  const liste = alan.querySelector("#sepet-listesi");
  const toplamAlan = alan.querySelector("#sepet-toplam");
  const siparisButon = alan.querySelector("#siparis-ver");

  if (sepet.length === 0) {
    liste.innerHTML = bosEkran("Sepetiniz henüz boş.");

    toplamAlan.innerHTML = `
      <strong>Toplam: ${fiyatGoster(0, paraBirimi)}</strong>
    `;

    siparisButon.disabled = true;
    return;
  }

  liste.innerHTML = sepet.map(urun => `
    <div class="sepet-satir">

      <div>
        <h4>${guvenliMetin(urun.ad)}</h4>
        <p>${fiyatGoster(urun.fiyat, paraBirimi)}</p>
      </div>

      <div class="adet-kontrol">

        <button
          type="button"
          class="adet-azalt"
          data-id="${Number(urun.urunId)}"
        >−</button>

        <span>${Number(urun.adet)}</span>

        <button
          type="button"
          class="adet-artir"
          data-id="${Number(urun.urunId)}"
        >+</button>

      </div>

      <strong>
        ${fiyatGoster(
          urun.fiyat * urun.adet,
          paraBirimi
        )}
      </strong>

      <button
        type="button"
        class="sepet-sil"
        data-id="${Number(urun.urunId)}"
      >
        Sil
      </button>

    </div>
  `).join("");

  const toplam = sepet.reduce(
    (sonuc, urun) =>
      sonuc + urun.fiyat * urun.adet,
    0
  );

  toplamAlan.innerHTML = `
    <strong>
      Toplam: ${fiyatGoster(toplam, paraBirimi)}
    </strong>
  `;

  siparisButon.disabled = false;
}

// Sipariş gönderme
async function siparisVer() {
  const masaNo = Number(
    alan.querySelector("#masa-no").value
  );

  const sonuc = alan.querySelector("#siparis-sonuc");
  const buton = alan.querySelector("#siparis-ver");

  if (sepet.length === 0) {
    bildirim("Sepetiniz boş.", "hata");
    return;
  }

  if (
    !Number.isInteger(masaNo) ||
    masaNo < 1 ||
    masaNo > 30
  ) {
    bildirim("Lütfen masa numarası seçiniz.", "hata");
    return;
  }

  const siparis = {
    masaNo,
    kalemler: sepet.map(urun => ({
      urunId: urun.urunId,
      adet: urun.adet
    }))
  };

  buton.disabled = true;
  sonuc.innerHTML = yukleniyor(
    "Siparişiniz gönderiliyor..."
  );

  try {
    const yeniSiparis = await siparisOlustur(siparis);

    sonSiparis = String(yeniSiparis.id);

    localStorage.setItem(
      DEPOLAMA.sonSiparis,
      sonSiparis
    );

    sepet = [];
    sepetiKaydet();
    sepetiGoster();

    alan.querySelector("#takip-id").value =
      sonSiparis;

    sonuc.innerHTML = `
      <div class="basari-kutusu" role="status">

        <h3>🎉 Siparişiniz Alındı!</h3>

        <p>Sipariş No: #${Number(yeniSiparis.id)}</p>

        <p>Masa No: ${Number(yeniSiparis.masaNo)}</p>

        <p>
          Toplam:
          ${fiyatGoster(
            yeniSiparis.toplam,
            paraBirimi
          )}
        </p>

        ${durumEtiketi(yeniSiparis.durum)}

        <p>Şam Beach'i tercih ettiğiniz için teşekkürler.</p>

      </div>
    `;

    bildirim("Siparişiniz başarıyla oluşturuldu.");

    confetti({
      particleCount: 120,
      spread: 75,
      origin: { y: 0.6 },
      disableForReducedMotion: true
    });

  } catch (hata) {
    sonuc.innerHTML = hataEkrani(hata);
    bildirim("Sipariş oluşturulamadı.", "hata");

  } finally {
    buton.disabled = sepet.length === 0;
  }
}

// Sipariş sorgulama
async function siparisSorgula() {
  const id = Number(
    alan.querySelector("#takip-id").value
  );

  const sonuc = alan.querySelector("#takip-sonuc");
  const buton = alan.querySelector("#siparis-sorgula");

  if (!Number.isSafeInteger(id) || id <= 0) {
    bildirim(
      "Geçerli bir sipariş numarası giriniz.",
      "hata"
    );
    return;
  }

  buton.disabled = true;
  sonuc.innerHTML = yukleniyor(
    "Sipariş sorgulanıyor..."
  );

  try {
    const siparis = await siparisGetir(id);

    sonuc.innerHTML = `
      <div class="takip-karti">

        <h3>Sipariş #${Number(siparis.id)}</h3>

        <p>Masa: ${Number(siparis.masaNo)}</p>

        <p>Tarih: ${tarihGoster(siparis.tarih)}</p>

        ${durumEtiketi(siparis.durum)}

        <h4>Sipariş İçeriği</h4>

        <ul>
          ${siparis.kalemler.map(kalem => `
            <li>
              ${guvenliMetin(kalem.ad)}
              × ${Number(kalem.adet)}
              —
              ${fiyatGoster(
                kalem.araToplam,
                paraBirimi
              )}
            </li>
          `).join("")}
        </ul>

        <strong>
          Toplam:
          ${fiyatGoster(
            siparis.toplam,
            paraBirimi
          )}
        </strong>

      </div>
    `;

  } catch (hata) {
    sonuc.innerHTML = hataEkrani(hata);

  } finally {
    buton.disabled = false;
  }
}

// Filtreleri temizleme
function filtreleriTemizle() {
  alan.querySelector("#urun-ara").value = "";
  alan.querySelector("#kategori-sec").value = "";
  alan.querySelector("#fiyat-sirala").value = "";
  alan.querySelector("#en-fazla-fiyat").value = "";
  alan.querySelector("#vejetaryen-filtre").checked = false;
  alan.querySelector("#stok-filtre").checked = false;

  filtreleriUygula();
}

// Butonları ve filtreleri çalıştırma
function olaylariBagla() {
  let aramaZamani;

  alan.querySelector("#urun-ara").addEventListener(
    "input",
    () => {
      clearTimeout(aramaZamani);

      aramaZamani = setTimeout(
        filtreleriUygula,
        350
      );
    }
  );

  [
    "#kategori-sec",
    "#fiyat-sirala",
    "#en-fazla-fiyat",
    "#vejetaryen-filtre",
    "#stok-filtre"
  ].forEach(secici => {
    alan.querySelector(secici).addEventListener(
      "change",
      filtreleriUygula
    );
  });

  alan.querySelector("#filtre-temizle")
    .addEventListener("click", filtreleriTemizle);

  alan.querySelector("#para-birimi")
    .addEventListener("change", olay => {
      paraBirimi = olay.target.value;

      localStorage.setItem(
        DEPOLAMA.paraBirimi,
        paraBirimi
      );

      urunleriGoster();
      sepetiGoster();
    });

  alan.querySelector("#urun-listesi")
    .addEventListener("click", olay => {
      const buton = olay.target.closest(".sepet-ekle");

      if (buton && !buton.disabled) {
        sepeteEkle(Number(buton.dataset.id));
      }
    });

  alan.querySelector("#sepet-listesi")
    .addEventListener("click", olay => {
      const buton = olay.target.closest("button[data-id]");

      if (!buton) return;

      const id = Number(buton.dataset.id);

      if (buton.classList.contains("adet-artir")) {
        adetDegistir(id, 1);
      }

      if (buton.classList.contains("adet-azalt")) {
        adetDegistir(id, -1);
      }

      if (buton.classList.contains("sepet-sil")) {
        sepettenSil(id);
      }
    });

  alan.querySelector("#siparis-ver")
    .addEventListener("click", siparisVer);

  alan.querySelector("#siparis-sorgula")
    .addEventListener("click", siparisSorgula);
}
