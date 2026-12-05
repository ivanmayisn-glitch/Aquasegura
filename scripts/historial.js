const conthistorial = document.getElementById("contenedor_historial");
const btnborrar = document.getElementById("borrar");

function cargarhistorial() {
    let historial = JSON.parse(localStorage.getItem("historialaquasegura")) || [];
    conthistorial.innerHTML = "";

    if (historial.length === 0) {
        conthistorial.innerHTML = "<p>No hay inspecciones guardadas aún.</p>";
        return;
    }

    historial.forEach(function(registro) {
        let div = document.createElement("div");
        div.innerHTML = `
            <strong>Fecha:</strong> ${registro.fecha} <br>
            <strong>Recipiente:</strong> ${registro.recipiente} <br>
            <strong>Progreso:</strong> ${registro.progreso}% <br>
            <strong>Diagnóstico:</strong> ${registro.diagnostico}
            <hr>
        `;
        conthistorial.appendChild(div);
    });
}

cargarhistorial();

if (btnborrar) {
    btnborrar.addEventListener("click", function(evento) {
        evento.preventDefault();

        let confirmar = confirm("¿Estás seguro de que deseas borrar todo el historial?");
        if (confirmar) {
            localStorage.removeItem("historialaquasegura");
            cargarhistorial();
        }
    });
}