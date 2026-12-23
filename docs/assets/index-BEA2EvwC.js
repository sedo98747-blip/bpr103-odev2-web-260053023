(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`https://bpr103-odev2-api-260053023.onrender.com/api`,t={ad:`Şam Beach`,arapcaAd:`شام بيتش`,ogrenci:`Şehid Şemma`,ogrenciNo:`260053023`,ders:`BPR103 Web Tasarımı ve Kodlama`},n={kahve:`Sıcak İçecekler`,"soguk-icecek":`Soğuk İçecekler`,tatli:`Tatlılar`,atistirmalik:`Atıştırmalıklar`,"ana-yemek":`Ana Yemekler`},r={hazirlaniyor:`Hazırlanıyor`,hazir:`Hazır`,"teslim-edildi":`Teslim Edildi`},i={sepet:`odev2_sepet`,paraBirimi:`odev2_paraBirimi`,aktifSekme:`odev2_aktifSekme`,sonSiparis:`odev2_sonSiparis`},a=[`TRY`,`USD`,`EUR`,`GBP`],o=`https://api.frankfurter.app/latest`,s={};(function e(t,n,r,i){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),o=typeof Path2D==`function`&&typeof DOMMatrix==`function`;function s(){}function c(e){var r=n.exports.Promise,i=r===void 0?t.Promise:r;return typeof i==`function`?new i(e):(e(s,s),null)}var l=(function(e,t){return{transform:function(n){if(e)return n;if(t.has(n))return t.get(n);var r=new OffscreenCanvas(n.width,n.height);return r.getContext(`2d`).drawImage(n,0,0),t.set(n,r),r},clear:function(){t.clear()}}})((function(){if(!t.OffscreenCanvas)return!1;try{var e=new OffscreenCanvas(1,1),n=e.getContext(`2d`);n.fillRect(0,0,1,1);var r=e.transferToImageBitmap();n.createPattern(r,`no-repeat`)}catch{return!1}return!0})(),new Map),u=function(){var e,t,n={},r=0;return typeof requestAnimationFrame==`function`&&typeof cancelAnimationFrame==`function`?(e=function(e){var t=Math.random();return n[t]=requestAnimationFrame(function i(a){r===a||r+16-1<a?(r=a,delete n[t],e()):n[t]=requestAnimationFrame(i)}),t},t=function(e){n[e]&&cancelAnimationFrame(n[e])}):(e=function(e){return setTimeout(e,16)},t=function(e){return clearTimeout(e)}),{frame:e,cancel:t}}(),d=(function(){var t,n,i={};function o(e){function t(t,n){e.postMessage({options:t||{},callback:n})}e.init=function(t){var n=t.transferControlToOffscreen();e.postMessage({canvas:n},[n])},e.fire=function(r,a,o){if(n)return t(r,null),n;var s=Math.random().toString(36).slice(2);return n=c(function(a){function c(t){t.data.callback===s&&(delete i[s],e.removeEventListener(`message`,c),n=null,l.clear(),o(),a())}e.addEventListener(`message`,c),t(r,s),i[s]=c.bind(null,{data:{callback:s}})})},e.reset=function(){for(var t in e.postMessage({reset:!0}),i)i[t](),delete i[t]}}return function(){if(t)return t;if(!r&&a){var n=[`var CONFETTI, SIZE = {}, module = {};`,`(`+e.toString()+`)(this, module, true, SIZE);`,`onmessage = function(msg) {`,`  if (msg.data.options) {`,`    CONFETTI(msg.data.options).then(function () {`,`      if (msg.data.callback) {`,`        postMessage({ callback: msg.data.callback });`,`      }`,`    });`,`  } else if (msg.data.reset) {`,`    CONFETTI && CONFETTI.reset();`,`  } else if (msg.data.resize) {`,`    SIZE.width = msg.data.resize.width;`,`    SIZE.height = msg.data.resize.height;`,`  } else if (msg.data.canvas) {`,`    SIZE.width = msg.data.canvas.width;`,`    SIZE.height = msg.data.canvas.height;`,`    CONFETTI = module.exports.create(msg.data.canvas);`,`  }`,`}`].join(`
`);try{t=new Worker(URL.createObjectURL(new Blob([n])))}catch(e){return typeof console<`u`&&typeof console.warn==`function`&&console.warn(`🎊 Could not load worker`,e),null}o(t)}return t}})(),f={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:[`square`,`circle`],zIndex:100,colors:[`#26ccff`,`#a25afd`,`#ff5e7e`,`#88ff5a`,`#fcff42`,`#ffa62d`,`#ff36ff`],disableForReducedMotion:!1,scalar:1};function p(e,t,n){return function(e,t){return t?t(e):e}(e&&e[t]!=null?e[t]:f[t],n)}function m(e){return e<0?0:Math.floor(e)}function h(e,t){return Math.floor(Math.random()*(t-e))+e}function g(e){return parseInt(e,16)}function _(e){return e.map(v)}function v(e){var t=String(e).replace(/[^0-9a-f]/gi,``);return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:g(t.substring(0,2)),g:g(t.substring(2,4)),b:g(t.substring(4,6))}}function y(e){var t=p(e,`origin`,Object);return t.x=p(t,`x`,Number),t.y=p(t,`y`,Number),t}function b(e){e.width=document.documentElement.clientWidth,e.height=document.documentElement.clientHeight}function x(e){var t=e.getBoundingClientRect();e.width=t.width,e.height=t.height}function S(e){var t=e.angle*(Math.PI/180),n=e.spread*(Math.PI/180);return{x:e.x,y:e.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:e.startVelocity*.5+Math.random()*e.startVelocity,angle2D:-t+(.5*n-Math.random()*n),tiltAngle:(Math.random()*.5+.25)*Math.PI,color:e.color,shape:e.shape,tick:0,totalTicks:e.ticks,decay:e.decay,drift:e.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:e.gravity*3,ovalScalar:.6,scalar:e.scalar,flat:e.flat}}function C(e,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var n=t.tick++/t.totalTicks,r=t.x+t.random*t.tiltCos,i=t.y+t.random*t.tiltSin,a=t.wobbleX+t.random*t.tiltCos,s=t.wobbleY+t.random*t.tiltSin;if(e.fillStyle=`rgba(`+t.color.r+`, `+t.color.g+`, `+t.color.b+`, `+(1-n)+`)`,e.beginPath(),o&&t.shape.type===`path`&&typeof t.shape.path==`string`&&Array.isArray(t.shape.matrix))e.fill(D(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(a-r)*.1,Math.abs(s-i)*.1,Math.PI/10*t.wobble));else if(t.shape.type===`bitmap`){var c=Math.PI/10*t.wobble,u=Math.abs(a-r)*.1,d=Math.abs(s-i)*.1,f=t.shape.bitmap.width*t.scalar,p=t.shape.bitmap.height*t.scalar,m=new DOMMatrix([Math.cos(c)*u,Math.sin(c)*u,-Math.sin(c)*d,Math.cos(c)*d,t.x,t.y]);m.multiplySelf(new DOMMatrix(t.shape.matrix));var h=e.createPattern(l.transform(t.shape.bitmap),`no-repeat`);h.setTransform(m),e.globalAlpha=1-n,e.fillStyle=h,e.fillRect(t.x-f/2,t.y-p/2,f,p),e.globalAlpha=1}else if(t.shape===`circle`)e.ellipse?e.ellipse(t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):function(e,t,n,r,i,a,o,s,c){e.save(),e.translate(t,n),e.rotate(a),e.scale(r,i),e.arc(0,0,1,o,s,c),e.restore()}(e,t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape===`star`)for(var g=Math.PI/2*3,_=4*t.scalar,v=8*t.scalar,y=t.x,b=t.y,x=5,S=Math.PI/x;x--;)y=t.x+Math.cos(g)*v,b=t.y+Math.sin(g)*v,e.lineTo(y,b),g+=S,y=t.x+Math.cos(g)*_,b=t.y+Math.sin(g)*_,e.lineTo(y,b),g+=S;else e.moveTo(Math.floor(t.x),Math.floor(t.y)),e.lineTo(Math.floor(t.wobbleX),Math.floor(i)),e.lineTo(Math.floor(a),Math.floor(s)),e.lineTo(Math.floor(r),Math.floor(t.wobbleY));return e.closePath(),e.fill(),t.tick<t.totalTicks}function ee(e,t,n,a,o){var s=t.slice(),d=e.getContext(`2d`),f,p,m=c(function(t){function c(){f=p=null,d.clearRect(0,0,a.width,a.height),l.clear(),o(),t()}function m(){r&&(a.width!==i.width||a.height!==i.height)&&(a.width=e.width=i.width,a.height=e.height=i.height),!a.width&&!a.height&&(n(e),a.width=e.width,a.height=e.height),d.clearRect(0,0,a.width,a.height),(s=s.filter(function(e){return C(d,e)})).length?f=u.frame(m):c()}f=u.frame(m),p=c});return{addFettis:function(e){return s=s.concat(e),m},canvas:e,promise:m,reset:function(){f&&u.cancel(f),p&&p()}}}function w(e,n){var r=!e,i=!!p(n||{},`resize`),o=!1,s=p(n,`disableForReducedMotion`,Boolean),l=a&&p(n||{},`useWorker`)?d():null,u=r?b:x,f=e&&l?!!e.__confetti_initialized:!1,g=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion)`).matches,v;function C(t,n,r){for(var i=p(t,`particleCount`,m),a=p(t,`angle`,Number),o=p(t,`spread`,Number),s=p(t,`startVelocity`,Number),c=p(t,`decay`,Number),l=p(t,`gravity`,Number),d=p(t,`drift`,Number),f=p(t,`colors`,_),g=p(t,`ticks`,Number),b=p(t,`shapes`),x=p(t,`scalar`),C=!!p(t,`flat`),w=y(t),T=i,E=[],D=e.width*w.x,te=e.height*w.y;T--;)E.push(S({x:D,y:te,angle:a,spread:o,startVelocity:s,color:f[T%f.length],shape:b[h(0,b.length)],ticks:g,decay:c,gravity:l,drift:d,scalar:x,flat:C}));return v?v.addFettis(E):(v=ee(e,E,u,n,r)).promise}function w(n){var a=s||p(n,`disableForReducedMotion`,Boolean),d=p(n,`zIndex`,Number);if(a&&g)return c(function(e){e()});r&&v?e=v.canvas:r&&!e&&(e=function(e){var t=document.createElement(`canvas`);return t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`,t.style.pointerEvents=`none`,t.style.zIndex=e,t}(d),document.body.appendChild(e)),i&&!f&&u(e);var m={width:e.width,height:e.height};l&&!f&&l.init(e),f=!0,l&&(e.__confetti_initialized=!0);function h(){if(l){var t={getBoundingClientRect:function(){if(!r)return e.getBoundingClientRect()}};u(t),l.postMessage({resize:{width:t.width,height:t.height}})}else m.width=m.height=null}function _(){v=null,i&&(o=!1,t.removeEventListener(`resize`,h)),r&&e&&(document.body.contains(e)&&document.body.removeChild(e),e=null,f=!1)}return i&&!o&&(o=!0,t.addEventListener(`resize`,h,!1)),l?l.fire(n,m,_):C(n,m,_)}return w.reset=function(){l&&l.reset(),v&&v.reset()},w}var T;function E(){return T||=w(null,{useWorker:!0,resize:!0})}function D(e,t,n,r,i,a,o){var s=new Path2D(e),c=new Path2D;c.addPath(s,new DOMMatrix(t));var l=new Path2D;return l.addPath(c,new DOMMatrix([Math.cos(o)*i,Math.sin(o)*i,-Math.sin(o)*a,Math.cos(o)*a,n,r])),l}n.exports=function(){return E().apply(this,arguments)},n.exports.reset=function(){E().reset()},n.exports.create=w,n.exports.shapeFromPath=function(e){if(!o)throw Error(`path confetti are not supported in this browser`);var t,n;typeof e==`string`?t=e:(t=e.path,n=e.matrix);var r=new Path2D(t),i=document.createElement(`canvas`).getContext(`2d`);if(!n){for(var a=1e3,s=a,c=a,l=0,u=0,d,f,p=0;p<a;p+=2)for(var m=0;m<a;m+=2)i.isPointInPath(r,p,m,`nonzero`)&&(s=Math.min(s,p),c=Math.min(c,m),l=Math.max(l,p),u=Math.max(u,m));d=l-s,f=u-c;var h=10,g=Math.min(h/d,h/f);n=[g,0,0,g,-Math.round(d/2+s)*g,-Math.round(f/2+c)*g]}return{type:`path`,path:t,matrix:n}},n.exports.shapeFromText=function(e){var t,n=1,r=`#000000`,i=`"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif`;typeof e==`string`?t=e:(t=e.text,n=`scalar`in e?e.scalar:n,i=`fontFamily`in e?e.fontFamily:i,r=`color`in e?e.color:r);var a=10*n,o=``+a+`px `+i,s=new OffscreenCanvas(a,a),c=s.getContext(`2d`);c.font=o;var l=c.measureText(t),u=Math.ceil(l.actualBoundingBoxRight+l.actualBoundingBoxLeft),d=Math.ceil(l.actualBoundingBoxAscent+l.actualBoundingBoxDescent),f=l.actualBoundingBoxLeft+2,p=l.actualBoundingBoxAscent+2;u+=4,d+=4,s=new OffscreenCanvas(u,d),c=s.getContext(`2d`),c.font=o,c.fillStyle=r,c.fillText(t,f,p);var m=1/n;return{type:`bitmap`,bitmap:s.transferToImageBitmap(),matrix:[m,0,0,m,-u*m/2,-d*m/2]}}})((function(){return typeof window<`u`?window:typeof self<`u`?self:this||{}})(),s,!1);var c=s.exports;s.exports.create;async function l(t,n={}){let r={...n,headers:{...n.body?{"Content-Type":`application/json`}:{},...n.headers}},i,a;try{i=await fetch(`${e}${t}`,r)}catch{throw Error(`Sunucuya bağlanılamadı. Lütfen tekrar deneyiniz.`)}if(i.status===204)return null;try{a=await i.json()}catch{throw Error(`Sunucudan geçersiz cevap alındı.`)}if(!i.ok){let e=Error(a?.hata||`Sunucu hatası: ${i.status}`);throw e.ayrintilar=a?.ayrintilar||[],e.status=i.status,e}return a}function u(e={}){let t=new URLSearchParams;Object.entries(e).forEach(([e,n])=>{n!==``&&n!=null&&n!==!1&&t.set(e,String(n))});let n=t.toString();return l(`/urunler${n?`?${n}`:``}`)}function d(){return l(`/urunler/istatistik`)}function f(e){return l(`/urunler/${e}`)}function p(e){return l(`/urunler`,{method:`POST`,body:JSON.stringify(e)})}function m(e,t){return l(`/urunler/${e}`,{method:`PUT`,body:JSON.stringify(t)})}function h(e){return l(`/urunler/${e}`,{method:`DELETE`})}function g(e=``){let t=new URLSearchParams;e&&t.set(`durum`,e);let n=t.toString();return l(`/siparisler${n?`?${n}`:``}`)}function _(e){return l(`/siparisler/${e}`)}function v(e){return l(`/siparisler`,{method:`POST`,body:JSON.stringify(e)})}function y(e,t){return l(`/siparisler/${e}`,{method:`PUT`,body:JSON.stringify({durum:t})})}function b(e){return l(`/siparisler/${e}`,{method:`DELETE`})}var x={TRY:1},S=null;async function C(){try{let e=new URLSearchParams({from:`TRY`,to:`USD,EUR,GBP`}),t=await fetch(`${o}?${e.toString()}`);if(!t.ok)throw Error(`Döviz bilgileri alınamadı.`);let n=await t.json();if(!n.rates||![`USD`,`EUR`,`GBP`].every(e=>Number.isFinite(n.rates[e])&&n.rates[e]>0))throw Error(`Geçersiz döviz bilgileri.`);return x={TRY:1,USD:n.rates.USD,EUR:n.rates.EUR,GBP:n.rates.GBP},S=n.date,{basarili:!0,kurlar:{...x},tarih:S}}catch(e){return console.warn(`Döviz bağlantı hatası:`,e),x={TRY:1},S=null,{basarili:!1,kurlar:{TRY:1},mesaj:`Döviz bilgileri alınamadı. Fiyatlar TL gösteriliyor.`}}}function ee(e,t=`TRY`){return!a.includes(t)||!x[t]?Number(e):Number(e)*x[t]}function w(e,t=`TRY`){let n=x[t]?t:`TRY`,r=ee(e,n);return new Intl.NumberFormat(`tr-TR`,{style:`currency`,currency:n,minimumFractionDigits:2,maximumFractionDigits:2}).format(r)}function T(){return a.filter(e=>x[e]!==void 0)}function E(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}var D={kahve:`☕`,"soguk-icecek":`🍹`,tatli:`🍰`,atistirmalik:`🥙`,"ana-yemek":`🍽️`};function te(e,t=`TRY`){return`
    <article class="urun-karti">

      <div class="urun-gorsel">
        ${D[e.kategori]||`🍴`}
      </div>

      <div class="urun-icerik">

        <span class="kategori">
          ${E(n[e.kategori])}
        </span>

        <h3>${E(e.ad)}</h3>

        <p>${E(e.aciklama)}</p>

        <div class="etiketler">

          ${e.vejetaryen?`<span class="vejetaryen">🌿 Vejetaryen</span>`:``}

          ${e.stokta?`<span class="stok-var">Stokta var</span>`:`<span class="stok-yok">Stokta yok</span>`}

        </div>

        <div class="urun-alt">

          <strong class="fiyat">
            ${w(e.fiyat,t)}
          </strong>

          <button
            type="button"
            class="sepet-ekle"
            data-id="${Number(e.id)}"
            ${e.stokta?``:`disabled`}
          >
            ${e.stokta?`Sepete Ekle +`:`Tükendi`}
          </button>

        </div>
      </div>
    </article>
  `}function O(e=`Bilgiler yükleniyor...`){return`
    <div class="yukleniyor" role="status">
      <div class="spinner"></div>
      <p>${E(e)}</p>
    </div>
  `}function k(e){let t=e instanceof Error?e.message:e,n=Array.isArray(e?.ayrintilar)?e.ayrintilar:[];return`
    <div class="hata-kutusu" role="alert">
      <span>⚠️</span>
      <h3>Bir hata oluştu</h3>
      <p>${E(t)}</p>

      ${n.length?`<ul>${n.map(e=>`<li>${E(e)}</li>`).join(``)}</ul>`:``}
    </div>
  `}function A(e=`Gösterilecek bilgi bulunamadı.`){return`
    <div class="bos-kutu">
      <span>📋</span>
      <p>${E(e)}</p>
    </div>
  `}function j(e,t=`basari`){let n=document.querySelector(`.bildirim`);n&&n.remove();let r=document.createElement(`div`);r.className=t===`hata`?`bildirim hata`:`bildirim basari`,r.setAttribute(`role`,`status`),r.textContent=`${t===`hata`?`⚠️`:`✓`} ${e}`,document.body.appendChild(r),setTimeout(()=>{r.remove()},3500)}function M(e){let t=Object.hasOwn(r,e)?e:`bilinmiyor`;return`
    <span class="durum ${t}">
      ${E(r[t]||`Bilinmiyor`)}
    </span>
  `}function ne(e){let t=new Date(e);return Number.isNaN(t.getTime())?`Tarih bilinmiyor`:t.toLocaleString(`tr-TR`)}var N=[],P=function(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}}(i.sepet,[]);Array.isArray(P)||(P=[]);var F=localStorage.getItem(i.paraBirimi)||`TRY`,I=localStorage.getItem(i.sonSiparis)||``,L,R=0,z={kategori:``,ara:``,vejetaryen:!1,stokta:!1,enFazlaFiyat:``,sirala:``};function B(){localStorage.setItem(i.sepet,JSON.stringify(P))}async function re(e){L=e,L.innerHTML=`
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

          ${Object.entries(n).map(([e,t])=>`
              <option value="${e}">
                ${E(t)}
              </option>
            `).join(``)}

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
        ${O(`Menü yükleniyor...`)}
      </div>

    </section>

    <section class="sepet-bolumu">

      <h2>🛒 Sepetim</h2>

      <div id="sepet-listesi"></div>

      <div id="sepet-toplam"></div>

      <label for="masa-no">Masa Numarası</label>

      <select id="masa-no">
        <option value="">Masa Seçiniz</option>

        ${Array.from({length:30},(e,t)=>`
          <option value="${t+1}">
            Masa ${t+1}
          </option>
        `).join(``)}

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
        value="${E(I)}"
        placeholder="Sipariş numaranız"
        aria-label="Sipariş numarası"
      >

      <button id="siparis-sorgula" type="button">
        Siparişi Sorgula
      </button>

      <div id="takip-sonuc"></div>

    </section>
  `,ue();try{let[e,t]=await Promise.all([u(z),C()]);N=e;let n=T();n.includes(F)||(F=`TRY`);let r=L.querySelector(`#para-birimi`);r.innerHTML=n.map(e=>`
      <option value="${e}">
        ${e}
      </option>
    `).join(``),r.value=F,L.querySelector(`#doviz-bilgi`).textContent=t.basarili?`Döviz kuru tarihi: ${t.tarih}`:t.mesaj,V(),U()}catch(e){L.querySelector(`#urun-listesi`).innerHTML=k(e),U()}}function V(){let e=L.querySelector(`#urun-listesi`);e.innerHTML=N.length===0?A(`Aramanıza uygun ürün bulunamadı.`):N.map(e=>te(e,F)).join(``)}async function H(){let e=++R;z={kategori:L.querySelector(`#kategori-sec`).value,ara:L.querySelector(`#urun-ara`).value.trim(),vejetaryen:L.querySelector(`#vejetaryen-filtre`).checked,stokta:L.querySelector(`#stok-filtre`).checked,enFazlaFiyat:L.querySelector(`#en-fazla-fiyat`).value,sirala:L.querySelector(`#fiyat-sirala`).value},L.querySelector(`#urun-listesi`).innerHTML=O();try{let t=await u(z);if(e!==R)return;N=t,V()}catch(t){if(e!==R)return;L.querySelector(`#urun-listesi`).innerHTML=k(t)}}function ie(e){let t=N.find(t=>t.id===e);if(!t||!t.stokta){j(`Bu ürün stokta bulunmuyor.`,`hata`);return}let n=P.find(t=>t.urunId===e);if(n){if(n.adet>=10){j(`Bir üründen en fazla 10 adet ekleyebilirsiniz.`,`hata`);return}n.adet++}else P.push({urunId:t.id,ad:t.ad,fiyat:t.fiyat,adet:1});B(),U(),j(`${t.ad} sepete eklendi.`)}function ae(e,t){let n=P.find(t=>t.urunId===e);if(!n)return;let r=n.adet+t;r>10?j(`En fazla 10 adet eklenebilir.`,`hata`):r<=0?oe(e):(n.adet=r,B(),U())}function oe(e){P=P.filter(t=>t.urunId!==e),B(),U(),j(`Ürün sepetten kaldırıldı.`)}function U(){let e=L.querySelector(`#sepet-listesi`),t=L.querySelector(`#sepet-toplam`),n=L.querySelector(`#siparis-ver`);P.length===0?(e.innerHTML=A(`Sepetiniz henüz boş.`),t.innerHTML=`
      <strong>Toplam: ${w(0,F)}</strong>
    `,n.disabled=!0):(e.innerHTML=P.map(e=>`
    <div class="sepet-satir">

      <div>
        <h4>${E(e.ad)}</h4>
        <p>${w(e.fiyat,F)}</p>
      </div>

      <div class="adet-kontrol">

        <button
          type="button"
          class="adet-azalt"
          data-id="${Number(e.urunId)}"
        >−</button>

        <span>${Number(e.adet)}</span>

        <button
          type="button"
          class="adet-artir"
          data-id="${Number(e.urunId)}"
        >+</button>

      </div>

      <strong>
        ${w(e.fiyat*e.adet,F)}
      </strong>

      <button
        type="button"
        class="sepet-sil"
        data-id="${Number(e.urunId)}"
      >
        Sil
      </button>

    </div>
  `).join(``),t.innerHTML=`
    <strong>
      Toplam: ${w(P.reduce((e,t)=>e+t.fiyat*t.adet,0),F)}
    </strong>
  `,n.disabled=!1)}async function se(){let e=Number(L.querySelector(`#masa-no`).value),t=L.querySelector(`#siparis-sonuc`),n=L.querySelector(`#siparis-ver`);if(P.length===0){j(`Sepetiniz boş.`,`hata`);return}if(!Number.isInteger(e)||e<1||e>30){j(`Lütfen masa numarası seçiniz.`,`hata`);return}let r={masaNo:e,kalemler:P.map(e=>({urunId:e.urunId,adet:e.adet}))};n.disabled=!0,t.innerHTML=O(`Siparişiniz gönderiliyor...`);try{let e=await v(r);I=String(e.id),localStorage.setItem(i.sonSiparis,I),P=[],B(),U(),L.querySelector(`#takip-id`).value=I,t.innerHTML=`
      <div class="basari-kutusu" role="status">

        <h3>🎉 Siparişiniz Alındı!</h3>

        <p>Sipariş No: #${Number(e.id)}</p>

        <p>Masa No: ${Number(e.masaNo)}</p>

        <p>
          Toplam:
          ${w(e.toplam,F)}
        </p>

        ${M(e.durum)}

        <p>Şam Beach'i tercih ettiğiniz için teşekkürler.</p>

      </div>
    `,j(`Siparişiniz başarıyla oluşturuldu.`),c({particleCount:120,spread:75,origin:{y:.6},disableForReducedMotion:!0})}catch(e){t.innerHTML=k(e),j(`Sipariş oluşturulamadı.`,`hata`)}finally{n.disabled=P.length===0}}async function ce(){let e=Number(L.querySelector(`#takip-id`).value),t=L.querySelector(`#takip-sonuc`),n=L.querySelector(`#siparis-sorgula`);if(!Number.isSafeInteger(e)||e<=0)j(`Geçerli bir sipariş numarası giriniz.`,`hata`);else{n.disabled=!0,t.innerHTML=O(`Sipariş sorgulanıyor...`);try{let n=await _(e);t.innerHTML=`
      <div class="takip-karti">

        <h3>Sipariş #${Number(n.id)}</h3>

        <p>Masa: ${Number(n.masaNo)}</p>

        <p>Tarih: ${ne(n.tarih)}</p>

        ${M(n.durum)}

        <h4>Sipariş İçeriği</h4>

        <ul>
          ${n.kalemler.map(e=>`
            <li>
              ${E(e.ad)}
              × ${Number(e.adet)}
              —
              ${w(e.araToplam,F)}
            </li>
          `).join(``)}
        </ul>

        <strong>
          Toplam:
          ${w(n.toplam,F)}
        </strong>

      </div>
    `}catch(e){t.innerHTML=k(e)}finally{n.disabled=!1}}}function le(){L.querySelector(`#urun-ara`).value=``,L.querySelector(`#kategori-sec`).value=``,L.querySelector(`#fiyat-sirala`).value=``,L.querySelector(`#en-fazla-fiyat`).value=``,L.querySelector(`#vejetaryen-filtre`).checked=!1,L.querySelector(`#stok-filtre`).checked=!1,H()}function ue(){let e;L.querySelector(`#urun-ara`).addEventListener(`input`,()=>{clearTimeout(e),e=setTimeout(H,350)}),[`#kategori-sec`,`#fiyat-sirala`,`#en-fazla-fiyat`,`#vejetaryen-filtre`,`#stok-filtre`].forEach(e=>{L.querySelector(e).addEventListener(`change`,H)}),L.querySelector(`#filtre-temizle`).addEventListener(`click`,le),L.querySelector(`#para-birimi`).addEventListener(`change`,e=>{F=e.target.value,localStorage.setItem(i.paraBirimi,F),V(),U()}),L.querySelector(`#urun-listesi`).addEventListener(`click`,e=>{let t=e.target.closest(`.sepet-ekle`);t&&!t.disabled&&ie(Number(t.dataset.id))}),L.querySelector(`#sepet-listesi`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-id]`);if(!t)return;let n=Number(t.dataset.id);t.classList.contains(`adet-artir`)&&ae(n,1),t.classList.contains(`adet-azalt`)&&ae(n,-1),t.classList.contains(`sepet-sil`)&&oe(n)}),L.querySelector(`#siparis-ver`).addEventListener(`click`,se),L.querySelector(`#siparis-sorgula`).addEventListener(`click`,ce)}var W,G=null;async function de(e){W=e,G=null,W.innerHTML=`
    <section class="yonetim-baslik">
      <h1>Şam Beach Yönetim Paneli</h1>
      <p>Ürünleri ve müşteri siparişlerini yönetin.</p>
    </section>

    <section class="istatistik-bolumu">

      <h2>📊 Restoran İstatistikleri</h2>

      <div id="istatistikler" class="istatistik-grid">
        ${O()}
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
          ${Object.entries(n).map(([e,t])=>`
              <option value="${e}">
                ${E(t)}
              </option>
            `).join(``)}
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
        ${O()}
      </div>

    </section>

    <section class="siparis-yonetim-bolumu">

      <h2>📋 Sipariş Yönetimi</h2>

      <select
        id="siparis-durum-filtre"
        aria-label="Sipariş durumu"
      >

        <option value="">Tüm Siparişler</option>

        ${Object.entries(r).map(([e,t])=>`
            <option value="${e}">
              ${E(t)}
            </option>
          `).join(``)}

      </select>

      <button id="siparis-yenile" type="button">
        Siparişleri Yenile
      </button>

      <div id="yonetim-siparisler">
        ${O()}
      </div>

    </section>
  `,at(),await Promise.all([K(),q(),Y()])}async function K(){let e=W.querySelector(`#istatistikler`);e.innerHTML=O();try{let t=await d();e.innerHTML=`
      <div class="istatistik-kart">
        <span>🍽️</span>
        <h3>Toplam Ürün</h3>
        <strong>${Number(t.toplamUrun)}</strong>
      </div>

      <div class="istatistik-kart">
        <span>💰</span>
        <h3>Ortalama Fiyat</h3>
        <strong>
          ${w(t.ortalamaFiyat)}
        </strong>
      </div>

      <div class="istatistik-kart">
        <span>📦</span>
        <h3>Stokta Olmayan</h3>
        <strong>${Number(t.stoktaOlmayan)}</strong>
      </div>

      ${Object.entries(t.kategoriDagilimi).map(([e,t])=>`
          <div class="istatistik-kart">
            <h3>
              ${E(n[e]||e)}
            </h3>
            <strong>${Number(t)}</strong>
          </div>
        `).join(``)}
    `}catch(t){e.innerHTML=k(t)}}async function q(){let e=W.querySelector(`#yonetim-urunler`);e.innerHTML=O();try{let t=await u();if(t.length===0){e.innerHTML=A(`Henüz ürün bulunmuyor.`);return}e.innerHTML=`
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

          ${t.map(e=>`
            <tr>

              <td>${Number(e.id)}</td>

              <td>${E(e.ad)}</td>

              <td>
                ${E(n[e.kategori])}
              </td>

              <td>${w(e.fiyat)}</td>

              <td>${e.vejetaryen?`Evet`:`Hayır`}</td>

              <td>
                ${e.stokta?`Var`:`Yok`}
              </td>

              <td>
                <button
                  type="button"
                  class="urun-duzenle"
                  data-id="${Number(e.id)}"
                >
                  Düzenle
                </button>

                <button
                  type="button"
                  class="urun-sil"
                  data-id="${Number(e.id)}"
                >
                  Sil
                </button>
              </td>

            </tr>
          `).join(``)}

        </tbody>
      </table>
    `}catch(t){e.innerHTML=k(t)}}function J(){G=null,W.querySelector(`#urun-form`).reset(),W.querySelector(`#urun-stok`).checked=!0,W.querySelector(`#form-baslik`).textContent=`Yeni Ürün Ekle`,W.querySelector(`#urun-kaydet`).textContent=`Ürünü Ekle`,W.querySelector(`#form-sonuc`).innerHTML=``}async function et(e){e.preventDefault();let t=W.querySelector(`#form-sonuc`),n=W.querySelector(`#urun-kaydet`),r={ad:W.querySelector(`#urun-ad`).value.trim(),kategori:W.querySelector(`#urun-kategori`).value,fiyat:Number(W.querySelector(`#urun-fiyat`).value),aciklama:W.querySelector(`#urun-aciklama`).value.trim(),vejetaryen:W.querySelector(`#urun-vejetaryen`).checked,stokta:W.querySelector(`#urun-stok`).checked};n.disabled=!0,t.innerHTML=O(`Ürün kaydediliyor...`);try{G===null?(await p(r),j(`Yeni ürün başarıyla eklendi.`)):(await m(G,r),j(`Ürün başarıyla güncellendi.`)),J(),await Promise.all([K(),q()])}catch(e){t.innerHTML=k(e)}finally{n.disabled=!1}}async function tt(e){try{let t=await f(e);G=e,W.querySelector(`#urun-ad`).value=t.ad,W.querySelector(`#urun-kategori`).value=t.kategori,W.querySelector(`#urun-fiyat`).value=t.fiyat,W.querySelector(`#urun-aciklama`).value=t.aciklama,W.querySelector(`#urun-vejetaryen`).checked=t.vejetaryen,W.querySelector(`#urun-stok`).checked=t.stokta,W.querySelector(`#form-baslik`).textContent=`Ürün Düzenle`,W.querySelector(`#urun-kaydet`).textContent=`Değişiklikleri Kaydet`,W.querySelector(`#form-sonuc`).innerHTML=``,W.querySelector(`#urun-form`).scrollIntoView({behavior:`smooth`,block:`center`})}catch(e){j(e.message,`hata`)}}async function nt(e){if(window.confirm(`Bu ürünü silmek istediğinize emin misiniz?`))try{await h(e),G===e&&J(),j(`Ürün başarıyla silindi.`),await Promise.all([K(),q()])}catch(e){j(e.message,`hata`)}}async function Y(){let e=W.querySelector(`#yonetim-siparisler`),t=W.querySelector(`#siparis-durum-filtre`).value;e.innerHTML=O(`Siparişler yükleniyor...`);try{let n=await g(t);if(n.length===0){e.innerHTML=A(`Gösterilecek sipariş bulunamadı.`);return}e.innerHTML=n.map(e=>`
      <article class="yonetim-siparis-karti">

        <div class="siparis-baslik">

          <h3>Sipariş #${Number(e.id)}</h3>

          ${M(e.durum)}

        </div>

        <p>
          <strong>Masa:</strong>
          ${Number(e.masaNo)}
        </p>

        <p>
          <strong>Tarih:</strong>
          ${ne(e.tarih)}
        </p>

        <h4>Sipariş İçeriği</h4>

        <ul class="siparis-kalemleri">

          ${e.kalemler.map(e=>`
            <li>
              ${E(e.ad)}
              × ${Number(e.adet)}
              —
              ${w(e.araToplam)}
            </li>
          `).join(``)}

        </ul>

        <p class="siparis-toplam">
          <strong>
            Toplam: ${w(e.toplam)}
          </strong>
        </p>

        <div class="siparis-islemleri">

          ${e.durum===`hazirlaniyor`?`
            <button
              type="button"
              class="siparis-durum-degistir"
              data-id="${Number(e.id)}"
              data-durum="hazir"
            >
              Hazır Olarak İşaretle
            </button>

            <button
              type="button"
              class="siparis-iptal"
              data-id="${Number(e.id)}"
            >
              Siparişi İptal Et
            </button>
          `:``}

          ${e.durum===`hazir`?`
            <button
              type="button"
              class="siparis-durum-degistir"
              data-id="${Number(e.id)}"
              data-durum="teslim-edildi"
            >
              Teslim Edildi
            </button>
          `:``}

          ${e.durum===`teslim-edildi`?`
            <span class="tamamlandi">
              ✓ Sipariş tamamlandı
            </span>
          `:``}

        </div>

      </article>
    `).join(``)}catch(t){e.innerHTML=k(t)}}async function rt(e,t){try{await y(e,t),j(`Sipariş durumu güncellendi.`),await Y()}catch(e){j(e.message,`hata`)}}async function it(e){if(window.confirm(`Bu siparişi iptal etmek istediğinize emin misiniz?`))try{await b(e),j(`Sipariş başarıyla iptal edildi.`),await Y()}catch(e){j(e.message,`hata`)}}function at(){W.querySelector(`#urun-form`).addEventListener(`submit`,et),W.querySelector(`#form-temizle`).addEventListener(`click`,J),W.querySelector(`#siparis-durum-filtre`).addEventListener(`change`,Y),W.querySelector(`#siparis-yenile`).addEventListener(`click`,Y),W.querySelector(`#yonetim-urunler`).addEventListener(`click`,async e=>{let t=e.target.closest(`button[data-id]`);if(!t||t.disabled)return;let n=Number(t.dataset.id);t.disabled=!0;try{t.classList.contains(`urun-duzenle`)&&await tt(n),t.classList.contains(`urun-sil`)&&await nt(n)}finally{t.disabled=!1}}),W.querySelector(`#yonetim-siparisler`).addEventListener(`click`,async e=>{let t=e.target.closest(`button[data-id]`);if(!t||t.disabled)return;let n=Number(t.dataset.id);t.disabled=!0;try{t.classList.contains(`siparis-durum-degistir`)&&await rt(n,t.dataset.durum),t.classList.contains(`siparis-iptal`)&&await it(n)}finally{t.disabled=!1}})}console.log(`BPR103 Ödev 2 | Şehid Şemma | 260053023`);var ot=document.querySelector(`#app`);ot.innerHTML=`
  <header class="ust-menu">

    <div class="logo">
      <span class="logo-simge">🌴</span>

      <div>
        <strong>${E(t.ad)}</strong>
        <small lang="ar" dir="rtl">
          ${E(t.arapcaAd)}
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
      ${E(t.ders)}
    </p>

    <p>
      Eğitim amaçlı restoran yönetim projesidir.
    </p>

    <p>
      © ${new Date().getFullYear()} Şam Beach
    </p>

  </footer>
`;var X=document.querySelector(`#musteri-ekran`),Z=document.querySelector(`#yonetim-ekran`),Q=document.querySelector(`#musteri-sekme`),$=document.querySelector(`#yonetim-sekme`),st=!1;async function ct(e){if(st)return;[`musteri`,`yonetim`].includes(e)||(e=`musteri`),st=!0,Q.disabled=!0,$.disabled=!0;let t=e===`musteri`;X.hidden=!t,Z.hidden=t,Q.classList.toggle(`aktif`,t),$.classList.toggle(`aktif`,!t),Q.setAttribute(`aria-pressed`,String(t)),$.setAttribute(`aria-pressed`,String(!t)),localStorage.setItem(i.aktifSekme,e);try{t?await re(X):await de(Z)}catch(e){let n=t?X:Z;n.innerHTML=k(e)}finally{st=!1,Q.disabled=!1,$.disabled=!1}}Q.addEventListener(`click`,()=>{ct(`musteri`)}),$.addEventListener(`click`,()=>{ct(`yonetim`)}),ct(localStorage.getItem(i.aktifSekme)||`musteri`);