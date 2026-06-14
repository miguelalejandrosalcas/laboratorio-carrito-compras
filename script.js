// let botones = document.querySelectorAll('.btn-agregar');
// let contadorSpan = document.getElementById('badge');
// let contador = 0;

// botones.forEach(boton => {

//     boton.addEventListener('click', () => {

//         let nombre = boton.dataset.nombre;
//         let precio = boton.dataset.precio;

//         agregarAlCarrito(nombre, precio);

//         contador++;
//         contadorSpan.textContent = contador;
//     });

// });

// function agregarAlCarrito(nombre, precio) {

//     const listaCarrito = document.getElementById('lista-carrito');

//     let li = document.createElement('li');

//     li.innerHTML = `
//         Nombre artículo: ${nombre}
//         - Precio: $${precio}
//     `;

//     listaCarrito.appendChild(li);
// }

const btnAgregar = document.querySelectorAll('.btn-agregar');
const listaCarrito = document.querySelector('#lista-carrito');
const badge = document.querySelector('#badge');
const total = document.querySelector('#total');
const btnVaciar = document.querySelector('#btn-vaciar');
const mensajeVacio = document.querySelector('#msg-vacio');

let cantidadItems = 0;
let totalAcumulado = 0;

btnAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        agregarAlCarrito(nombre, precio);
    });
});

function agregarAlCarrito(nombre, precio) {
    mensajeVacio.style.display = 'none';

    const li = document.createElement('li');

    li.classList.add(
        'articulo-grupo-lista',
        'd-flex',
        'justify-content-between',
        'align-items-center'
    );

    li.innerHTML = `
        ${nombre} - $${precio.toLocaleString()}
        <button class="btn-eliminar">
            ✕
        </button>
    `;

    listaCarrito.appendChild(li);

    cantidadItems++;
    totalAcumulado += precio;

    actualizarBadge();
    actualizarTotal();

    const btnEliminar = li.querySelector('.btn-eliminar');

    btnEliminar.addEventListener('click', () => {
        eliminarItem(li, precio);
    });
}

function eliminarItem(li, precio){

    li.remove();

    cantidadItems--;
    totalAcumulado -= precio;

    actualizarBadge();
    actualizarTotal();

    verificarCarritoVacio();
}

function actualizarBadge(){

    badge.textContent = cantidadItems;

}

function actualizarTotal(){

    total.textContent =
        '$' +
        totalAcumulado.toLocaleString(
            'es-CO'
        );

}

function verificarCarritoVacio(){

    const items = listaCarrito.querySelectorAll(
        'li:not(#msg-vacio)'
    );

    if(items.length === 0){
        mensajeVacio.style.display = 'block';
    }

}

// VACIAR CARRITO

btnVaciar.addEventListener('click', () => {

    listaCarrito
        .querySelectorAll('li:not(#msg-vacio)')
        .forEach(li => li.remove());

    cantidadItems = 0;
    totalAcumulado = 0;

    actualizarBadge();
    actualizarTotal();

    mensajeVacio.style.display = 'block';

});