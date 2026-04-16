function suma(num1, num2, callback) {
  callback(num1 + num2);
}

function resta(num1, num2, callback) {
  callback(num1 - num2);
}

function multiplicacion(num1, num2, callback) {
  callback(num1 * num2);
}

function division(num1, num2, callback) {
  callback(num1 / num2);
}


suma(10, 5, (resultado) => {
  console.log(`Suma: ${resultado}`);
});

resta(10, 5, (resultado) => {
  console.log(`Resta: ${resultado}`);
});

multiplicacion(10, 5, (resultado) => {
  console.log(`Multiplicación: ${resultado}`);
});

division(10, 5, (resultado) => {
  console.log(`División: ${resultado}`);
});