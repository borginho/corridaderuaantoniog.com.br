{
/* Plataforma AG Night Run: páginas por #endereço, galeria, lista de espera e contato pelo WhatsApp da organização. */
const CFG = {
  zap: '5574988520612',        /* WhatsApp da organização (veio do rascunho do site de 2025): confirmar */
  zapTxt: '(74) 98852-0612',
  dataProva: '',               /* quando sair a data, ex.: '2027-11-13T19:00:00-03:00', a contagem regressiva começa */
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Praça Presidente Kennedy, Antônio Gonçalves - BA')
};
const FOTOS = [
  {"f": "hery-09", "w": 0, "a": "Equipe da organização na tenda de retirada de kits", "c": "Hery", "e": "2026"},
  {"f": "hery-13", "w": 0, "a": "Equipe montando os kits dos corredores", "c": "Hery", "e": "2026"},
  {"f": "e26-tenda", "w": 1, "a": "Tenda de retirada de kits e mesa de premiação da 2ª edição", "c": "arquivo AG Night Run", "e": "2026"},
  {"f": "hery-04", "w": 0, "a": "Corredora mostrando o kit da AG Night Run", "c": "Hery", "e": "2026"},
  {"f": "hery-03", "w": 0, "a": "Camisa oficial e medalha de 2026", "c": "Hery", "e": "2026"},
  {"f": "hery-35", "w": 1, "a": "Praça cheia no aquecimento coletivo", "c": "Hery", "e": "2026"},
  {"f": "hery-37", "w": 0, "a": "Professor comandando o aquecimento", "c": "Hery", "e": "2026"},
  {"f": "cle-0012", "w": 0, "a": "Corredores aquecendo em frente ao palco", "c": "Esporte Click", "e": "2026"},
  {"f": "hery-33", "w": 0, "a": "Alongamento no palco antes da prova", "c": "Hery", "e": "2026"},
  {"f": "hery-43", "w": 0, "a": "Corredores concentrados no pórtico antes da largada", "c": "Hery", "e": "2026"},
  {"f": "hery-45", "w": 1, "a": "Pelotão saindo na largada", "c": "Hery", "e": "2026"},
  {"f": "cle-0003", "w": 0, "a": "Corredora com o número 126 na avenida", "c": "Esporte Click", "e": "2026"},
  {"f": "cle-0004", "w": 0, "a": "Corredores comemorando no percurso", "c": "Esporte Click", "e": "2026"},
  {"f": "cle-0005", "w": 0, "a": "Pelotão de camisa verde no percurso", "c": "Esporte Click", "e": "2026"},
  {"f": "cle-0006", "w": 0, "a": "Corredora acenando para a câmera", "c": "Esporte Click", "e": "2026"},
  {"f": "cle-0007", "w": 0, "a": "Corredores no trecho das palmeiras", "c": "Esporte Click", "e": "2026"},
  {"f": "hery-38", "w": 0, "a": "DJ animando a noite", "c": "Hery", "e": "2026"},
  {"f": "cle-0010", "w": 1, "a": "Praça Presidente Kennedy lotada em frente ao coreto", "c": "Esporte Click", "e": "2026"},
  {"f": "lua-0518", "w": 0, "a": "Palco iluminado durante a festa", "c": "Luan Gabriel", "e": "2026"},
  {"f": "cle-0001", "w": 0, "a": "Mesa de troféus e medalhas", "c": "Esporte Click", "e": "2026"},
  {"f": "hery-08", "w": 0, "a": "Pódio do 1º lugar", "c": "Hery", "e": "2026"},
  {"f": "hery-06", "w": 0, "a": "Medalha da 2ª edição sobre a camisa oficial", "c": "Hery", "e": "2026"},
  {"f": "e26-equipe", "w": 1, "a": "Equipe da 2ª AG Night Run reunida no painel da prova", "c": "arquivo AG Night Run", "e": "2026"},
  {"f": "a25-painel", "w": 1, "a": "Painel dos patrocinadores e pódio da 1ª edição, na Praça Presidente Kennedy", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-corredores", "w": 0, "a": "Corredores com a medalha da 1ª edição no painel da prova", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-medalhas", "w": 0, "a": "Medalhas da 1ª AG Night Run", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-chegada", "w": 1, "a": "Corredora com a medalha da 1ª edição ao lado da organização", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-palco", "w": 0, "a": "Organização no palco durante a premiação", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-premiacao", "w": 0, "a": "Premiação no palco da 1ª edição", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-staff", "w": 1, "a": "Equipe da organização no painel dos patrocinadores", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "a25-equipe", "w": 1, "a": "Equipe da 1ª AG Night Run reunida no painel da prova", "c": "arquivo AG Night Run", "e": "2025"},
  {"f": "t25-grupo", "w": 1, "a": "Corredores no treinão antes da prova de 2025, em frente ao coreto", "c": "arquivo AG Night Run", "e": "treinos"},
  {"f": "t25-cafe", "w": 0, "a": "Café da manhã depois do treinão de 2025", "c": "arquivo AG Night Run", "e": "treinos"},
  {"f": "t25-cafe2", "w": 0, "a": "Corredores no café do treinão de 2025", "c": "arquivo AG Night Run", "e": "treinos"},
  {"f": "t26-grupo", "w": 1, "a": "Turma do treinão de 2026 na escadaria do coreto", "c": "arquivo AG Night Run", "e": "treinos"},
  {"f": "t26-festa", "w": 0, "a": "Comemoração no fim do treinão de 2026", "c": "arquivo AG Night Run", "e": "treinos"},
  {"f": "t26-praca", "w": 0, "a": "Corredores no treinão de 2026, na Praça Presidente Kennedy", "c": "arquivo AG Night Run", "e": "treinos"}
];
const TIRA = ['cle-0003', 'hery-37', 'hery-43', 'cle-0004', 'hery-08', 'lua-0518'];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const wa = t => 'https://wa.me/' + CFG.zap + '?text=' + encodeURIComponent(t);

$$('[data-zap-txt]').forEach(el => { el.textContent = CFG.zapTxt; });
$$('.zapLink').forEach(a => { a.href = wa('Olá! Vim pelo site da AG Night Run.'); });
$('#zapDireto').href = wa('Olá! Vim pelo site da AG Night Run.');
$$('.btPatro').forEach(a => { a.href = wa('Olá! Quero conversar sobre patrocínio da 3ª AG Night Run.'); });
$('#btMapa').href = CFG.mapa;
$$('[data-n-fotos]').forEach(el => { el.textContent = FOTOS.filter(f => f.e === '2026').length; });

/* páginas: cada #endereço mostra uma vista */
const ROTAS = { 'inicio': 'inicio', 'ag-night-run-2027': 'prova', 'lista-de-espera': 'prova', 'resultados': 'resultados', 'fotos': 'fotos', 'fotos-2025': 'fotos', 'fotos-treinoes': 'fotos', 'area-do-atleta': 'area', 'contato': 'contato', 'patrocinio': 'inicio' };
const ALVO = { 'lista-de-espera': 'lista', 'patrocinio': 'patrocinio' };
const TITULO = { inicio: 'AG Night Run 2027', prova: '3ª AG Night Run', resultados: 'Resultados · AG Night Run', fotos: 'Fotos · AG Night Run', area: 'Área do Atleta · AG Night Run', contato: 'Contato · AG Night Run' };
const vistas = $$('[data-view]');
const menu = $('#menu'), menuBt = $('#menuBt');
const fechaMenu = () => { menu.classList.remove('aberto'); menuBt.setAttribute('aria-expanded', 'false'); };
const rota = () => {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === 'lista' || h === 'privacidade') return;
  const v = ROTAS[h] || 'inicio';
  vistas.forEach(s => { s.hidden = s.dataset.view !== v; });
  $$('[data-nav]').forEach(a => { if (a.dataset.nav === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = TITULO[v];
  if (v === 'fotos') { montaAlbum(ALBUM_DA_ROTA[h] || '2026'); document.title = ALBUNS[album].titulo + ' · AG Night Run'; }
  fechaMenu();
  const alvo = ALVO[h] && document.getElementById(ALVO[h]);
  if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({ block: 'start' }));
  else window.scrollTo(0, 0);
};
addEventListener('hashchange', rota);
menuBt.addEventListener('click', () => { const ab = menu.classList.toggle('aberto'); menuBt.setAttribute('aria-expanded', String(ab)); });
/* o link "Entrar na lista" dentro da própria página da prova só rola até o formulário */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href="#lista"]');
  if (a) { e.preventDefault(); $('#lista').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});

