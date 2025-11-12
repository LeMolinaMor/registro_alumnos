
 let alumnoSeleccionado; 
document.addEventListener("DOMContentLoaded", function() {

    alumnoSeleccionado = document.getElementById("listado-alumnos").firstElementChild;

    resaltarElemento(alumnoSeleccionado);

    document.addEventListener("keydown", function(evento) {
        if (evento.key === "ArrowDown") {
            if(alumnoSeleccionado.nextElementSibling){
                navegarElementos(1);
            }else{
                quitarResaltado(alumnoSeleccionado);
                alumnoSeleccionado = document.getElementById("listado-alumnos").firstElementChild;
                resaltarElemento(alumnoSeleccionado);
            }
            
        }
        
        if (evento.key === "ArrowUp") {
            if(alumnoSeleccionado.previousElementSibling){
                navegarElementos(-1);
            }else{
                quitarResaltado(alumnoSeleccionado);
                alumnoSeleccionado = document.getElementById("listado-alumnos").lastElementChild;
                resaltarElemento(alumnoSeleccionado);
            }
        }

    });

        document.getElementById("listado-alumnos").addEventListener("click", function(evento) {
        if (evento.target.tagName === "LI") {
            quitarResaltado(alumnoSeleccionado);
            alumnoSeleccionado = evento.target;
            resaltarElemento(alumnoSeleccionado);
        }
    });
});

function resaltarElemento(elemento){
    if (elemento){
    elemento.style.border = "3px solid red";
    elemento.style.borderRadius = "10px";
    elemento.style.padding = "5px";
    elemento.style.maxWidth = "100%";
    }
}

function quitarResaltado(elemento) {
    if (elemento) {
        elemento.style.border = "none";
        elemento.style.borderRadius = "";
        elemento.style.padding = "";
    }
}

function agregarAlumno(){
    let nombreAlumno = document.getElementById("campo-nombre").value; // obtenemos el valor de los inputs del formulario y lo asignamos a variables
    let edadAlumno = document.getElementById("campo-edad").value;
    let cursoAlumno = document.getElementById("campo-curso").value;

    if(nombreAlumno && edadAlumno && cursoAlumno){
        let contenedorAlumno = document.createElement("li"); // creamos un contenedor <li> para almacenar la informacion del alumno
        contenedorAlumno.textContent = `Nombre: ${nombreAlumno} - Edad: ${edadAlumno} - Curso ${cursoAlumno}`;
        let listadoAlumnos = document.getElementById("listado-alumnos"); // creamos una variable que acceda a la lista de alumnos
        listadoAlumnos.appendChild(contenedorAlumno); // añadimos el nuevo alumno a la lista de alumnos
        quitarResaltado(alumnoSeleccionado);
        alumnoSeleccionado = contenedorAlumno;
        resaltarElemento(alumnoSeleccionado);

document.getElementById("campo-nombre").value = ""; // modificamos los valores de los campos para que estén en blanco despues de enviar los valores del formulario
document.getElementById("campo-edad").value = "";
document.getElementById("campo-curso").value = "";

    } else {
        alert("Debes llenar todos los campos del formulario!")
    }
}

function eliminarAlumno(){
    if (alumnoSeleccionado){ // manejamos el supuesto caso en que no existan elementos en la lista para manejar posibles errores
    alumnoSeleccionado.remove(); // borra de la lista el elemento seleccionado
    alumnoSeleccionado = document.getElementById("listado-alumnos").firstElementChild;
    resaltarElemento(alumnoSeleccionado);
    }
}

function navegarElementos(direccion) {
    if (!alumnoSeleccionado) return; // manejamos el caso en que la variable global no tenga nada asignado (listado vacío)
    
    quitarResaltado(alumnoSeleccionado); // quitamos el resaltado al elemento actualmente seleccionado
    
    if (direccion === 1) { // representa un paso hacia adelante
        alumnoSeleccionado = alumnoSeleccionado.nextElementSibling || document.getElementById("listado-alumnos").firstElementChild;
    } else if (direccion === -1) {  // representa un paso hacia atras
        alumnoSeleccionado = alumnoSeleccionado.previousElementSibling || document.getElementById("listado-alumnos").lastElementChild;
    }
    
    resaltarElemento(alumnoSeleccionado); //actualizamos el resaltado del elemento seleccionado que se encuentra en la variable global
}