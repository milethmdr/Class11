import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
//Ejercicio1

// rl.question("Ingresa un número:", (input) => {
//   const num = parseFloat(input);
//   if (isNaN(num)) {
//     console.log("Entrada inválida");
//   } else {
//     console.log(`Cuadrado: ${Math.pow(num, 2)}`);
//     console.log(`Raíz cuadrada: ${Math.sqrt(num).toFixed(2)}`);
//   }
//   rl.close();

// });

//Ejercicoo2
// const premio = Math.floor(Math.random()* 30);
// console.log(`Número ganador del sorteo: ${premio}`);

// rl.close();

//Ejercicios3
// const precios = [30, 52, 35, 1, 12, -3];
// const precioMin = Math.min(...precios);
// const precioMax = Math.max(...precios);

// console.log(`Precio más barato: ${precioMin}`);
// console.log(`Precio más caro: ${precioMax}`);

// rl.close();

//Ejer4

rl.question("Ingresa el número de habitación:", (input) =>{
  const habitacion = parseInt(input);
  if (isNaN(habitacion) || habitacion < 1) {
    console.log("Número inválido.");
  } else {
    const piso = Math.ceil(habitacion / 10);
    console.log(`La habitación ${habitacion} está en el piso: ${piso}`);
  }

  rl.close();
});