function izvadaSkaitlus(from, to) {
    for (i = from; i <= to; i++) {
        console.log(i);
    }
}
izvadaSkaitlus(5, 8);

function mansVards() {
    return "Jānis";
}
let vards = mansVards();

console.log("Mans vārds ir:", vards);

function summa(a, b) {
    return a + b;
}

let rezultats = summa(7, 3);
console.log("Skaitļu summa ir:", rezultats);

function lielakais(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

console.log("Lielākais no 10 un 5 ir:", lielakais(10, 5));
console.log("Lielākais no 3 un 9 ir:", lielakais(3, 9));
console.log("Lielākais no 7 un 7 ir:", lielakais(7, 7));
