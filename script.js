const canvas = document.getElementById('canvas-nieve');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function dibujarCopo(x, y, radio, rotacion, alfa) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotacion);
  ctx.shadowColor = `rgba(255, 244, 224, ${alfa * 0.6})`;
  ctx.shadowBlur = radio * 0.28;
  ctx.strokeStyle = `rgba(250, 243, 232, ${alfa})`;
  ctx.lineWidth = Math.max(1.1, radio * 0.068);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radio);

    ctx.moveTo(0, -radio * 0.66);
    ctx.lineTo(-radio * 0.24, -radio * 0.86);
    ctx.moveTo(0, -radio * 0.66);
    ctx.lineTo(radio * 0.24, -radio * 0.86);

    ctx.moveTo(0, -radio * 0.42);
    ctx.lineTo(-radio * 0.22, -radio * 0.62);
    ctx.moveTo(0, -radio * 0.42);
    ctx.lineTo(radio * 0.22, -radio * 0.62);

    ctx.moveTo(0, -radio * 0.2);
    ctx.lineTo(-radio * 0.14, -radio * 0.34);
    ctx.moveTo(0, -radio * 0.2);
    ctx.lineTo(radio * 0.14, -radio * 0.34);
    ctx.stroke();
  }
  ctx.restore();
}

const coposDecorativos = [
  { rx: 0.17, ry: 0.22, r: 62, rot: 0.15, a: 0.88 },
  { rx: 0.07, ry: 0.11, r: 30, rot: 0.45, a: 0.72 },
  { rx: 0.04, ry: 0.28, r: 22, rot: 0.8,  a: 0.52 },
  { rx: 0.30, ry: 0.17, r: 26, rot: 0.25, a: 0.68 },
  { rx: 0.27, ry: 0.36, r: 20, rot: 0.6,  a: 0.45 },
  { rx: 0.21, ry: 0.56, r: 32, rot: 0.35, a: 0.62 },
  { rx: 0.29, ry: 0.82, r: 42, rot: 0.55, a: 0.78 },
  { rx: 0.44, ry: 0.94, r: 22, rot: 0.1,  a: 0.42 },
  { rx: 0.71, ry: 0.20, r: 38, rot: 0.2,  a: 0.82 },
  { rx: 0.61, ry: 0.10, r: 20, rot: 0.7,  a: 0.42 },
  { rx: 0.82, ry: 0.41, r: 68, rot: 0.4,  a: 0.90 },
  { rx: 0.77, ry: 0.41, r: 22, rot: 0.1,  a: 0.45 },
  { rx: 0.79, ry: 0.76, r: 72, rot: 0.65, a: 0.90 },
  { rx: 0.70, ry: 0.80, r: 28, rot: 0.3,  a: 0.68 },
  { rx: 0.62, ry: 0.89, r: 24, rot: 0.85, a: 0.58 },
  { rx: 0.91, ry: 0.62, r: 32, rot: 0.5,  a: 0.70 },
  { rx: 0.92, ry: 0.89, r: 36, rot: 0.25, a: 0.74 },
  { rx: 0.85, ry: 0.56, r: 22, rot: 0.9,  a: 0.52 },
  { rx: 0.41, ry: 0.12, r: 16, rot: 0.3,  a: 0.32 }
];

const nieve = Array.from({ length: 85 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 2.5 + 0.8,
  velY: Math.random() * 0.85 + 0.3,
  velX: (Math.random() - 0.5) * 0.45,
  a: Math.random() * 0.65 + 0.2,
  dorado: Math.random() < 0.22
}));

let t = 0;
function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  t += 0.004;

  const escalaPantalla = Math.min(1, window.innerWidth / 1280);

  coposDecorativos.forEach((c, idx) => {
    const x = c.rx * canvas.width;
    const y = c.ry * canvas.height + Math.sin(t * 2 + idx) * 7;
    const rFinal = Math.max(14, c.r * (window.innerWidth < 600 ? 0.55 : escalaPantalla));
    dibujarCopo(x, y, rFinal, c.rot + t * (idx % 2 === 0 ? 0.3 : -0.3), c.a);
  });

  nieve.forEach(p => {
    p.y += p.velY;
    p.x += p.velX;
    if (p.y > canvas.height) {
      p.y = -5;
      p.x = Math.random() * canvas.width;
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.dorado
      ? `rgba(242, 208, 133, ${p.a})`
      : `rgba(255, 255, 255, ${p.a})`;
    ctx.fill();
  });

  requestAnimationFrame(animar);
}
animar();

// Contador: 1112 días el 24/12/2026 desde 08/12/2023 (y sigue sumando solo cada día)
const fechaInicio = new Date(2023, 11, 8);
const dias = Math.floor((new Date() - fechaInicio) / (1000 * 60 * 60 * 24));
document.getElementById('stat-dias').textContent = dias;

// Abrir / cerrar carta
const btnCarta = document.getElementById('btn-carta');
const cartaContenido = document.getElementById('carta-contenido');
btnCarta.addEventListener('click', () => {
  cartaContenido.classList.toggle('oculta');
  btnCarta.textContent = cartaContenido.classList.contains('oculta')
    ? 'Abrir carta 🎄'
    : 'Cerrar carta';
});

// Música de fondo: intento al cargar + primer gesto + sincronía con videos
const btnMusica = document.getElementById('btn-musica');
const musica = document.getElementById('musica');

let sonando = false;
let pausadaPorVideo = false;
let desbloqueadaPorUsuario = false;

