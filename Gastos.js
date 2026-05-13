let listaGastos = [];

const formGasto = document.getElementById("formGasto");
const nombreGasto = document.getElementById("nombreGasto");
const montoGasto = document.getElementById("montoGasto");
const error = document.getElementById("error");
const totalDisplay = document.getElementById("totalDisplay");

if(localStorage.getItem("gastos")){
    listaGastos = JSON.parse(localStorage.getItem("gastos"));
    mostrarTotal();
}

formGasto.addEventListener("submit", function(event){

    event.preventDefault();

    error.textContent = "";

    let nombre = nombreGasto.value;
    let monto = parseFloat(montoGasto.value);

    if(nombre.length < 3){
        error.textContent = "El nombre debe tener al menos 3 caracteres";
    }
    else if(monto <= 0 || isNaN(monto)){
        error.textContent = "El monto debe ser mayor a 0";
    }
    else{

        let gasto = {
            nombre: nombre,
            monto: monto
        };

        listaGastos.push(gasto);

        localStorage.setItem("gastos", JSON.stringify(listaGastos));

        mostrarTotal();

        nombreGasto.value = "";
        montoGasto.value = "";
    }

});

function mostrarTotal(){

    let total = 0;

    for(let i = 0; i < listaGastos.length; i++){
        total = total + listaGastos[i].monto;
    }

    totalDisplay.textContent = total;
}