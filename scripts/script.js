// 1. Estado Inicial (Arreglo de Objetos)
// Requerimiento 6: Al menos 3 tareas iniciales
let tareas = [
    { id: 16, descripcion: "Hacer mercado", completado: true },
    { id: 60, descripcion: "Estudiar para la prueba", completado: false },
    { id: 24, descripcion: "Sacar a pasear a Tobby", completado: false }
];

// 2. Referencias al DOM
const inputTarea = document.querySelector("#nueva-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const listaTareas = document.querySelector("#lista-tareas");
const totalSpan = document.querySelector("#cuenta-total");
const realizadasSpan = document.querySelector("#cuenta-realizadas");

// 3. Función Principal: Renderizar (Pintar)
function renderizar() {
    let html = "";
    
    // Generamos el HTML para cada tarea
    for (let tarea of tareas) {
        // Determinamos si el texto debe estar tachado
        const claseCompletado = tarea.completado ? "completada" : "";
        // Icono de check (lleno o vacío según estado)
        const iconoCheck = tarea.completado ? "fa-solid fa-square-check checked" : "fa-regular fa-square icon-check";

        html += `
            <li>
                <span class="col-id">${tarea.id}</span>
                <span class="col-tarea ${claseCompletado}">${tarea.descripcion}</span>
                <span class="col-acciones">
                    <button class="btn-action" onclick="cambiarEstado(${tarea.id})">
                        <i class="${iconoCheck}"></i>
                    </button>
                    <button class="btn-action" onclick="borrarTarea(${tarea.id})">
                        <i class="fa-solid fa-xmark icon-delete"></i>
                    </button>
                </span>
            </li>
        `;
    }
    
    // Inyectamos el HTML
    listaTareas.innerHTML = html;
    
    // Actualizamos contadores (Requerimiento 3 y 5)
    actualizarResumen();
}

// 4. Función Auxiliar: Contadores
function actualizarResumen() {
    totalSpan.innerHTML = tareas.length;
    // Filtramos las completadas para contarlas
    const completadas = tareas.filter(t => t.completado === true);
    realizadasSpan.innerHTML = completadas.length;
}

// 5. Agregar Tarea (Create)
btnAgregar.addEventListener("click", () => {
    const nuevaDescripcion = inputTarea.value;
    
    if (nuevaDescripcion === "") {
        alert("Escribe una tarea");
        return;
    }

    // Creamos el nuevo objeto tarea
    const nuevaTarea = {
        id: Date.now(), // Generamos ID único basado en el tiempo
        descripcion: nuevaDescripcion,
        completado: false
    };

    // Agregamos al arreglo (push)
    tareas.push(nuevaTarea);
    
    // Limpiamos el input
    inputTarea.value = "";
    
    // Volvemos a pintar todo
    renderizar();
});

// 6. Eliminar Tarea (Delete)
// Nota: Esta función se llama desde el HTML (onclick)
window.borrarTarea = function(id) {
    // Filtramos para quedarnos con todas MENOS la que tiene ese ID
    const tareasFiltradas = tareas.filter(t => t.id !== id);
    tareas = tareasFiltradas;
    
    renderizar();
};

// 7. Cambiar Estado (Update)
// Nota: Esta función se llama desde el HTML (onclick)
window.cambiarEstado = function(id) {
    // Buscamos el índice de la tarea
    const index = tareas.findIndex(t => t.id === id);
    
    // Invertimos el valor booleano (si era true pasa a false, y viceversa)
    if (index !== -1) {
        tareas[index].completado = !tareas[index].completado;
        renderizar();
    }
};

// Carga inicial
renderizar();