function mostrarMensaje(callback){
    setTimeout(()=>{
        let mensaje = {
            texto: "Este es el mensaje jeje"
        }
        callback(mensaje)
    }, 3000)
}

console.log("Antes de mostrar el mensaje");
let callback = (mensaje) => {
    console.log(mensaje.texto);
};

mostrarMensaje(callback);

