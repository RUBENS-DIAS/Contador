let numero = 0;

function aumentar() {

    numero = numero + 1;

document.getElementById("numero").innerHTML = numero;
}

function diminuir() {
    if (numero > 0) {
        numero = numero - 1;
        document.getElementById("numero").innerHTML = numero;
    }
}
