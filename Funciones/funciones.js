//Funciones:Son un conjunto de sentencias que realizan una tarea
function saludo(){
    console.log("Hola a todos")
}

function miSuma(a,b){
    let resultado= a+b
    console.log(resultado)
}
saludo()
//miSuma(4,5)

//funcion con retorno
function miSuma(a,b){
    return a+b
}
console.log(miSuma(4,5))

//Funciones con variables
var miSuma=function(a,b,c){
    return a+b+c
}
console.log(miSuma(4,5,11))

//Las funciones tambien son reutilizables
console.log(miSuma(2,2,2))
console.log(miSuma(4,4,4))

//funcion para pasar variables
var a2= 4
var b2 =8
var c2 =9
console.log(miSuma(a2,b2,c2))
