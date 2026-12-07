// Creamos una función generadora llamada extractNumber.
// Recibe un parámetro llamado attemps, que indica cuántos números generará.
function* extractNumber(attemps) {

    // Creamos un bucle que se repetirá tantas veces como indique attemps.
    for (let i = 0; i < attemps; i++) {

        // Generamos un número aleatorio entre 0 y 90.
        // Math.random() genera un decimal entre 0 (incluido) y 1 (sin incluir).
        // Multiplicamos por 91 para obtener un número entre 0 y 91 (sin incluir 91).
        // Math.floor() elimina los decimales y redondea hacia abajo.
        // yield entrega el número generado y pausa la función.
        yield Math.floor(Math.random() * 91);
    }
}

// Creamos una variable para guardar la puntuación de la CPU.
// Empieza valiendo 0.
let cpu = 0;

// Creamos una variable para guardar la puntuación del jugador.
// Empieza valiendo 0.
let player = 0;


// -------------------------
// TIRADAS DE LA CPU
// -------------------------

// Creamos un generador que producirá 2 números aleatorios.
let cpuGenerator = extractNumber(2);

// Primera tirada de la CPU.
// next() avanza el generador hasta el primer yield.
// .value obtiene el número generado.
// += suma ese número a la puntuación de la CPU.
cpu += cpuGenerator.next().value;

// Segunda tirada de la CPU.
// Volvemos a llamar a next() para continuar el generador
// y obtener el segundo número aleatorio.
cpu += cpuGenerator.next().value;


// -------------------------
// TIRADAS DEL JUGADOR
// -------------------------

// Creamos otro generador que producirá 2 números aleatorios.
let playerGenerator = extractNumber(2);

// Primera tirada del jugador.
player += playerGenerator.next().value;

// Segunda tirada del jugador.
player += playerGenerator.next().value;


// -------------------------
// MOSTRAMOS LOS RESULTADOS
// -------------------------

// Mostramos por consola la puntuación total de la CPU.
console.log("CPU: " + cpu);

// Mostramos por consola la puntuación total del jugador.
console.log("PLAYER: " + player);

// Utilizamos un operador ternario para comparar las puntuaciones.
// Si cpu es mayor que player, gana la CPU.
// En caso contrario, gana el jugador.
console.log((cpu > player) ? "CPU WIN" : "PLAYER WIN");
