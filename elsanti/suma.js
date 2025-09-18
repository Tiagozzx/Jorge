let suma = 0;

for (let i = 1; i <= 100; i++) {
  let num = parseFloat(prompt("Ingrese el número " + i + ":"));
  suma += num;
}
document.writeln(suma);
let media = suma / 100;
document.writeln("La media es: " + media);