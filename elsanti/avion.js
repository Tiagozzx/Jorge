function interpretarRadar() {
  const input = prompt("Ingresa un número de 4 dígitos para el radar:");
  const numero = parseInt(input);

  // Validar que sea un número entero de 4 dígitos
  if (isNaN(numero) || numero < 1000 || numero > 9999) {
    alert("Error: El número debe se de exactamente 4 dígitos.");
    return;
  }

  // Separar dígitos
  const mil = Math.trunc(numero / 1000);          // primer dígito
  const cen = Math.trunc((numero % 1000) / 100);  // segundo dígito
  const dec = Math.trunc((numero % 100) / 10);    // tercer dígito
  const uni = numero % 10;                         // cuarto dígito

  // Interpretar primer dígito
  let primerDigito;
  if (mil % 2 === 0) {
    primerDigito = "Hay un avión en el área";
  } else if (mil % 2 === 1) {
    alert("OVNI DETECTADO - ¡ALERTA!");
    return; 
  }  


  // Interpretar segundo dígito
  let tipoAvion;
  switch (cen) {
    case 1: tipoAvion = "Avión militar"; break;
    case 2: tipoAvion = "Avión civil de carga"; break;
    case 3: tipoAvion = "Avión civil de pasajeros"; break;
    case 4: tipoAvion = "Aeronave enemiga"; break;
    case 5: tipoAvion = "Aeronave sin permiso"; break;
    default:
      alert("Error: Segundo dígito inválido para tipo de avión.");
      return;
  }

  // Interpretar tercer dígito (distancia en km)
  const distancia = dec;

  // Interpretar cuarto dígito (dirección)
  let direccion;
  if (uni === 0 || uni === 1) direccion = "Norte";
  else if (uni === 2 || uni === 3) direccion = "Sur";
  else if (uni === 4 || uni === 5) direccion = "Oriente";
  else if (uni === 6 || uni === 7) direccion = "Occidente";
  else if (uni === 8 || uni === 9) direccion = "Desconocido";
  
  else {
    alert("Error: Cuarto dígito inválido para dirección.");
    return;
  }

  // Mostrar resultados
  alert(
    `Interpretación del radar:\n` +
    `Primer dígito: ${primerDigito}\n` +
    `Segundo dígito: ${tipoAvion}\n` +
    `Tercer dígito (distancia): ${distancia} km\n` +
    `Cuarto dígito (dirección): ${direccion}`
// (Removed invalid else block)
  );
}
// Llamar a la función
interpretarRadar();