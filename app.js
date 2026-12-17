const reduzMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ponteiroFino = matchMedia('(pointer: fine)').matches;

// Filtro de projetos
const botoes = document.querySelectorAll('[data-filtro]');
const cards = document.querySelectorAll('.card[data-cat]');
botoes.forEach((btn) => {
  btn.addEventListener('click', () => {
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const f = btn.dataset.filtro;
    cards.forEach((card) => {
      card.hidden = f !== 'todos' && !card.dataset.cat.split(' ').includes(f);
    });
  });
});

// Vitrine: duplica a trilha pra rodar sem emenda (cópia fora da navegação)
const trilha = document.getElementById('vitrine-trilha');
if (trilha) {
  const originais = trilha.innerHTML;
  trilha.innerHTML += originais;
  [...trilha.children].slice(originais.split('<li>').length - 1).forEach((li) => {
    li.setAttribute('aria-hidden', 'true');
    li.querySelector('a')?.setAttribute('tabindex', '-1');
  });
}

// Pausar/retomar todo o movimento decorativo
const btnPausar = document.getElementById('btn-pausar');
btnPausar?.addEventListener('click', () => {
  const pausado = document.body.classList.toggle('pausado');
  btnPausar.setAttribute('aria-pressed', String(pausado));
  btnPausar.textContent = pausado ? 'Retomar movimento' : 'Pausar movimento';
});

// Revelação no scroll + contadores
document.querySelectorAll('.card, .servicos li, .produto, .vitrine-janela, #sobre p, #contato p')
  .forEach((el) => el.classList.add('reveal'));
const numeros = document.querySelectorAll('[data-count]');
const animarNumero = (el) => {
  const alvo = Number(el.dataset.count);
  if (reduzMovimento) { el.textContent = alvo; return; }
  const inicio = performance.now();
  const passo = (agora) => {
    const p = Math.min((agora - inicio) / 1100, 1);
    el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
};
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visivel');
    e.target.querySelectorAll('[data-count]').forEach(animarNumero);
    if (e.target.matches('[data-count]')) animarNumero(e.target);
    observador.unobserve(e.target);
  });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal, [data-count]').forEach((el) => observador.observe(el));
if (reduzMovimento) document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visivel'));

// Tilt + brilho nos cards (só mouse, só sem reduced-motion)
if (ponteiroFino && !reduzMovimento) {
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateY(${(x - .5) * 7}deg) rotateX(${(.5 - y) * 7}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // Parallax leve nos selos flutuantes do hero
  const palco = document.querySelector('.hero-palco');
  const flutuas = document.querySelectorAll('.flutua');
  palco?.addEventListener('pointermove', (e) => {
    const r = palco.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    flutuas.forEach((f) => {
      const d = Number(f.dataset.depth || 10);
      f.style.translate = `${x * d}px ${y * d}px`;
    });
  });
}

// Linha de prumo: progresso de leitura
const barra = document.getElementById('progress-bar');
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (barra) barra.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    ticking = false;
  });
}, { passive: true });

// PWA: service worker + botão instalar
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
let promptInstalar = null;
const btnInstalar = document.getElementById('btn-instalar');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  promptInstalar = e;
  if (btnInstalar) btnInstalar.hidden = false;
});
btnInstalar?.addEventListener('click', async () => {
  if (!promptInstalar) return;
  await promptInstalar.prompt();
  promptInstalar = null;
  btnInstalar.hidden = true;
});
