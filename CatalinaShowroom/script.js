document.querySelectorAll('.carrusel').forEach(carrusel => {
  const productos = JSON.parse(carrusel.getAttribute('data-productos'));
  let index = 0;

  const img = carrusel.querySelector('img');
  const nombre = carrusel.querySelector('h3');
  const precio = carrusel.querySelector('p');

  function mostrarProducto(i) {
    img.src = productos[i].src;
    img.alt = productos[i].nombre;
    nombre.textContent = productos[i].nombre;
    precio.textContent = productos[i].precio;
  }

  carrusel.querySelector('.prev').addEventListener('click', () => {
    index = (index - 1 + productos.length) % productos.length;
    mostrarProducto(index);
  });

  carrusel.querySelector('.next').addEventListener('click', () => {
    index = (index + 1) % productos.length;
    mostrarProducto(index);
  });
});
const btnSubir = document.getElementById('btnSubir');

window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    btnSubir.classList.add('mostrar');
  } else {
    btnSubir.classList.remove('mostrar');
  }
});

btnSubir.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