/* galeria por álbum (2026, 2025, treinões), tira de fotos do início e fotos ampliadas */
const ALBUNS = {
  '2026': { titulo: 'Fotos da 2ª AG Night Run', info: n => `${n} fotos de Hery, Esporte Click, Luan Gabriel e do arquivo da organização. Toque numa foto para ampliar.` },
  '2025': { titulo: 'Fotos da 1ª AG Night Run', info: n => `${n} fotos do arquivo da organização. Toque numa foto para ampliar.` },
  'treinos': { titulo: 'Treinões da AG Night Run', info: n => `${n} fotos dos treinões abertos antes da prova. Toque numa foto para ampliar.` }
};
const ALBUM_DA_ROTA = { 'fotos': '2026', 'fotos-2025': '2025', 'fotos-treinoes': 'treinos' };
const gal = $('#galeria');
const lb = $('#lb'), trilho = $('#lbTrilho'), legenda = $('#lbLegenda');
let album = '', lista = [], slides = [], atual = 0, tRol = 0;
const item = (f, i, alb, largo) => `<button class="g-item${largo ? ' largo' : ''}" type="button" data-i="${i}" data-alb="${alb}" aria-label="Ampliar: ${esc(f.a)}"><img src="assets/img/fotos/${esc(f.f)}-p.jpg" alt="${esc(f.a)}" loading="lazy" width="${largo ? 1280 : 640}" height="800"></button>`;
const montaAlbum = alb => {
  if (alb === album) return;
  album = ALBUNS[alb] ? alb : '2026';
  lista = FOTOS.filter(f => f.e === album);
  $('#fotosTitulo').textContent = ALBUNS[album].titulo;
  $('#fotosInfo').textContent = ALBUNS[album].info(lista.length);
  $$('[data-album]').forEach(a => { if (a.dataset.album === album) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  gal.innerHTML = lista.map((f, i) => item(f, i, album, f.w)).join('');
  trilho.innerHTML = lista.map((f, i) => `<figure class="lb-slide" data-i="${i}"><img data-src="assets/img/fotos/${esc(f.f)}-g.jpg" alt="${esc(f.a)}"></figure>`).join('');
  slides = [...trilho.children];
};
const fotos26 = FOTOS.filter(f => f.e === '2026');
$('#tiraFotos').innerHTML = TIRA.map(id => { const i = fotos26.findIndex(f => f.f === id); return item(fotos26[i], i, '2026', 0); }).join('');

const carrega = i => { const im = slides[i] && slides[i].querySelector('img'); if (im && !im.getAttribute('src')) im.src = im.dataset.src; };
const mostra = i => {
  atual = Math.max(0, Math.min(lista.length - 1, i));
  [atual - 1, atual, atual + 1].forEach(carrega);
  legenda.textContent = `${lista[atual].a}. Foto: ${lista[atual].c} (${atual + 1} de ${lista.length})`;
};
const vai = (i, suave) => { mostra(i); slides[atual].scrollIntoView({ behavior: suave ? 'smooth' : 'auto', inline: 'center', block: 'nearest' }); };
document.addEventListener('click', e => { const b = e.target.closest('.g-item'); if (!b) return; montaAlbum(b.dataset.alb); lb.showModal(); vai(Number(b.dataset.i), false); trilho.focus(); });
$('#lbAnt').addEventListener('click', () => vai(atual - 1, true));
$('#lbProx').addEventListener('click', () => vai(atual + 1, true));
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); vai(atual - 1, true); }
  if (e.key === 'ArrowRight') { e.preventDefault(); vai(atual + 1, true); }
});
trilho.addEventListener('scroll', () => { clearTimeout(tRol); tRol = setTimeout(() => mostra(Math.round(trilho.scrollLeft / trilho.clientWidth)), 90); });

