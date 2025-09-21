// 1. Definir los datos iniciales de los proyectos
export let proyectos = [
  {
    id: "landing-page",
    titulo: "Proyecto 1: Landing Page",
    descripcion: "Una página de aterrizaje responsive para un producto ficticio. Desarrollada con HTML5 y CSS3",
    imagen: "imagenes/Gareca.jpg",
    enlace: "#"
  },

  {
    id: "clon-blog",
    titulo: "Proyecto 2: Clon de Blog",
    descripcion: "Una página de aterrizaje responsive para un producto ficticio. Desarrollada con HTML5 y CSS3",
    imagen: "imagenes/cuevaygareca.avif",
    enlace: "#"
  },

  {
    id: "tienda-online",
    titulo: "Proyecto 3: Tienda Online",
    descripcion: "Una página de aterrizaje responsive para un producto ficticio. Desarrollada con HTML5 y CSS3",
    imagen: "https://tiendaonline.pe/wp-content/uploads/2020/08/tienda-online-en-per%C3%BA-2.jpg",
    enlace: "#"
  }

];


// Cargar proyectos desde LocalStorage si existen
if (localStorage.getItem('proyectos')) {
    proyectos = JSON.parse(localStorage.getItem('proyectos'));
}



// Función para guardar proyectos en LocalStorage
export function guardarProyectos() {
    localStorage.setItem('proyectos', JSON.stringify(proyectos));
}



// El resto del código se encarga de mostrar los detalles de un proyecto específico
document.addEventListener('DOMContentLoaded', function () {
    // Función para obtener los parámetros de la URL
    function obtenerParametroURL(nombre) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(nombre);
  }



  const proyectoId = obtenerParametroURL('id');

  if (document.getElementById('detalles-proyecto') && proyectoId) {

    const proyectoActual = proyectos.find(proyecto => proyecto.id === proyectoId);



    if (proyectoActual) {

      const projectDetalleContainer = document.getElementById('detalles-proyecto');

      document.getElementById('project-title').textContent = proyectoActual.titulo;

      projectDetalleContainer.innerHTML = `

        <div class="card shadow-sm">

          <img src="${proyectoActual.imagen}" class="card-img-top" alt="${proyectoActual.titulo}">

          <div class="card-body">

            <h2 class="card-title text-primary">${proyectoActual.titulo}</h2>

            <p class="card-text">${proyectoActual.descripcion}</p>

            <a href="${proyectoActual.enlace}" class="btn btn-primary">Ver Proyecto</a>

          </div>

        </div>

      `;

    } else {

      const projectDetalleContainer = document.getElementById('detalles-proyecto');

      projectDetalleContainer.innerHTML = `<div class="alert alert-danger" role="alert">Proyecto no encontrado.</div>`;

    }

  }

});