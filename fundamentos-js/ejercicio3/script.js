// Objeto persona con todos los tipos de datos
const persona = {
    nombre: "Ana",                          // string
    edad: 25,                               // number
    altura: 1.65,                           // number decimal
    casada: false,                          // boolean
    trabajo: null,                          // null
    telefono: undefined,                    // undefined
    numeroGrande: 12345678901234567890n,    // bigint
    aficiones: ["leer", "correr", "viajar"], // array
    direccion: {                            // otro objeto
        calle: "Calle Mayor",
        numero: 10,
        ciudad: "Granada"
    }
};

console.log(persona);
console.table(persona);
