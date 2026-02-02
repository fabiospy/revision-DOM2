// ex07.js

function compterMots(chaine) {
  let nombreJours = 0
	for (let i = 0; i < chaine.length; i++) {
    if (chaine[i] == " ") {
      nombreJours++
    }
  }
  return nombreJours + 1
}

compterMots("bonjour"); // Résultat attendu: 1
compterMots("La vie est cool surtout quand on dev"); // Résultat attendu: 8