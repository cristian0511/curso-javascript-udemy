var user = "Cristian"
var persona ={
    nombre : "Cristian",
    sexo : "Masculino"
}

var miObjeto ={
    //Clave y valor
    nombre: "Cristian",
    edad : 2020,
    importante : true,
    texto : `Usuario ${user}`,
    miFuncion : (a,b) => a+b,  //dentro de los objetos tambien pueden haver funciones
    otroObjeto : persona,
    fecha : new Date()
}

console.log(miObjeto.texto)  //<--definimos lo que querermos mostrar o ingresar despues del punto(.) en este caso"texto"
console.log(miObjeto.miFuncion(4,8))
console.log(miObjeto.otroObjeto.sexo) //<--aqui igual debemos definir q queremos mostrar o ingresar despues del punto, en este caso"sexo"
console.log(miObjeto.fecha.getFullYear())

//Desestructuracion de objetos
var{nombre} = miObjeto
console.log(nombre)
//Desglosamiento de Objetos (en este caso desglosamos el texto)
var otraFuncion = ({texto}) => texto
console.log(otraFuncion(miObjeto))

//Otro ejemplo de desglose
var otraFuncion = ({texto},{otroObjeto}) => {
    console.log(otroObjeto.sexo)  //<--otravex despuesdel punto ponemos a la clave que queremos acceder, este caso la palabra "sexo"
    console.log(texto)
}
console.log(miObjeto,miObjeto)