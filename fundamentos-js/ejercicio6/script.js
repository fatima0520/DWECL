const boton = document.getElementById("comprobar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", function () {
    const numero = Number(document.getElementById("numero").value);
    let mensaje;

    if (numero % 2 === 0) {
        mensaje = numero + " es par";
    } else {
        mensaje = numero + " es impar";
    }

    console.log(mensaje);
    resultado.textContent = mensaje;
});
