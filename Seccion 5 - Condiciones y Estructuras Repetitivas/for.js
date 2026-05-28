//for ; se utiliza para repetir un bloque de codigo un numero determinado de veces, se compone de tres partes: la inicializacion, la condicion y la actualizacion
for (var i = 0; i < 10 ; i++) { //En este ejemplo, la variable i se inicializa en 0, la condicion es que i sea menor que 10, y la actualizacion es que i se incremente en 1 en cada iteracion
    console.log("Hola " + i + " veces") //En cada iteracion, se imprime el valor de i en la consola
}

//ejemplo 2
for (var i = 1; i <= 10 ; i++) { //En este ejemplo, la variable i se inicializa en 1, la condicion es que i sea menor o igual a 10, y la actualizacion es que i se incremente en 1 en cada iteracion
    console.log("Hola " + i + " veces") //
}

//ejemplo 3 con condicionales
for (var i = 1; i <= 10 ; i++) { 
    if(i==1){
        console.log("Hola " + i + " vez") //En este caso, se imprime "vez" en singular cuando i es igual a 1
    }else{
        console.log("Hola " + i + " veces") //En este caso, se imprime "veces" en plural cuando i es mayor que 1
    }
}

//ejemplo 4 con Arrays
var miArray=["hola",2026,"Adios"]
for (let index = 0; index < miArray.length; index++) { //En este ejemplo, se recorre el array miArray utilizando un for, la variable i se inicializa en 0, la condicion es que i sea menor que la longitud del array, y la actualizacion es que i se incremente en 1 en cada iteracion
    const element = miArray[index]; //En cada iteracion, se obtiene el elemento del array en la posicion i y se almacena en la variable element
    console.log(element) //Se imprime el valor de element en la consola
}

//ejemplo 5 ; For con objetos, usamos break para salir del ciclo cuando se cumple una condicion
var miArray=["hola",2026,"Adios"]
var  persona1 = {
    nombre: "Cristian",
    edad: 3,
    ciudad: "Ciudad"
}
var persona2 = {
    nombre: "Marco",
    edad: 30,
    ciudad: "Ciudad"
}
var persona3 = {
    nombre: "Maria",
    edad: 27,
    ciudad: "Ciudad"
}
var personas = [persona1,persona2,persona3] //Se crea un array de objetos llamado personas que contiene los objetos persona1, persona2 y persona3

for(let index = 0; index < miArray.length; index++){ 
    if(personas[index].edad >= 20){
        break; //Si la edad de la persona en la posicion i es mayor o igual a 20, se sale del ciclo utilizando break
    }
    const element = personas[index].nombre;
    console.log(element) //Se imprime el nombre de la persona en la consola, pero solo se imprimira el nombre de las personas que tengan una edad menor a 20, en este caso solo se imprimira el nombre de Cristian
}

//ejemplo 6; for con foreach, se utiliza para recorrer un array de manera mas sencilla, se compone de una funcion que se ejecuta por cada elemento del array
var miArray=["hola",2026,"Adios"]
var  persona1 = {
    nombre: "Cristian",
    edad: 3,
    ciudad: "Ciudad"
}
var persona2 = {
    nombre: "Marco",
    edad: 30,
    ciudad: "Ciudad"
}
var persona3 = {
    nombre: "Maria",
    edad: 27,
    ciudad: "Ciudad"
}
var personas = [persona1,persona2,persona3] //Se crea un array de objetos llamado personas que contiene los objetos persona1, persona2 y persona3

for(let index = 0; index < miArray.length; index++){ 
    if(personas[index].edad >= 20){
        break; //Si la edad de la persona en la posicion i es mayor o igual a 20, se sale del ciclo utilizando break
    }
    const element = personas[index].nombre;
    console.log(element) //Se imprime el nombre de la persona en la consola, pero solo se imprimira el nombre de las personas que tengan una edad menor a 20, en este caso solo se imprimira el nombre de Cristian
}

personas.forEach(element => console.log(element.edad)) //Se utiliza el metodo forEach para recorrer el array personas, y se imprime la edad de cada persona en la consola, en este caso se imprimira la edad de Cristian, Marco y Maria

//ejemplo 7; for con foreach que recibe varios parametros
var miArray=["hola",2026,"Adios"]
var  persona1 = {
    nombre: "Cristian",
    edad: 3,
    ciudad: "Ciudad"
}
var persona2 = {
    nombre: "Marco",
    edad: 30,
    ciudad: "Ciudad"
}
var persona3 = {
    nombre: "Maria",
    edad: 27,
    ciudad: "Ciudad"
}
var personas = [persona1,persona2,persona3] //Se crea un array de objetos llamado personas que contiene los objetos persona1, persona2 y persona3

for(let index = 0; index < miArray.length; index++){ 
    if(personas[index].edad >= 20){
        break; //Si la edad de la persona en la posicion i es mayor o igual a 20, se sale del ciclo utilizando break
    }
    const element = personas[index].nombre;
    console.log(element) //Se imprime el nombre de la persona en la consola, pero solo se imprimira el nombre de las personas que tengan una edad menor a 20, en este caso solo se imprimira el nombre de Cristian
}

miArray.forEach((element,i) => { //aqui se utiliza el metodo forEach para recorrer el array miArray, y se recibe como parametros el elemento del array y su indice, en este caso se imprimira el indice y el elemento de cada posicion del array
    console.log(i)  //<-- aqui se imprime el indice de cada elemento del array, en este caso se imprimira 0, 1 y 2
    console.log(element)  //<-- aqui se imprime el elemento de cada posicion del array, en este caso se imprimira "hola", 2026 y "Adios"
})