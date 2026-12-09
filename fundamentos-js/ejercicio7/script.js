function contarVocales(palabra) {
    const vocales = "aeiouáéíóú";
    let cuenta = 0;

    for (let i = 0; i < palabra.length; i++) {
        if (vocales.includes(palabra[i].toLowerCase())) {
            cuenta++;
        }
    }

    return cuenta;
}

console.log(contarVocales("murciélago"));
