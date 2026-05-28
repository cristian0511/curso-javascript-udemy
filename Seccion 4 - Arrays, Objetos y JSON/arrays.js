var miArray = ["Cristian" ,2026,34.9,true]  //Ejemplo 1
console.log(miArray[0])  //para mostrar el valor de la posicion 0 del array

//arreglo dentro de otro arreglo
var miArray = ["Cristian" ,2026,34.9,true,["Otro array","Array",7900]]  //Ejemplo 2 
console.log(miArray[4][1])  //para mostrar el valor de la posicion 0 del array dentro del array

//Array con funciones
var permitido = "Usuario permitido"
var miFuncion = acceso => acceso
var miArray = ["Cristian" ,2026,34.9,true,["Otro array","Array",7900],miFuncion(permitido)]  //Ejemplo 3
console.log(miArray[5])  

//arreglo con objetos
var permitido = "Usuario permitido"
var miFuncion = acceso => acceso
var persona ={
    nombre : "Cristian"
}

var miArray = ["Cristian" ,2026,34.9,true,["Otro array","Array",7900],miFuncion(permitido), persona]
console.log(miArray[6].nombre)  //para mostrar el valor de la clave "nombre" del objeto dentro del array

//dentro de los arreglos pueden haber otros objetos
var permitido = "Usuario permitido"
var miFuncion = acceso => acceso
var persona ={
    nombre : "Cristian",
    miAutomovil : [  //<--aqui tenemos un objeto y dentro de ese objeto tenemos un arreglo
        pintura={  //elemento 1 del arreglo
            marca:"Marca",
            precio: 2000,
            color:"Rojo"
        },
        vendedor={ //elemento 2 del arreglo
            nombre:"Marco",
            edad: 30,
            
        }
        
    ]
}

var miArray = ["Cristian" ,2026,34.9,true,["Otro array","Array",7900],miFuncion(permitido), persona]
console.log(miArray[6].miAutomovil[0].color)  // accedemos con el punto dentro del objeto al arreglo que nesecitemos

//ejemplo 2
var permitido = "Usuario permitido"
var miFuncion = acceso => acceso
var persona ={
    nombre : "Cristian",
    miAutomovil : [  //<--aqui tenemos un objeto y dentro de ese objeto tenemos un arreglo
        pintura={  //elemento 1 del arreglo
            marca:"Marca",
            precio: 2000,
            color:"Rojo"
        },
        vendedor={ //elemento 2 del arreglo
            nombre:"Marco",
            edad: 30,
            ayudante:{
                nombre:"Juan",
            }
        }       
    ]
}

var miArray = ["Cristian" ,2026,34.9,true,["Otro array","Array",7900],miFuncion(permitido), persona]
console.log(miArray[6].miAutomovil[1].ayudante.nombre)  // accedemos al objeto vendedor  q esta en la posiscion 1,luego ponemos punto para acceder a la clave ayudante y luego punto para acceder a la clave nombre y mostrar su valor "Juan"
