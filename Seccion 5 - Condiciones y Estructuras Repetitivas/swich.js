//Swich; recibe una expresion y deacuerdo a ello ejecuta un caso
var opcion = "Nuevo menu"  //Aqui se puede cambiar el valor de opcion para probar los diferentes casos del switch
switch (opcion) {
    case 1:
        console.log("Menu de usuario")
        break;
    case 2:
        console.log("Menu de administrador")
        break;
    case 3:
        console.log("Configuracion")
        break; 
    case "Nuevo menu":
        console.log(opcion)
        break;       
    default:
        break;
}

//Tambien se puede trabajar con strings en el switch
var opcion = "Nuevo menu"  //Aqui se puede cambiar el valor de opcion para probar los diferentes casos del switch
switch (opcion) {
    case 1:
        console.log("Menu de usuario")
        break;
    case 2:
        console.log("Menu de administrador")
        break;
    case 3:
        console.log("Configuracion")
        break; 
    case "Nuevo menu":
        let miNuevoMenu = "Salida"
        console.log(miNuevoMenu)
        break;       
    default:
        console.log("Opcion no valida")//En el caso de que ninguna de las opciones anteriores se cumpla, se ejecuta el bloque de codigo del default
        break;
}