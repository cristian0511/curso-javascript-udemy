var a =2
//+,-,*,/,**.%  (operadores Aritmeticos)
a += 3 // =, +=, -=, *=, /=, %=, **=.  Operadores de Asignacion 
console.log(a)

//operacion igualdad ==(ejemplo)
var a =3  //variable tipo number
var a3="3"  //variable string--puede ser solo el numero sin las "" mientras sea 
//la misma variable dara de resultado(True)
console.log(a == a3)

//operacion ESTRICTAMENTE igualdad ===(ejemplo)
var a =3  //variable tipo number
var a3="3" //tiene que ser la misma variable estrictamente!
//por lo tanto el valor o resultado sera "false"
console.log(a === a3)
//Operacion de diferencias o contrario (==; !=   , ===;!==)
console.log(a != a3)   //Para comparar si las variables son distintas en este
//caso como es 3 dara comko resultado (False)

//Operadores de Comparacion - Mayor o igual que.. y Menor o igual que (<, >, <=, >=)
var a = 2
var a2= 3
console.log(a > a2)

//Operadores de Incremento(++) y Decremento (--)
var a=2
a++
console.log(a)

//Operadores LOGICOs (AND;&&,  OR;||, !)
var verdadero=true
var falso=false
console.log(verdadero && falso) //el resultado AND depende si el resultado 
//se esta cumpliendo, sino dara de resultado(False)

//Operador OR ||   Aplica si se cumple una o se cumple en la otra,y el resulado sera( True)
var verdadero=true
var falso=false
console.log(verdadero || falso)

//Operador Distinto ! (Devuelve false si su operando puede ser convertido a "true",sino devolvera "false")
var v=true //<==operando (v)
var f=false
console.log(!v) //en este caso el operando no es distinto por lo que saldra (false)

//Operadores Condicionales(terniario): condicion ? true : false
var edad = 19  //<--EJEMPLO
var res= edad >=18 ? console.log("Es mayor de edad") : console.log("Es menor de edad")
console.log(resp)