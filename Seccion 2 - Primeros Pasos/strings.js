var nombre= "Cristian"
var edad=29

console.log("Mi nombre es: "+nombre + " y tengo " + edad + " años") //1 forma de imprimir
//console.log('Mi nombre es: ${nombre} y tengo ${edad} años')  ESTE METODO de imprimir NO ME FUNCIONO

console.log(nombre.toUpperCase()) //convierte todo el texto a mayusculas
console.log(nombre.toLowerCase())  //convierte todo el texto en minusculas
console.log(nombre.length)   //para saber el numero de caracteres

//Ahora asignamos estos metodos a una variable (EJEMPLO)
var nombreMayus=nombre.toUpperCase()
console.log(nombreMayus)