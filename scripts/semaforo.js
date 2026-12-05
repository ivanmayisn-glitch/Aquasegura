const checkboxes = document.querySelectorAll(".tareacheck");
const barraprogreso = document.getElementById("barraprogreso");
const porcentajeprogreso = document.getElementById("porcentaje_progreso");
const resultado = document.getElementById("resultadosemaforo");
const obligatorio = document.getElementById("tarea2");

// luces del semaforo
const luzRoja = document.getElementById("luz-roja");
const luzAmarilla = document.getElementById("luz-amarilla");
const luzVerde = document.getElementById("luz-verde");

// funcion para apagar todas las luces antes de encender la que toca
function reiniciarSemaforo() {
    luzRoja.classList.remove("activa");
    luzAmarilla.classList.remove("activa");
    luzVerde.classList.remove("activa");
    resultado.classList.remove("alerta-roja", "alerta-amarilla", "alerta-verde");
}

if (checkboxes.length > 0) {
    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", function() {
            
            let tareaslistas = 0;
            let totaltareas = checkboxes.length;

            checkboxes.forEach(function(box) {
                if (box.checked) {
                    tareaslistas++;
                }
            });

            let porcentaje = (tareaslistas / totaltareas) * 100;
            
            barraprogreso.value = porcentaje;
            porcentajeprogreso.textContent = `${porcentaje}%`;

            // apagamos las luces anteriores
            reiniciarSemaforo();

            if (porcentaje === 100) {
                luzVerde.classList.add("activa");
                resultado.classList.add("alerta-verde");
                resultado.textContent = "Nivel de riesgo: VERDE (Seguro - Recipiente en óptimas condiciones y tapado)";
            } else if (porcentaje >= 50) {
                if (obligatorio.checked === false) {
                    luzRoja.classList.add("activa");
                    resultado.classList.add("alerta-roja");
                    resultado.textContent = "Nivel de riesgo: ROJO (¡Atención! Es obligatorio tapar el recipiente para evitar mosquitos y que el cloro no se evapore)";
                } else {
                    luzAmarilla.classList.add("activa");
                    resultado.classList.add("alerta-amarilla");
                    resultado.textContent = "Nivel de riesgo: AMARILLO (Atención - Faltan medidas por cumplir)";
                }
            } else if (porcentaje > 0) {
                luzRoja.classList.add("activa");
                resultado.classList.add("alerta-roja");
                resultado.textContent = "Nivel de riesgo: ROJO (Riesgo Elevado - Depósito desprotegido)";
            } else {
                resultado.textContent = "Esperando evaluación...";
            }
        });
    });
}