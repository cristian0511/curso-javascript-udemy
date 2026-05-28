//Es un formato para el intercambio de datos y un subconjunto de los objetos
var miObjeto ={
    nombre: "Cristian"
}
console.log( JSON.stringify(miObjeto)) //el JSON va a convertir el objeto a un formato de texto, es decir a un string, para que pueda ser enviado a traves de la red o almacenado en un archivo
//el JSON es importante para el intercambio de datos entre aplicaciones, especialmente en el contexto de las APIs web, donde se utiliza para enviar y recibir datos entre el cliente y el servidor.