var numero = 50
var res = Number.isInteger(numero) //aqui lo usamos para determinar si el numero es es entero o no

console.log(res)  //<--por lo tanto el resultado sera "true"

//numberFuncion parseInt( convierte la variable a un numero entero)
var numeros =50.6547544
var resp = Number.parseInt(numeros)
console.log(resp)

//number toFixed()   //se usa para reducir la cantidad de decimales
var numero=50.9685
res=Number.parseFloat(numero).toFixed(2) //<--dentro del parentesis definimos cuantos decimales deseamos
console.log(res)