// ex01.js

function doublerSi(nombre, estDouble) {
	if (estDouble == true) {
    return nombre * 2
  }
  else {
    return nombre
  }
}

doublerSi(1, true); // Résultat attendu: 2
doublerSi(2, false); // Résultat attendu: 2