/* janelas */
document.addEventListener('click', e => {
  const ab = e.target.closest('[data-abre]');
  if (ab) { e.preventDefault(); document.getElementById(ab.dataset.abre).showModal(); }
  const fe = e.target.closest('[data-fecha]');
  if (fe) fe.closest('dialog').close();
});
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* contagem regressiva */
const cx = { d: $('#cDias'), h: $('#cHoras'), m: $('#cMin'), s: $('#cSeg') };
const alvoData = CFG.dataProva ? Date.parse(CFG.dataProva) : NaN;
const conta = () => {
  const r = alvoData - Date.now();
  if (!(r > 0)) return;
  const t = Math.floor(r / 1000);
  cx.d.textContent = Math.floor(t / 86400); cx.h.textContent = Math.floor(t % 86400 / 3600);
  cx.m.textContent = Math.floor(t % 3600 / 60); cx.s.textContent = t % 60;
};
if (alvoData > Date.now()) {
  $('#cNota').textContent = 'Largada: ' + new Date(alvoData).toLocaleString('pt-BR', { dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Bahia' }) + '.';
  conta(); setInterval(conta, 1000);
}

/* compartilhar */
const urlProva = location.href.split('#')[0] + '#ag-night-run-2027';
const txtProva = '3ª AG Night Run, corrida de rua noturna em Antônio Gonçalves-BA. Lista de espera aberta: ' + urlProva;
$('#shZap').href = 'https://wa.me/?text=' + encodeURIComponent(txtProva);
$('#shFace').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(urlProva);
$('#shCopiar').addEventListener('click', () => {
  const aviso = $('#shAviso');
  try {
    navigator.clipboard.writeText(urlProva).then(() => { aviso.textContent = 'Link copiado.'; }, () => { aviso.textContent = 'Não deu para copiar aqui. Use o botão do WhatsApp.'; });
  } catch (err) { aviso.textContent = 'Não deu para copiar aqui. Use o botão do WhatsApp.'; }
});

/* WhatsApp com máscara */
const zap = $('#lZap');
zap.addEventListener('input', () => {
  const d = zap.value.replace(/\D/g, '').slice(0, 11);
  zap.value = d.length > 2 ? `(${d.slice(0, 2)}) ` + (d.length > 6 ? `${d.slice(2, d.length - 4)}-${d.slice(-4)}` : d.slice(2)) : d;
});

/* lista de espera: valida e prepara a mensagem; o envio é um toque no link do WhatsApp */
const fl = $('#formLista'), lErro = $('#lErro'), lOk = $('#listaOk'), lZapBt = $('#listaZap');
fl.addEventListener('submit', e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(fl));
  const dig = (v.zap || '').replace(/\D/g, '');
  const msg = !(v.nome || '').trim() ? 'Escreva seu nome completo.'
    : dig.length < 10 ? 'Confira o WhatsApp com DDD.'
    : !(v.cidade || '').trim() ? 'Escreva sua cidade.'
    : !v.dist ? 'Escolha se quer correr ou caminhar.'
    : !fl.elements.ok.checked ? 'Marque a autorização para receber os avisos.' : '';
  lErro.textContent = msg;
  if (msg) return;
  lZapBt.href = wa(['Olá! Quero entrar na lista de espera da 3ª AG Night Run.', `Nome: ${v.nome.trim()}`, `WhatsApp: ${v.zap}`, `Cidade: ${v.cidade.trim()}`, `Quero fazer: ${v.dist}`, `Já participei: ${v.ja}`].join('\n'));
  fl.hidden = true; lOk.hidden = false; lZapBt.focus();
});
$('#listaVolta').addEventListener('click', () => { lOk.hidden = true; fl.hidden = false; fl.elements.nome.focus(); });

/* contato */
const fc = $('#formContato');
fc.addEventListener('submit', e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(fc));
  const msg = !(v.nome || '').trim() ? 'Escreva seu nome.' : !(v.msg || '').trim() ? 'Escreva sua mensagem.' : '';
  $('#cErro').textContent = msg;
  if (msg) return;
  $('#contatoZap').href = wa(`Olá! Sou ${v.nome.trim()}. Assunto: ${v.assunto}.\n${v.msg.trim()}`);
  $('#contatoOk').hidden = false; $('#contatoZap').focus();
});

rota();
}
