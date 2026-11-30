/* Metin Ölçer: Türkçe metin ölçümleri. Tarayıcıda ve Node'da çalışır. */
(function (kok) {
  "use strict";
  const KELIME = /[\p{L}\p{N}]+(?:['’\-.,][\p{L}\p{N}]+)*/gu;
  const UNLU = /[aeıioöuüâîû]/g;
  const DOLGU = new Set(("ve ile de da ki mi mı mu mü bir bu şu o için gibi ama fakat çok daha en ne ya hem her " +
    "kadar sonra önce ben sen biz siz onlar değil var yok olan olarak ise diye veya ancak çünkü").split(" "));

  const kucult = (s) => s.normalize("NFC").toLocaleLowerCase("tr");
  const kelimeler = (m) => m.normalize("NFC").match(KELIME) || [];
  // Türkçede her hecede tek ünlü vardır; ünlüsü olmayanlar (sayı, kısaltma) bir hece sayılır
  const hece = (k) => Math.max(1, (kucult(k).match(UNLU) || []).length);
  const cumleler = (m) => m.split(/(?<=[.!?…]["”’')\]]*)\s+|\n+/u).map((c) => c.trim()).filter((c) => kelimeler(c).length);

  const DUZEYLER = [[90, "Çok kolay"], [70, "Kolay"], [50, "Orta"], [30, "Zor"], [-Infinity, "Çok zor"]];

  function olc(metin) {
    const k = kelimeler(metin), c = cumleler(metin);
    const heceSayisi = k.reduce((t, x) => t + hece(x), 0);
    const sonuc = {
      karakter: [...metin.normalize("NFC")].length,
      kelime: k.length, cumle: c.length, hece: heceSayisi,
      heceOrt: k.length ? heceSayisi / k.length : 0,
      kelimeOrt: c.length ? k.length / c.length : 0,
      okumaSn: Math.round(k.length / 200 * 60),
      konusmaSn: Math.round(k.length / 130 * 60),
      puan: null, duzey: null,
    };
    if (k.length) {
      // Atesman (1988) Türkçe okunabilirlik formülü
      const ham = 198.825 - 40.175 * sonuc.heceOrt - 2.61 * sonuc.kelimeOrt;
      sonuc.puan = Math.max(0, Math.min(100, Math.round(ham)));
      sonuc.duzey = DUZEYLER.find(([sinir]) => sonuc.puan >= sinir)[1];
    }
    const sayac = new Map();
    for (const x of k.map(kucult)) if (x.length > 1 && !DOLGU.has(x)) sayac.set(x, (sayac.get(x) || 0) + 1);
    sonuc.sik = [...sayac].filter(([, n]) => n > 1).sort((a, z) => z[1] - a[1] || a[0].localeCompare(z[0], "tr")).slice(0, 8);
    sonuc.uzun = c.map((x) => ({ metin: x, kelime: kelimeler(x).length })).filter((x) => x.kelime > 20)
      .sort((a, z) => z.kelime - a.kelime).slice(0, 3);
    return sonuc;
  }

  const Metin = { olc, hece, kelimeler, cumleler };
  if (typeof module !== "undefined") module.exports = Metin; else kok.Metin = Metin;
})(this);
