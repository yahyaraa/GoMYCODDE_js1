// Inverse une chaîne
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Compte les caractères d'une chaîne
function countCharacters(str) {
    return str.length;
}

// Met la première lettre de chaque mot en majuscule
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Trouver le maximum dans un tableau
function findMax(arr) {
    return Math.max(...arr);
}

// Trouver le minimum dans un tableau
function findMin(arr) {
    return Math.min(...arr);
}

// Somme des éléments du tableau
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// Filtrer un tableau selon une condition
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// Factorielle d’un nombre
function factorial(n) {
    if (n < 0) return undefined;

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Vérifier si un nombre est premier
function isPrime(n) {
    if (n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Série Fibonacci jusqu’à n termes
function fibonacci(n) {
    let sequence = [];

    if (n <= 0) return sequence;

    let a = 0, b = 1;

    for (let i = 0; i < n; i++) {
        sequence.push(a);
        [a, b] = [b, a + b];
    }

    return sequence;
}

/*Désolé pour l'autre projet c'éetait ma probleme Ameny*/