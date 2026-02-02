// ex09.js

function inverserTableau(tab) {
	let tabrevers =  []
  for (let i = tab.length - 1; i >= 0; i--) {
    tabrevers.push(tab[i])
  }
  return tabrevers
}

inverserTableau([1, 2, 3]); // Résultat attendu: [3, 2, 1]
inverserTableau(["a", "b", "c"]); // Résultat attendu: ["c", "b", "a"]
inverserTableau([]); // Résultat attendu: []