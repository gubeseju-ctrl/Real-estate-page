  const propiedades = [
  {
    titulo: "Apartamento en El Poblado",
    ubicacion: "Medellín, Antioquia",
    precio: "$480.000.000",
    imagen: "https://source.unsplash.com/featured/?apartment"
  },
  {
    titulo: "Casa en Envigado",
    ubicacion: "Envigado, Antioquia",
    precio: "$750.000.000",
    imagen: "https://source.unsplash.com/featured/?house"
  },
  {
    titulo: "Oficina en Laureles",
    ubicacion: "Medellín, Antioquia",
    precio: "$1.200.000 mensual",
    imagen: "https://source.unsplash.com/featured/?office"
  }
];

const contenedor = document.getElementById('prop-list');
const busquedaInput = document.getElementById('busqueda');

function mostrarPropiedades(lista) {
  contenedor.innerHTML = '';
  lista.forEach(prop => {
    const card = document.createElement('div');
    card.classList.add('propiedad');
    card.innerHTML = `
      <img src="${prop.imagen}" alt="${prop.titulo}">
      <div class="info">
        <h3>${prop.titulo}</h3>
        <p>${prop.ubicacion}</p>
        <p><strong>${prop.precio}</strong></p>
      </div>
    `;
    contenedor.appendChild(card);
  });
}

mostrarPropiedades(propiedades);

busquedaInput.addEventListener('input', () => {
  const texto = busquedaInput.value.toLowerCase();
  const filtradas = propiedades.filter(p =>
    p.titulo.toLowerCase().includes(texto) ||
    p.ubicacion.toLowerCase().includes(texto)
  );
  mostrarPropiedades(filtradas);
});


const btnNosotros = document.getElementById('btn-nosotros');
const btnNoticias = document.getElementById('btn-noticias');
const btnContacto = document.getElementById('btn-contacto');
const btnavaluos = document.getElementById('btn-avaluos');
const popup = document.getElementById('popup-nosotros');
const popup1 = document.getElementById('popup-noticias');
const popup2 = document.getElementById('popup-contacto');
const popup3 = document.getElementById('popup-avaluos');
const btnCerrar = document.getElementById('cerrar-popup');
const btnCerrar1 = document.getElementById('cerrar-popup1');
const btnCerrar2 = document.getElementById('cerrar-popup2');
const btnCerrar3 = document.getElementById('cerrar-popup3');

// Mostrar popup
btnNosotros.addEventListener('click', () => {
  popup.style.display = 'block';
});
btnNoticias.addEventListener('click', () => {
  popup1.style.display = 'block';
});
btnContacto.addEventListener('click', () => {
  popup2.style.display = 'block';
});
btnavaluos.addEventListener('click', () => {
  popup3.style.display = 'block';
});


// Cerrar popup
btnCerrar.addEventListener('click', () => {
  popup.style.display = 'none';
});
btnCerrar1.addEventListener('click', () => {
  popup1.style.display = 'none';
});
btnCerrar2.addEventListener('click', () => {
  popup2.style.display = 'none';
});
btnCerrar3.addEventListener('click', () => {
  popup3.style.display = 'none';
});

// Cerrar si se hace click fuera
window.addEventListener('click', (e) => {
  if (e.target === popup) {
    popup.style.display = 'none';
  }
});
window.addEventListener('click', (e) => {
  if (e.target === popup1) {
    popup1.style.display = 'none';
  }
});
window.addEventListener('click', (e) => {
  if (e.target === popup2) {
    popup2.style.display = 'none';
  }
});
window.addEventListener('click', (e) => {
  if (e.target === popup3) {
    popup3.style.display = 'none';
  }
});

function toggleChat() {
  const chat = document.getElementById("chatBox");
  chat.style.display = (chat.style.display === "block") ? "none" : "block";
}


