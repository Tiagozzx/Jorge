let suma = 0;

for (let i = 1; i <= 50; i++) {
  let num = parseFloat(prompt("Ingrese el número " + i + ":"));
  let porcentaje = num * 0.05;
  document.write("El 5% de " + num + " es " + porcentaje + "<br>");
  suma += num;
}

document.writeln("La suma de todos los numeros es" + suma + "<br>");
let promedio = suma / 50;
document.writeln("<br" + " Suma: " +  suma  + "<br>");
document.writeln("<br>" + "Promedio: " + promedio + "<br>" );