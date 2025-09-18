let pares = 0, impares = 0, positivos = 0, negativos = 0;
for (let i = 1; i <= 50; i++) {
  let num = parseInt(prompt("Ingrese el número " + i + ":"));
  if (num % 2 === 0) {
    pares++;
  } else {
    impares++;
  }
  if (num > 0) {
    positivos++;
  } else if (num < 0) {
    negativos++;
  }
}

document.writeln("Pares : "+ pares );
document.writeln("Impares :  "+ impares ) ;
document.writeln("Positivos :  "+ positivos );
document.writeln("Negativos :  "+ negativos );