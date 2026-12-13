import { readFile, writeFile } from "node:fs/promises";

// Bundle local sources into a single offline document. No server or dependencies.
const read = (name) => readFile(new URL(name, import.meta.url), "utf8");
const [template, core, ui] = await Promise.all([
  read("./template.html"), read("../src/index.js"), read("./ui.js"),
]);
const js = core + "\n" + ui.replace(/^import .* from "\.\.\/src\/index\.js";\s*/m, "");
if (/<\/script/i.test(js)) throw new Error("Unexpected script end tag");
const html = template.replace("<!-- scripts -->", () => '<script type="module">\n' + js + '</script>');
await writeFile(new URL("../dize.html", import.meta.url), html);
