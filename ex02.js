// ex02.js

function dansPlage(nombre, min, max) {
	if (nombre > min && nombre < max) {
    return true
  }
  else {
    return false
  }
}

dansPlage(5, 1, 10); // Résultat attendu: true
dansPlage(1, 1, 10); // Résultat attendu: true
dansPlage(10, 1, 10); // Résultat attendu: true
dansPlage(15, 1, 10); // Résultat attendu: false