import assert from "node:assert/strict";
import test from "node:test";
import { analyzePoem, countSyllables, parsePoem, renderPoem } from "../src/index.js";

test("empty input and blank lines produce no stanzas", () => {
  for (const text of ["", "\r\n  \t\n\u00a0\u2028\u2029"]) {
    assert.deepEqual(parsePoem(text), []);
    assert.equal(renderPoem(text), "");
    assert.deepEqual(analyzePoem(text), { stanzaCount: 0, lineCount: 0, syllables: [] });
  }
});

test("blank runs separate stanzas and preserve nonblank lines verbatim", () => {
  const text = "\n  Güneş   \r\n\tbir kuş\r \t\r\n\n\nI\u0307z  \n\n";
  assert.deepEqual(parsePoem(text), [["  Güneş   ", "\tbir kuş"], ["I\u0307z  "]]);
});

test("mixed line endings and explicit Unicode paragraphs preserve structure", () => {
  const text = "bir\riki\r\nüç\ndört\u2028beş\u2029altı\u2028\u2028yedi";
  assert.deepEqual(parsePoem(text), [["bir", "iki", "üç", "dört", "beş"], ["altı"], ["yedi"]]);
});

test("HTML output preserves line breaks and escapes all user markup", () => {
  const text = "  Ay & su\n<gün> \"ışık\" 'gölge'\n\n</p>&lt;";
  assert.equal(
    renderPoem(text),
    '<p class="dize-stanza">  Ay &amp; su<br>&lt;gün&gt; &quot;ışık&quot; &#39;gölge&#39;</p>\n' +
      '<p class="dize-stanza">&lt;/p&gt;&amp;lt;</p>',
  );
});

test("the Turkish vowel estimate handles case, circumflexes and decomposed accents", () => {
  for (const letters of ["aeıioöuüâîû", "AEIİOÖUÜÂÎÛ"]) {
    assert.equal(countSyllables(letters), 11);
    assert.equal(countSyllables(letters.normalize("NFD")), 11);
  }
  assert.equal(countSyllables("BİR ŞİİR, bir kâğıt."), 6);
  assert.equal(countSyllables("123 — 🌙"), 0);
});

test("analysis follows the same stanza and line order as the input", () => {
  assert.deepEqual(analyzePoem("Gün iner\nBir kuş\n\nDağlara doğru\n…"), {
    stanzaCount: 2,
    lineCount: 4,
    syllables: [[3, 2], [5, 0]],
  });
});

test("invalid inputs fail rather than silently converting to text", () => {
  for (const fn of [parsePoem, renderPoem, countSyllables, analyzePoem]) {
    for (const value of [null, undefined, 42, ["a"]]) {
      assert.throws(() => fn(value), TypeError);
    }
  }
});
