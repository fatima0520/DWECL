// Bucles
// for 
let enumeration = [];
for (let i = 0; i < 10; i++) {
    enumeration[i] = i + 1;
}
console.log(enumeration);
// do wile 
let limit = 3;
do {
    limit--;

} while (limit > 0)
    console.log("he acabado el bucle ");

// bucle for in 
// la variable es el objeto que se va a recorrer
let fruit={a:"orange",b:"banana",c:"kiwi"};

for (let elem in fruit) {
    // se recorren las claves del objeto
    console.log(elem);
    // se recorren los valores del objeto y las claves 
    console.log(fruit[elem]);
}
fruit=["orange","banana","kiwi"];

for(let i=0;i<fruit.length;i++){
    if (fruit[i]=="banana"){
        console.log(fruit[i]);
        break;
    }
    console.log(fruit[i]);
}
console.log("---------------------------------------------------")
let myOption=new Set(["orange","banana","kiwi"]);
for(let elem of fruit){
    if (myOption.has(elem)){
        console.log(elem)
        break;
    }else{
        continue;
    }
}