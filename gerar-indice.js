// ============================================================
//  gerar-indice.js  —  cria os índices do site:
//     sheets/index.js        (lista das músicas da pasta "sheets")
//     soundfonts/index.js    (lista dos .sf2 da pasta "soundfonts")
//  Uso (na pasta do site, ao lado de "sheets" e "soundfonts"):
//      node gerar-indice.js
//  Rode sempre que adicionar/remover/alterar arquivos.
//  (Ou use o workflow .github/workflows/sheets-index.yml para
//   o GitHub rodar isso sozinho a cada envio.)
// ============================================================
const fs = require("fs"), path = require("path"), vm = require("vm");
const bonito = s => s.replace(/[-_]+/g, " ").replace(/(^|\s)\p{L}/gu, c => c.toUpperCase());

// ---------- SHEETS ----------
const dir = path.join(__dirname, "sheets");
if (fs.existsSync(dir)) {
  const ignorar = new Set(["index.js", "exemplo.js"]);
  const saida = []; let problemas = 0;
  for (const arq of fs.readdirSync(dir).filter(f => f.endsWith(".js") && !ignorar.has(f)).sort()) {
    const id = arq.slice(0, -3);
    let o = null;
    try {
      vm.runInNewContext(fs.readFileSync(path.join(dir, arq), "utf8"), { SHEET: x => { o = x; } }, { timeout: 1000 });
    } catch (e) { console.warn("⚠ erro em", arq, "-", e.message); problemas++; continue; }
    if (!o) { console.warn("⚠ sem SHEET({...}) em", arq); problemas++; continue; }
    if (!(o.partitura || o.sheet || o.notas)) console.warn("⚠ sem partitura em", arq);
    const nome = o.nome || o.name || bonito(id);
    const artista = o.artista || o.artist || "";
    const cats = [].concat(o.categorias || o.categories || []).filter(Boolean);
    saida.push([id, nome, artista, cats]);
  }
  fs.writeFileSync(path.join(dir, "index.js"), "SHEETS_INDEX([\n" + saida.map(r => JSON.stringify(r)).join(",\n") + "\n]);\n");
  console.log("✔ " + saida.length + " músicas indexadas" + (problemas ? " (" + problemas + " com problema)" : ""));
}

// ---------- SOUNDFONTS ----------
const sdir = path.join(__dirname, "soundfonts");
if (fs.existsSync(sdir)) {
  const nomeSf = f => bonito(f.replace(/\.sf2$/i, "").replace(/^\d+[_\-\s]+/, ""));
  const lista = fs.readdirSync(sdir).filter(f => /\.sf2$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map(f => [f, nomeSf(f), fs.statSync(path.join(sdir, f)).size]);
  fs.writeFileSync(path.join(sdir, "index.js"), "SOUNDFONTS_INDEX([\n" + lista.map(r => JSON.stringify(r)).join(",\n") + "\n]);\n");
  console.log("✔ " + lista.length + " soundfonts indexados");
}
