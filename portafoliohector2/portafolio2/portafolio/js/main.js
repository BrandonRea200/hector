const CORREO = 'leonardoeugeniolopezsalgado@gmail.com';

const modal = document.getElementById('modal');
document.getElementById('abrir').addEventListener('click', () => modal.showModal());

const form = document.getElementById('form');
const aviso = document.getElementById('aviso');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { nombre, correo, mensaje } = form.elements;
  const reglas = [
    [nombre, nombre.value.trim().length >= 2, 'Escribe tu nombre.'],
    [correo, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim()), 'Escribe un correo válido.'],
    [mensaje, mensaje.value.trim().length >= 10, 'El mensaje debe tener al menos 10 caracteres.'],
  ];
  reglas.forEach(([campo, ok]) => campo.setAttribute('aria-invalid', String(!ok)));
  const error = reglas.find(([, ok]) => !ok);
  if (error) {
    aviso.textContent = error[2];
    error[0].focus();
    return;
  }
  const asunto = encodeURIComponent(`Contacto de ${nombre.value.trim()}`);
  const cuerpo = encodeURIComponent(`${mensaje.value.trim()}\n\nResponder a: ${correo.value.trim()}`);
  aviso.textContent = 'Se abrirá tu aplicación de correo para enviar el mensaje.';
  window.location.href = `mailto:${CORREO}?subject=${asunto}&body=${cuerpo}`;
});
