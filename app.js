const campo = document.querySelector('#nueva-tarea');
const botonAgregar = document.querySelector('#btn-agregar');
const lista = document.querySelector('#lista');
const mensaje = document.querySelector('#mensaje');
const contador = document.querySelector('#contador');

function agregarTarea() {
    const texto = campo.value.trim();

    if (texto === '') {
        mensaje.textContent = 'Escribe una tarea primero';
        return;
    }

    mensaje.textContent = '';
    crearTarea(texto);
    campo.value = '';
    campo.focus();
}

botonAgregar.addEventListener('click', agregarTarea);

function crearTarea(texto) {
    const item = document.createElement('li');

    const etiqueta = document.createElement('span');
    etiqueta.textContent = texto;

    etiqueta.addEventListener('click', function () {
        item.classList.toggle('hecha');
        actualizarContador();
    });

    const botonBorrar = document.createElement('button');
    botonBorrar.textContent = 'X';
    botonBorrar.className = 'borrar';

    botonBorrar.addEventListener('click', function () {
        item.remove();
        actualizarContador();
    });

    item.appendChild(etiqueta);
    item.appendChild(botonBorrar);
    lista.appendChild(item);
    actualizarContador();
}

campo.addEventListener('keydown', function (evento) {
    if (evento.key === 'Enter') {
        agregarTarea();
    }
});

function actualizarContador() {
    const total = lista.children.length;
    const hechas = lista.querySelectorAll('.hecha').length;
    const pendientes = total - hechas;

    if (pendientes === 1) {
        contador.textContent = '1 tarea pendiente';
    } else {
        contador.textContent = pendientes + ' tareas pendientes';
    }
}
