import { parsePoem, renderPoem, analyzePoem } from "../src/index.js";

const get = id => document.getElementById(id);
const input = get('poem');
const example = input.value;
const preview = get('preview');
const source = get('source');
const view = get('view');
const status = get('status');
const counts = get('counts');
let previous = null;

function update() {
  const text = input.value;
  const { stanzaCount, lineCount, syllables } = analyzePoem(text);
  get('summary').textContent = stanzaCount + ' kıta · ' + lineCount + ' dize';
  get('reset').textContent = previous !== null ? 'Geri al' : text === example ? 'Temizle' : 'Örneği aç';
  preview.replaceChildren();
  status.textContent = '';
  const fragment = document.createDocumentFragment();
  for (const [s, stanza] of parsePoem(text).entries()) {
    const group = document.createElement('p');
    for (const [i, line] of stanza.entries()) {
      const row = document.createElement('span');
      row.className = 'line';
      const content = document.createElement('span');
      content.textContent = line;
      row.append(content);
      if (counts.checked) {
        const num = document.createElement('small');
        num.textContent = syllables[s][i];
        num.setAttribute('aria-label', syllables[s][i] + ' hece');
        row.append(num);
      }
      group.append(row);
    }
    fragment.append(group);
  }
  preview.append(fragment);
  if (!lineCount) preview.textContent = 'İlk dizeyi yazınca şiirin burada görünecek.';
  source.value = renderPoem(text);
  get('save').disabled = get('copy').disabled = lineCount === 0;
  const asHtml = view.checked;
  preview.hidden = asHtml;
  source.hidden = !asHtml;
  counts.disabled = asHtml;
  get('note').textContent = asHtml
    ? 'Girintiler için .dize-stanza sınıfına white-space: pre-wrap kuralını ekle.'
    : 'Hece sayısı yazılı ünlülere göre tahmin edilir. Okunuşa göre değişebilir.';
}
input.addEventListener('input', () => {previous = null; update();});
counts.addEventListener('change', update);
view.addEventListener('change', update);
get('reset').addEventListener('click', () => {
  if (previous !== null) {
    input.value = previous;
    previous = null;
  } else if (input.value === example) {
    input.value = '';
  } else {
    if (input.value) previous = input.value;
    input.value = example;
  }
  update();
  input.focus();
});
get('save').addEventListener('click', () => {
  const href = URL.createObjectURL(new Blob([input.value], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'siir.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 3000);
});
get('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(source.value);
    status.textContent = 'HTML kopyalandı.';
  } catch {
    view.checked = true;
    update();
    source.focus();
    source.select();
    status.textContent = 'HTML seçildi. Kopyala komutunu kullanabilirsin.';
  }
});
update();
