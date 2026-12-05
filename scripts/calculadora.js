

const opciones = document.getElementById("opcionesaelegir");
const custom = document.getElementById("custom");
const entradalitros = document.getElementById("entradalitros");

if (opciones && custom) {
    opciones.addEventListener("change", function() {
        if (opciones.value === "custom") {
            custom.style.display = "block";
        } else {
            custom.style.display = "none";
            entradalitros.value = ""; 
        }
    });
}





const calcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

if (calcular) {
    calcular.addEventListener("click", function(evento) {
        
        evento.preventDefault();

        let litrototal = 0;

        
        if (opciones.value === "") {
            resultado.textContent = "Por favor, seleccione una opción del menú.";
            return;
        }

        
        if (opciones.value === "custom") {
            litrototal = parseFloat(entradalitros.value);
           
            if (isNaN(litrototal) || litrototal <= 0) {
                resultado.textContent = "Por favor, ingrese un número válido de litros.";
                return;
            }
        } else {
            litrototal = parseFloat(opciones.value);
        }

        
        let mililitrosCloro = parseFloat ((litrototal*0.1).toFixed(2));  

        
        let referenciaCasera = "";

        if (mililitrosCloro < 5) {
            let gotas = Math.round(mililitrosCloro * 20);
            referenciaCasera = `(aprox. ${gotas} gotas)`;
        } else if (mililitrosCloro >= 5 && mililitrosCloro < 15) {
            let cucharaditas = (mililitrosCloro / 5).toFixed(1);
            referenciaCasera = `(equivale a ${cucharaditas} cucharaditas)`;
        } else if (mililitrosCloro >= 15 && mililitrosCloro < 250) {
            let cucharadas = (mililitrosCloro / 15).toFixed(1);
            referenciaCasera = `(equivale a ${cucharadas} cucharadas soperas)`;
        } else if (mililitrosCloro >= 250 && mililitrosCloro < 1000) {
            let tazas = (mililitrosCloro / 250).toFixed(1);
            referenciaCasera = `(equivale a ${tazas} tazas)`;
        } else {
            let litros = (mililitrosCloro / 1000).toFixed(2);
            referenciaCasera = `(equivale a ${litros} litros)`;
        }

       
        resultado.textContent = `Para ${litrototal} litros de agua, necesitas ${mililitrosCloro} ml de cloro ${referenciaCasera}.`;
        
    });
}