fetch("https://rickandmortyapi.com/api/character")
.then(respuesta => respuesta.json())
.then(datos => {
datos.results.forEach(personaje => {
document.getElementById("personajes").innerHTML += `
<div class="col-md-3 mb-4">
<div class="card">
<img src="${personaje.image}" class="card-img-top">
<div class="card-body">
<h5 class="card-title">
${personaje.name}
</h5>
<p>
${personaje.species}
</p>
</div>
</div>
</div>

`;
});
});

// Variable global para guardar los datos que vienen de la API
let listaPersonajes = [];

// 1. Obtener los personajes al cargar la página
fetch("https://rickandmortyapi.com/api/character")
    .then(respuesta => respuesta.json())
    .then(datos => {
        listaPersonajes = datos.results; // Guardamos la lista completa
        console.log("Personajes cargados y listos");
    });

function generarpj() {
  
    // Seleccionamos uno al azar de la lista que ya descargamos
    const indiceAzar = Math.floor(Math.random() * listaPersonajes.length);
    const personaje = listaPersonajes[indiceAzar];

    // Lo dibujamos en el HTML (usando tu misma estructura de Cards)
    const contenedor = document.getElementById("personajes");
    
    // Si quieres que el botón AGREGUE personajes, usa += 
    // Si quieres que el botón REEMPLACE el anterior, usa =
    contenedor.innerHTML = `
        <div class="col-md-3 mb-4">
            <div class="card">
                <img src="${personaje.image}" class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${personaje.name}</h5>
                    <p class="card-text">${personaje.species}</p>
                </div>
            </div>
        </div>
    `;
}