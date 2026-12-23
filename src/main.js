
import "./style.css";

import {
  PROJE,
  DEPOLAMA
} from "./config.js";

import { musteriBaslat } from "./musteri.js";
import { yonetimBaslat } from "./yonetim.js";

import {
  guvenliMetin,
  hataEkrani
} from "./ekran.js";

// Öğrenci bilgileri
console.log(
  "BPR103 Ödev 2 | Şehid Şemma | 260053023"
);

// Ana uygulama
const app = document.querySelector("#app");

app.innerHTML = `
  <header class="ust-menu">

    <div class="logo">
      <span class="logo-simge">🌴</span>

      <div>
        <strong>${guvenliMetin(PROJE.ad)}</strong>
        <small lang="ar" dir="rtl">
          ${guvenliMetin(PROJE.arapcaAd)}
        </small>
      </div>
    </div>

    <nav class="navigasyon" aria-label="Ana menü">

      <button
        id="musteri-sekme"
        type="button"
        class="sekme-buton"
        aria-pressed="false"
      >
        🍽️ Müşteri Menüsü
      </button>

      <button
        id="yonetim-sekme"
        type="button"
        class="sekme-buton"
        aria-pressed="false"
      >
        ⚙️ Yönetim Paneli
      </button>

    </nav>

  </header>

  <main id="ana-icerik">

    <div id="musteri-ekran"></div>

    <div id="yonetim-ekran" hidden></div>

  </main>

  <footer class="alt-bilgi">

    <div class="footer-logo">
      🌴 Şam Beach
    </div>

    <p lang="ar" dir="rtl">شام بيتش</p>

    <p>
      Şam'ın eşsiz lezzetleri,
      Akdeniz'in huzuru.
    </p>

    <hr>

    <p>BPR103 Ödev 2 | Şehid Şemma | 260053023</p>

    <p>
      ${guvenliMetin(PROJE.ders)}
    </p>

    <p>
      Eğitim amaçlı restoran yönetim projesidir.
    </p>

    <p>
      © ${new Date().getFullYear()} Şam Beach
    </p>

  </footer>
`;

// Ekran ve butonları seçme
const musteriEkran = document.querySelector(
  "#musteri-ekran"
);

const yonetimEkran = document.querySelector(
  "#yonetim-ekran"
);

const musteriButon = document.querySelector(
  "#musteri-sekme"
);

const yonetimButon = document.querySelector(
  "#yonetim-sekme"
);

let ekranDegisiyor = false;

// Sekmeler arasında geçiş
async function sekmeAc(sekme) {
  if (ekranDegisiyor) return;

  if (!["musteri", "yonetim"].includes(sekme)) {
    sekme = "musteri";
  }

  ekranDegisiyor = true;

  musteriButon.disabled = true;
  yonetimButon.disabled = true;

  const musteriAktif = sekme === "musteri";

  musteriEkran.hidden = !musteriAktif;
  yonetimEkran.hidden = musteriAktif;

  musteriButon.classList.toggle(
    "aktif",
    musteriAktif
  );

  yonetimButon.classList.toggle(
    "aktif",
    !musteriAktif
  );

  musteriButon.setAttribute(
    "aria-pressed",
    String(musteriAktif)
  );

  yonetimButon.setAttribute(
    "aria-pressed",
    String(!musteriAktif)
  );

  localStorage.setItem(
    DEPOLAMA.aktifSekme,
    sekme
  );

  try {
    if (musteriAktif) {
      await musteriBaslat(musteriEkran);
    } else {
      await yonetimBaslat(yonetimEkran);
    }

  } catch (hata) {
    const hedef = musteriAktif
      ? musteriEkran
      : yonetimEkran;

    hedef.innerHTML = hataEkrani(hata);

  } finally {
    ekranDegisiyor = false;

    musteriButon.disabled = false;
    yonetimButon.disabled = false;
  }
}

// Müşteri menüsü butonu
musteriButon.addEventListener("click", () => {
  sekmeAc("musteri");
});

// Yönetim paneli butonu
yonetimButon.addEventListener("click", () => {
  sekmeAc("yonetim");
});

// Son kullanılan sekmeyi hatırlama
const sonSekme =
  localStorage.getItem(DEPOLAMA.aktifSekme)
  || "musteri";

// Uygulamayı başlatma
sekmeAc(sonSekme);
