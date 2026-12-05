 const btncalculadora = document.getElementById('btncalculadora');
if (btncalculadora) {
    btncalculadora.addEventListener('click', function() {
        window.location.href = 'calculadora.html';
    });
}

 const btnhistorial = document.getElementById("btnhistorial");
if (btnhistorial) {
    btnhistorial.addEventListener('click', function() {
        window.location.href = 'historial.html';
    });
}

const regresarindex = document.getElementById('regresarindex');
if (regresarindex) {
    regresarindex.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

 const btnchek = document.getElementById('btnchecklist');
if (btnchek) {
    btnchek.addEventListener('click', function() {
        window.location.href = 'semaforo.html';
    });
}