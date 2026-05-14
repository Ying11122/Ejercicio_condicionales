// 1- ENTRADA DISCOTECA
// A la entrada a una discoteca, se pregunta al cliente qué edad tiene. Darle una respuesta diferente si la edad es mayor, menor o igual a 18 años.
// 2 - CINCO COLORES
// Se le pide al usuario que escoja un color (azul, verde, rojo, amarillo y violeta) y darle una respuesta en relación al color elegido. Ejemplo: "el azul es como el mar, siempre que el cielo sea azul (y sea de día)". Dar otra respuesta en el caso que NO elija ninguno de los colores anteriores.
// 3- LAMPARA NO ENCIENDE
// Hacer 2 preguntas prompt (si/no). Se puede anidar dos condicionales (uno dentro de otro). Crear el código con condicionales para el algoritmo representado por el siguiente diagrama de flujo:

// document.getElementById("miTexto1").innerHTML = "Resultados de mis ejercicios";


// 1- ENTRADA DISCOTECA
let edad = prompt("¿Cuántos años tienes?");
let mensaje1 = "";

if (edad<18){
    mensaje1 = "No puedes entrar";
} else if (edad==18) {
    mensaje1 = "Justito...";
} else {
    mensaje1 = "Entra, eres mayor de edad";
}

document.getElementById("miTexto1").innerHTML = mensaje1;

// 2 - CINCO COLORES
let color = prompt("Elige un color entre azul, verde, rojo, amarillo y violeta")
let mensaje2= "";

if (color=="azul") {
    mensaje2 = "Azul como el mar azul";
} else if (color=="verde") {
    mensaje2 = "Verde es el color de la naturaleza";
} else if (color == "rojo") {
    mensaje2 = "Rojo es el color de la pasión";
} else if (color == "anarillo") {
    mensaje2 = "Amarillo pollo es la nueva moda";
} else if (color == "violeta") {
    mensaje2 = "Violeta, ya no se me ocurre nada";
} else {
    mensaje2 = "No te he dado esa opción..."
}

document.getElementById ("miTexto2").innerHTML = mensaje2;


// 3- LAMPARA NO ENCIENDE
// Hacer 2 preguntas prompt (si/no). Se puede anidar dos condicionales (uno dentro de otro). Crear el código con condicionales para el algoritmo representado por el siguiente diagrama de flujo:

let enchufada = prompt ("¿Está enchufada? (si/no)")
let mensaje3 = "";

if (enchufada == "no") {
    mensaje3 = "Enchúfala";

} else {
    let focoQuemado = prompt ("¿Está el foco quemado? (si/no)")
    if (focoQuemado == "si") {
    mensaje3 = "Reemplazar el foco";  

} else {
    mensaje3 = "Comprar nueva lámpara";
} 
} 

document.getElementById ("miTexto3").innerHTML = mensaje3;