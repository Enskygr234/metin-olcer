# Metin Ölçer

**[▶ Metnini ölç](https://enskygr234.github.io/metin-olcer/)**

![Metin Ölçer ekran görüntüsü](docs/ekran.png)

Türkçe bir metnin ne kadar kolay okunduğunu sen yazarken ölçer. **Metnin tarayıcından dışarı gönderilmez.**

- 0–100 arası okunabilirlik puanı
- Kelime, cümle, hece ve karakter sayısı
- Yaklaşık sessiz (dakikada 200 kelime) ve sesli (dakikada 130 kelime) okuma süresi
- Sık geçen kelimeler ve 20 kelimeden uzun cümleler

## Puan nasıl hesaplanıyor?

Atesman'ın 1988'de Türkçeye uyarladığı okunabilirlik formülü kullanılır:

```
198,825 − 40,175 × (hece / kelime) − 2,610 × (kelime / cümle)
```

| Puan | Düzey |
|---|---|
| 90–100 | Çok kolay |
| 70–89 | Kolay |
| 50–69 | Orta |
| 30–49 | Zor |
| 0–29 | Çok zor |

Puan 0 ile 100 arasında tutulur. Formül yalnızca kelime ve cümle uzunluğuna bakar, anlamı ölçmez. Çok kısa metinlerde sonuç yanıltıcı olabilir. Sayılar ve ünlüsü olmayan kısaltmalar tek hece sayılır; "Dr." gibi noktalı kısaltmalar cümle sonu sanılabilir.

## Bilgisayarında çalıştır

Kurulum gerekmez. Dosyaları indir ve `index.html` dosyasını tarayıcında aç.

## Testler

```bash
node --test
```

Testler her gönderimde GitHub Actions'ta da çalışır (Node.js 22 ya da üstü gerekir).

## Lisans

[MIT](LICENSE)