function actualizarIconoMusica() {
  if (!btnMusica) return;
  btnMusica.textContent = sonando ? '🎵' : '🔇';
}

function hayVideoReproduciendose() {
  return Array.from(document.querySelectorAll('video')).some(
    v => !v.paused && !v.ended
  );
}

function reproducirMusica() {
  if (!musica) return;
  if (hayVideoReproduciendose()) return;

  musica.play().then(() => {
    sonando = true;
    pausadaPorVideo = false;
    actualizarIconoMusica();
  }).catch(() => {
    sonando = false;
    actualizarIconoMusica();
  });
}

function pausarMusica(porVideo = false) {
  if (!musica) return;
  if (!musica.paused) {
    pausadaPorVideo = porVideo;
    musica.pause();
  }
  sonando = false;
  actualizarIconoMusica();
}

if (musica) {
  musica.addEventListener('play', () => {
    sonando = true;
    actualizarIconoMusica();
  });

  musica.addEventListener('pause', () => {
    sonando = false;
    actualizarIconoMusica();
  });
}

if (btnMusica && musica) {
  btnMusica.addEventListener('click', e => {
    e.stopPropagation();
    desbloqueadaPorUsuario = true;

    if (!musica.paused) {
      pausarMusica(false);
    } else {
      document.querySelectorAll('video').forEach(v => v.pause());
      reproducirMusica();
    }
  });
}

// Intento inmediato al abrir la página
window.addEventListener('DOMContentLoaded', () => {
  reproducirMusica();
});

// Respaldo: si el navegador bloqueó el autoplay, arranca en el primer toque/clic
function intentarArranqueEnPrimerGesto() {
  if (desbloqueadaPorUsuario) return;
  desbloqueadaPorUsuario = true;

  if (!hayVideoReproduciendose() && musica && musica.paused) {
    reproducirMusica();
  }

  document.removeEventListener('pointerdown', intentarArranqueEnPrimerGesto);
  document.removeEventListener('keydown', intentarArranqueEnPrimerGesto);
}

document.addEventListener('pointerdown', intentarArranqueEnPrimerGesto, { passive: true });
document.addEventListener('keydown', intentarArranqueEnPrimerGesto);

// Lightbox con título y párrafos de cada recuerdo
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTexto = document.getElementById('lightbox-texto');
const lightboxCerrar = document.getElementById('lightbox-cerrar');

document.querySelectorAll('#galeria-fotos .polaroid').forEach(card => {
  const img = card.querySelector('img');
  const titulo = card.querySelector('h3')?.innerHTML || '';
  const parrafos = Array.from(card.querySelectorAll('p'))
    .map(p => `<p>${p.innerHTML}</p>`)
    .join('');

  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxTexto.innerHTML = `<h3>${titulo}</h3>${parrafos}`;
    lightbox.classList.remove('oculta');
  });
});

lightboxCerrar.addEventListener('click', () => lightbox.classList.add('oculta'));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.classList.add('oculta');
});

// Coordinación estricta con todos los videos
const todosLosVideos = Array.from(document.querySelectorAll('video'));
const tarjetasVideo = Array.from(document.querySelectorAll('#videos .video-card'));
const videosCarrusel = tarjetasVideo
  .map(card => card.querySelector('video'))
  .filter(Boolean);

todosLosVideos.forEach(video => {
  const alIniciarVideo = () => {
    pausarMusica(true);
    todosLosVideos.forEach(otro => {
      if (otro !== video) otro.pause();
    });
  };

  const alPausarVideo = () => {
    setTimeout(() => {
      if (!hayVideoReproduciendose() && pausadaPorVideo) {
        reproducirMusica();
      }
    }, 120);
  };

  video.addEventListener('play', alIniciarVideo);
  video.addEventListener('playing', alIniciarVideo);
  video.addEventListener('pause', alPausarVideo);
  video.addEventListener('ended', alPausarVideo);

  video.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === video) {
      pausarMusica(true);
    } else {
      alPausarVideo();
    }
  });

  video.addEventListener('webkitbeginfullscreen', () => pausarMusica(true));
  video.addEventListener('webkitendfullscreen', alPausarVideo);
});

function reproducirSoloEste(videoActivo) {
  if (!videoActivo) return;
  pausarMusica(true);
  todosLosVideos.forEach(video => {
    if (video !== videoActivo) video.pause();
  });
  videoActivo.muted = true;
  videoActivo.play().catch(() => {});
}

// En celular (y al deslizar el carrusel): reproduce el video más centrado
if (videosCarrusel.length > 0 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      let mejorVideo = null;
      let mayorRatio = 0.65;

      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= mayorRatio) {
          mayorRatio = entry.intersectionRatio;
          mejorVideo = entry.target;
        }
      });

      if (mejorVideo) {
        reproducirSoloEste(mejorVideo);
      } else {
        entries.forEach(entry => {
          if (!entry.isIntersecting) entry.target.pause();
        });
      }
    },
    {
      root: document.querySelector('#videos .carrusel'),
      threshold: [0.65, 0.85]
    }
  );

  videosCarrusel.forEach(video => observer.observe(video));
}

// En PC: al poner el cursor encima de una tarjeta, pausa las demás y reproduce esa
tarjetasVideo.forEach(card => {
  const video = card.querySelector('video');
  if (!video) return;

  card.addEventListener('mouseenter', () => {
    reproducirSoloEste(video);
  });

  card.addEventListener('mouseleave', () => {
    video.pause();
  });
});