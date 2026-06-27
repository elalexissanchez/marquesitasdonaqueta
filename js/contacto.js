// ============================================
// Acordeón de preguntas frecuentes (página contacto)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const preguntas = document.querySelectorAll('.pregunta');

  preguntas.forEach(pregunta => {
    const boton = pregunta.querySelector('button');
    boton.addEventListener('click', () => {
      const yaAbierta = pregunta.classList.contains('abierta');

      // Cierra las demás para mantener una sola respuesta visible
      preguntas.forEach(p => p.classList.remove('abierta'));

      if (!yaAbierta) {
        pregunta.classList.add('abierta');
      }
    });
  });
});
