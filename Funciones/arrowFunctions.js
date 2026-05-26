var acceso = true

/*var accesoU = function(a){
    return a
}*/
/*accesoU(acceso) == true
? console.log("Usuario permitido")
: console.log("Usuario denegado")*/

//Simplificando(FUNCION CUANDO RETORNA UN SOLO VALOR)
//var accesoU = a => a
/*accesoU(acceso) == true
? console.log("Usuario permitido")
: console.log("Usuario denegado")*/

  // no paasamos parametros a nuestra funcion y retornamos un valor
//var accesoU = () => false
/*accesoU(acceso) == true
? console.log("Usuario permitido")
: console.log("Usuario denegado")*/

//Cuando pasamos mas de un parametro (se debe utilizar en este caso los parentesis)
//var accesoU = (a,nombre) => console.log(`Usuario ${nombre} acceso ${a}`)
//accesoU(acceso,"Cristian")

//Cuando ejecutamos mas de una linea de codigo y tambien pasamos parametros
var accesoU = (a,nombre) =>{
    console.log(`Usuario ${nombre} en ejecucion`)
    return a
}

accesoU(acceso,"Cristian") == true
? console.log("Usuario permitido")
: console.log("Usuario denegado")

