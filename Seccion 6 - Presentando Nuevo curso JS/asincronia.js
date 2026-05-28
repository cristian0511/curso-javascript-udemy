//Una funcion puede recibir con un parametro otra funcion
let funcionParam=() => console.log("Hola soy una funcion que recibe otra funcion como parametro")

let funcion =(callback) => callback() //Se crea una funcion llamada funcion que recibe como parametro una funcion llamada callback, y se ejecuta la funcion callback dentro de la funcion funcion

funcion(funcionParam) //Se llama a la funcion funcion y se le pasa como parametro la funcion funcionParam, lo que hace que se ejecute la funcion funcionParam dentro de la funcion funcion, y se imprima en la consola "Hola soy una funcion que recibe otra funcion como parametro"

//ejemplo 2 para entender el asincronismo con eventos de tiempo
console.log(1)
setTimeout(() => console.log("Hola Mundo"),0)  //El primer parametro es una funcion que pasa como parametro al setTimeout, y el segundo parametro es el tiempo en milisegundos que se espera para ejecutar la funcion, en este caso se espera 0 milisegundos, lo que hace que se ejecute la funcion inmediatamente despues de que se ejecute el codigo sincrono, por lo que se imprimira primero el numero 1 y luego "Hola Mundo"
console.log(2)
console.log(3)
console.log(4)
console.log(5)
console.log(6)
console.log(7)
console.log(8)
console.log(9)

//ejemplo 3

setTimeout(() => console.log("Hola Mundo"),1000)  // <--aqui se utiliza el setTimeout para ejecutar una funcion despues de un tiempo determinado, en este caso se espera 1000 milisegundos (1 segundo) para ejecutar la funcion que imprime "Hola Mundo" en la consola, por lo que se imprimira primero el numero 1 y luego "Hola Mundo" despues de 1 segundo

for(let index=1;index < 999;index++){  //<-- aqui se utiliza un bucle for para imprimir los numeros del 1 al 998 en la consola, lo que hace que el codigo sincrono se ejecute antes que el codigo asincrono, por lo que se imprimira primero los numeros del 1 al 998 y luego "Hola Mundo" despues de 1 segundo
    console.log("Ya termino este bucle") //<-- aqui se imprime "Ya termino este bucle" en la consola por cada iteracion del bucle, lo que hace que se imprima 998 veces "Ya termino este bucle" antes de que se imprima "Hola Mundo" despues de 1 segundo
}
//entonces el orden de impresion en la consola sera: 1, "Ya termino este bucle" (998 veces), "Hola Mundo" (despues de 1 segundo)
