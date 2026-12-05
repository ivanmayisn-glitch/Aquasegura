const btnguardar=document.getElementById("guardar");

if (btnguardar){
    btnguardar.addEventListener("click",function (evento){
        evento.preventDefault();
        
        const inputrecipiente =document.getElementById("nombre");
        const barra=document.getElementById("barraprogreso");
        const txtresultado=document.getElementById("resultadosemaforo");

        if (inputrecipiente.value.trim()===""){
            alert("¡Ingresa el nombre del recipiente para guardar!");
            return;
        }
        if (barra.value===0){
            alert("Completa al menos una casilla para guardar");
            return;
        }

        let nuevo_registro={
            fecha: new Date().toLocaleString(),
            recipiente: inputrecipiente.value,
            progreso:barra.value,
            diagnostico:txtresultado.textContent
        };
        let historial=JSON.parse(localStorage.getItem("historialaquasegura"))||[];
        historial.push(nuevo_registro);
        localStorage.setItem("historialaquasegura",JSON.stringify (historial));
        alert("Inspeccion guardada con exito");
        inputrecipiente.value="";
    }

    );
}