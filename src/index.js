const htmlEntities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(line) {
  return line.replace(/[&<>"']/g, (char) => htmlEntities[char]);
}

function requireString(text) {
  if (typeof text !== "string") throw new TypeError("Expected a string");
}

/** Keep each nonblank line intact, including its indentation and trailing spaces. */
export function parsePoem(text) {
  requireString(text);
  const stanzas = [];
  let stanza = [];

  // A Unicode paragraph separator ends a stanza even without a blank line.
  const lines = text.replace(/\u2029/g, "\n\n").split(/\r\n|[\r\n\u2028]/);
  for (const line of lines) {
    if (line.trim() === "") {
      if (stanza.length) stanzas.push(stanza);
      stanza = [];
    } else {
      stanza.push(line);
    }
  }
  if (stanza.length) stanzas.push(stanza);
  return stanzas;
}

/** Use white-space: pre-wrap on .dize-stanza to display indentation. */
export function renderPoem(text) {
  return parsePoem(text)
    .map((lines) => '<p class="dize-stanza">' + lines.map(escapeHtml).join("<br>") + "</p>")
    .join("\n");
}

/** Estimate Turkish syllables by counting written vowels, without inferring pronunciation. */
export function countSyllables(line) {
  requireString(line);
  const vowels = line.normalize("NFC").match(/[aeıioöuüâîûAEIİOÖUÜÂÎÛ]/gu);
  return vowels?.length ?? 0;
}

export function analyzePoem(text) {
  const stanzas = parsePoem(text);
  return {
    stanzaCount: stanzas.length,
    lineCount: stanzas.reduce((total, lines) => total + lines.length, 0),
    syllables: stanzas.map((lines) => lines.map(countSyllables)),
  };
}
