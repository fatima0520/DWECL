//Escondemos la tercera img
let hiddenImg=document.querySelector("img:nth-child(3)");
//hiddenImg.style.display="none";
let images=document.querySelectorAll("img");

images.forEach(imagen=>{
    imagen.classList.add("border");
})

/* Element->me devuelve un htmlCollection
//tengo que transformarlo en array para hacr un foreach*/
let imgA=document.getElementsByClassName("a");
console.log(imgA);
for(img of imgA){
    img.style.border="5px solid #00F"
}


// Devuelve un vector de Nodos (NO LLEVA ELEMENT)
// let imgD = document.querySelectorAll(".d");

// console.log(imgD);

// imgD.forEach( element => {
//     element.style.border = "5px solid #F00";
// });
