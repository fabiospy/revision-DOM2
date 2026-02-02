// ex06.js

function sommePositifs(tab) {
	let somme = 0;
  for (let i = 0; i < tab.length; i++) {
    if (tab[i] >= 0) {
      somme += tab[i]
    }
  }
  return somme
}

sommePositifs([1, -2, 3, 4]); // Résultat attendu: 8
sommePositifs([-1, -5]); // Résultat attendu: 0
sommePositifs([0, 2, 10]); // Résultat attendu: 12