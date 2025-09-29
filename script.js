// ----------- MODAL LOGIC -----------
function abrirFormulario() {
  document.getElementById('modal-formulario').style.display = "block";
  document.getElementById('form-status').textContent = '';
  document.getElementById('infoForm').reset();
}
function cerrarFormulario() {
  document.getElementById('modal-formulario').style.display = "none";
}
window.onclick = function(event) {
  const modal = document.getElementById('modal-formulario');
  if (event.target === modal) cerrarFormulario();
}

// ----------- FORM SUBMIT LOGIC -----------
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('infoForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombrePersonaje').value;
    const correo = document.getElementById('correoUsuario').value;
    const mensajeUsuario = document.getElementById('mensajeUsuario').value;

    document.getElementById('form-status').textContent = "Enviando...";

    try {
      // CAMBIA ESTA URL POR LA DE TU BACKEND (la misma de tu portfolio si quieres el mismo resultado)
      const response = await fetch('https://TU_BACKEND_URL/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre_personaje: nombre,
          correo_usuario: correo,
          mensaje_usuario: mensajeUsuario
        })
      });

      if (response.ok) {
        document.getElementById('form-status').textContent = "¡Enviado correctamente! Shino recibirá tu solicitud.";
        setTimeout(cerrarFormulario, 2000);
      } else {
        document.getElementById('form-status').textContent = "Ocurrió un error, intenta de nuevo.";
      }
    } catch (err) {
      document.getElementById('form-status').textContent = "Ocurrió un error de red.";
    }
  });
});

// ----------- MENSAJE DECORATIVO DE COMPRA -----------
function comprar(producto) {
  const mensaje = document.getElementById('mensaje-compra');
  mensaje.innerHTML = `
    <span class="roleplay-msg">
      <span class="emoji">🛒✨</span>
      <strong>¡Tu solicitud ha sido registrada!</strong><br>
      Has solicitado: <em>${producto}</em>.<br>
      <span class="emoji">🤖</span> <b>Shino Asada (Sinon)</b> te contactará pronto para finalizar la compra.<br>
      <span class="emoji">🔔</span> <em>(¡Gracias por confiar en Asada Tech!)</em>
    </span>
  `;
  mensaje.classList.add('mostrar');
  setTimeout(() => {
    mensaje.classList.remove('mostrar');
    mensaje.innerHTML = "";
  }, 5000);
}