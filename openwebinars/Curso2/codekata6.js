// Creamos una variable llamada html que contiene un texto con código HTML.
// Dentro hay una etiqueta <h1> con varias clases y el texto "Formacion tecnica".
let html = "<html><body><h1 class=\"h1 font text\">Formacion tecnica</h1></body></html>";


// Creamos una expresión regular que buscará una etiqueta h1
// y extraerá el texto que hay dentro de ella.
let expression = new RegExp(/<h1.*class=".*">(?<texto>.*)<\/h1>/);


// Utilizamos exec() para buscar una coincidencia entre la expresión regular
// y el contenido de la variable html.
// Devuelve un objeto con la coincidencia y los grupos capturados.
let result = expression.exec(html);


// Accedemos al grupo llamado "texto" y mostramos su contenido por consola.
// En este caso, mostrará: Formacion tecnica.
console.log(result.groups.texto);



/* let texto = "Hola, me llamo Juan";
let patron = /Juan/;

// Comprueba si existe Juan.
console.log(patron.test(texto));

// Busca la coincidencia.
console.log(patron.exec(texto));

// Busca coincidencias en el texto.
console.log(texto.match(patron)); */


let phone = new RegExp(/\+34\s?([0-9]{3})\s?([0-9]{3})\s?([0-9]{3})\s?/);

let isValid = phone.exec("+34 600 512 322");

console.log(isValid !== null);