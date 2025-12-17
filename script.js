// Stampo i numeri da 1 a 100
for (let i = 1; i <= 100; i++) {
  // Se il numero è multiplo sia di 3 che di 5
  // Uso l'operatore modulo (%) per verificare se il resto è 0
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");

    // Se il numero è multiplo di 3
  } else if (i % 3 === 0) {
    console.log("Fizz");

    // Se il numero è multiplo di 5
  } else if (i % 5 === 0) {
    console.log("Buzz");

    // Altrimenti stampiamo il numero
  } else {
    console.log(i);
  }
}
