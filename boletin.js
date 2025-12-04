let array = [];

function listarNotas() {
    let lista = document.getElementById("listaNotas");
    lista.innerHTML = ""; 

    for (let nota of array) {
        let li = document.createElement("li");
        li.innerText = nota;
        lista.appendChild(li);
    }
}

function agregarNota() {
    let input = document.getElementById("notaNueva");
    let nuevaNota = parseFloat(input.value);

    if (!isNaN(nuevaNota)) {
        array.push(nuevaNota);
        input.value = "";

        listarNotas();
        calcularPromedio();
        notaMasAlta();
        hayAplazo();
    }
}
function calcularPromedio() {
    let suma = 0;
    for (let nota of array) {
        suma += nota;
    }
    let promedio = suma / array.length;
    document.getElementById("promedio").innerText = promedio.toFixed(2);
}

function notaMasAlta() {
    let maxNota = Math.max(...array);
   document.getElementById("nota").innerText = maxNota;
}

function hayAplazo() {
    let aplazo = array.some(nota => nota < 7);
    document.getElementById("aplazo").innerText = aplazo ? "Sí" : "No";
}


    
