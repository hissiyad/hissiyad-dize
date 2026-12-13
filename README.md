# Hissiyad Dize

[Çevrimdışı uygulamayı indir](https://github.com/hissiyad/hissiyad-dize/releases/latest/download/dize.html) · [Sürümler](https://github.com/hissiyad/hissiyad-dize/releases) · [MIT lisansı](LICENSE)

Dize, Türkçe şiirlerde dize ve kıta sınırlarını koruyan küçük bir JavaScript kütüphanesi. Metin girdisinden girintileri koruyan bir önizleme ve HTML çıktısı üretir. Her dizenin yaklaşık hece sayısını verir.

Bağımlılık ya da API anahtarı gerekmez. Tarayıcı demosu çevrimdışı çalışır. Metni sunucuya göndermez, sayfa yenilendiğinde taslağı saklamaz. Saklamak istediğiniz şiirleri **Metni indir** ile düz metin olarak kaydedin.

## Deneme

[Sürümlerden](https://github.com/hissiyad/hissiyad-dize/releases) indirdiğiniz `dize.html` dosyasını tarayıcıda açın. Kendi şiirinizi yazın veya yapıştırın. Kıtalar arasına boş satır ekleyin. **Hece** kutusu sayıları gösterir, **HTML** kutusu çıktıyı açar. **HTML’yi kopyala** düğmesi için tarayıcınız pano izni isteyebilir.

Kaynak koddan aynı dosyayı yeniden üretmek için Node.js 20 veya üstüyle çalıştırın.

```sh
npm test
npm run demo
```

## Kütüphane

```js
import { analyzePoem, parsePoem, renderPoem, countSyllables } from "./src/index.js";

const poem = "Gün iner\n  Bir kuş\n\nDağlara doğru";
parsePoem(poem);       // [["Gün iner", "  Bir kuş"], ["Dağlara doğru"]]
analyzePoem(poem);     // { stanzaCount: 2, lineCount: 3, syllables: [[3, 2], [5]] }
countSyllables("Şiir"); // 2
renderPoem(poem);      // Her kıta bir <p>, dizeler arasında <br>
```

`renderPoem` girişi düz metin kabul eder, HTML özel karakterlerini kodlar. Örnek stil girintilerin tarayıcıda görünmesini sağlar.

```css
.dize-stanza {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  margin: 0 0 1.5em;
}
```

## Sınırlar

- Boş satır dizileri tek bir kıta ayrımı sayılır. Dolu dizelerde baştaki ve sondaki boşluklar saklanır.
- LF, CRLF, CR ve U+2028 satır sonu kabul edilir. U+2029 kıtayı sonlandırır.
- Hece tahmini, düzeltme işaretli harfler dahil Türkçe ünlüleri sayar. Kısaltmalar, sayılar, yabancı sözcükler ve söyleyiş farkları sonucu etkileyebilir. Araç aruz ölçüsünü çözümlemez.
- Dört işlev de yalnızca metin kabul eder. Diğer türlerde `TypeError` döner.

## English

A dependency-free JavaScript library and offline demo for Turkish poetry. It preserves indentation, groups lines into stanzas, escapes plain text for HTML output and estimates syllables from written vowels. The demo runs locally without an API, telemetry or storage. Run `npm test` and `npm run demo`, then open `dize.html`. The estimate does not account for pronunciation or meter.

## Katkı

Bir hata örneği verirken kendi yazdığınız iki üç dizeyi ve beklediğiniz sonucu ekleyin. Başkalarının özel taslaklarını paylaşmayın. Düzeltmeler için aynı örneği `test/dize.test.js` içinde bir teste dönüştürün.
