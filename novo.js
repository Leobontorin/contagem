// Uso: node novo.js <slug> "<Título>" <AAAA-MM-DDTHH:MM> [corHex] [mensagemFinal]
// Cria <slug>/index.html (link: https://leobontorin.github.io/contagem/<slug>/)
const fs = require('fs'), path = require('path');
const [slug, titulo, data, cor, fim] = process.argv.slice(2);
if (!slug || !titulo || !data) { console.log('uso: node novo.js slug "Título" 2027-01-11T00:00 [cor] [fim]'); process.exit(1); }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cfg = { titulo, data, inicio: new Date().toISOString() };
if (cor) cfg.cor = cor;
if (fim) cfg.fim = fim;
const dt = new Date(data + (/[zZ]|[+-]\d\d:\d\d$/.test(data) ? '' : '-03:00'));
const quando = dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'America/Sao_Paulo' });
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="Contagem regressiva até ${esc(quando)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0b0b0d">
<link rel="stylesheet" href="../app.css?v=${Date.now()}">
<script>window.CFG=${JSON.stringify(cfg)}</script>
</head><body>
<div class="glow"></div><div class="grain"></div>
<p class="kicker"><b>●</b> contagem regressiva</p>
<h1 id="t"></h1>
<div class="grid">
 <div class="u big"><div class="n" id="d">0</div><div class="l" id="ld">dias</div></div>
 <div class="u"><div class="n" id="h">00</div><div class="l">horas</div></div>
 <div class="u"><div class="n" id="m">00</div><div class="l">min</div></div>
 <div class="u"><div class="n" id="s">00</div><div class="l">seg</div></div>
</div>
<div class="msg" id="msg"></div>
<div class="bar" id="barw"><i id="bar"></i></div>
<p class="date" id="dt"></p>
<script src="../app.js?v=${Date.now()}"></script>
</body></html>`;
const dir = path.join(__dirname, slug);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('ok: ' + slug + '/index.html');
