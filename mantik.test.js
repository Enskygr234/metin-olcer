const test = require("node:test");
const assert = require("node:assert");
const M = require("./mantik.js");

test("heceler", () => {
  for (const [k, n] of [["kar", 1], ["IŞIK", 2], ["İstanbul", 3], ["okunabilirlik", 6], ["kâğıt", 2], ["saat", 2], ["1996", 1]]) {
    assert.equal(M.hece(k), n, k);
  }
  assert.equal(M.hece("küçük"), 2); // ayrık yazılmış Türkçe harfler
});

test("kelimeler", () => {
  assert.deepEqual(M.kelimeler("Nardugan'a 3,5 gün kaldı!"), ["Nardugan'a", "3,5", "gün", "kaldı"]);
  assert.deepEqual(M.kelimeler("... — !"), []);
});

test("cümleler", () => {
  assert.equal(M.cumleler("Kar yağdı. Üşüdün mü? Hayır!").length, 3);
  assert.equal(M.cumleler("Hava 3.5 derece. Soğuk…").length, 2);
  assert.equal(M.cumleler("Başlık\nNoktasız satır").length, 2);
});

test("okunabilirlik formülü", () => {
  const s = M.olc("Kar yağdı. Hava soğuk.");
  assert.equal(s.kelime, 4);
  assert.equal(s.cumle, 2);
  assert.equal(s.hece, 7);
  // 198,825 - 40,175 * 1,75 - 2,61 * 2 = 123,3; puan 100 ile sınırlıdır
  assert.equal(s.puan, 100);
  assert.equal(s.duzey, "Çok kolay");
  const u = M.olc("Uluslararasılaştırma değerlendirmelerindeki belirsizliklerin giderilememesi.");
  assert.equal(u.puan, 0);
  assert.equal(u.duzey, "Çok zor");
});

test("boş metin ve sık kelimeler", () => {
  assert.equal(M.olc("  \n ").puan, null);
  assert.deepEqual(M.olc("Kış geldi ve KIŞ gitti ve ve").sik, [["kış", 2]]);
});

test("uzun cümleler bulunur", () => {
  assert.equal(M.olc("kar ".repeat(21) + ". Kısa.").uzun[0].kelime, 21);
});
