function calcularTotal(numeroCuenta, estrato, velocidad, paqueteTV) {
    var voz = 0;
    if (estrato === 1 || estrato === 2) voz = 25700;
    else if (estrato === 3 || estrato === 4) voz = 37200;
    else if (estrato === 5 || estrato === 6) voz = 54075;

    var tv = 0;
    if (paqueteTV === 1) tv = 38000;
    else if (paqueteTV === 2 || paqueteTV === 3) tv = 65000;
    else if (paqueteTV === 4) tv = 105000;

    var sub = voz + tv;
    var internet = 0;
    if (velocidad === 100) internet = sub * 0.55;
    else if (velocidad === 300) internet = sub * 0.70;
    else if (velocidad === 500) internet = sub * 0.82;
    else if (velocidad === 920 && (estrato === 5 || estrato === 6) && paqueteTV === 4) internet = sub * 0.95;

    return voz + tv + internet;
}
formulario.onsubmit = function(e) {
    e.preventDefault();
    var nc = parseInt(formulario.numeroCuenta.value);
    var es = parseInt(formulario.estrato.value);
    var vel = parseInt(formulario.velocidad.value);
    var tv = parseInt(formulario.paqueteTV.value);

    var valido = nc >= 10000 && nc <= 99999 && es >= 1 && es <= 6 &&
        (vel === 100 || vel === 300 || vel === 500 || vel === 920) &&
        (tv === 1 || tv === 2 || tv === 3 || tv === 4);

    if (!valido || (vel === 920 && (!(es === 5 || es === 6) || tv !== 4))) {
        resultado.innerText = "Datos invalidos.";
        return;
    }

    resultado.innerText = "Total a pagar: $" + calcularTotal(nc, es, vel, tv).toLocaleString();
    
};