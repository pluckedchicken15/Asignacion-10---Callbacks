function cortarIngredientes(ingredientes, callback){
    setTimeout(()=>{
        console.log(`Cortando: ${ingredientes}`);
        callback();
    }, 3000)
}

function cocinar(accion, callback) {
  setTimeout(() => {
    console.log(`Cocinando: ${accion}`);
    callback();
  }, 3000);
}

function servirPlato(plato) {
  setTimeout(() => {
    console.log(`Plato servido: ${plato}`);
  }, 3000);
}

function prepararReceta(plato, callback) {
  console.log(`Comenzando a preparar ${plato}`);
  cortarIngredientes("Vegetales", () => {
    cocinar("saltear", () => {
      cortarIngredientes("Pollo", () => {
        cocinar("freir", () => {
          cocinar("mezclar todo", () => {
            servirPlato(plato);
            callback();
          });
        });
      });
    });
  });
}

prepararReceta("Pollo a la wok", () => {
  console.log("Receta completa");
})