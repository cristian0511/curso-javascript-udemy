// Condicionales if-else
var variable= true  //Usamos un booleano para el ejemplo, pero puede ser cualquier tipo de variable
if(variable){
    console.log("La variable es verdadera")
}else{
    console.log("La variable es falsa")
}

//ejemplo 2
var variable= 24  //Usamos un booleano para el ejemplo, pero puede ser cualquier tipo de variable
if(variable ==50){
    console.log("La variable es verdadera")
}else{ //Se ejecuta cuando la condicion del if no se cumple, es decir, cuando variable no es igual a 50
    console.log("La variable es falsa")
}

//Funcionamiento del if
var edad = 82
if(edad >=18 && edad <=30){
    console.log("Joven adulto")
}else if(edad < 18){
    console.log("Niño o adolescente")
}else if(edad > 30 && edad <=65){
    console.log("Adulto")
}else if(edad > 65){
    console.log("Adulto mayor")
}else{
    console.log("Edad no válida")
}
