// ============================================
// MARQUESITAS DOÑA QUETA — JS principal
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  inicializarMenuMovil();
  inicializarRevelado();
  marcarEnlaceActivo();
});

// ---- Menú hamburguesa (móvil) ----
function inicializarMenuMovil() {
  const boton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (!boton || !nav) return;

  boton.addEventListener('click', () => {
    nav.classList.toggle('abierto');
    const expandido = nav.classList.contains('abierto');
    boton.setAttribute('aria-expanded', expandido);
  });

  // Cierra el menú al elegir una opción (mejor experiencia en móvil)
  nav.querySelectorAll('a').forEach(enlace => {
    enlace.addEventListener('click', () => nav.classList.remove('abierto'));
  });
}

// ---- Animación de revelado al hacer scroll ----
function inicializarRevelado() {
  const elementos = document.querySelectorAll('.revelar');
  if (!elementos.length) return;

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach(el => observador.observe(el));
}

// ---- Resalta el enlace de navegación de la página actual ----
function marcarEnlaceActivo() {
  const rutaActual = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(enlace => {
    const href = enlace.getAttribute('href').split('/').pop();
    if (href === rutaActual) {
      enlace.classList.add('activo');
    }
  });
}
