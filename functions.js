function static() {
    console.log("Jānis");
}
function argument(name) {
    console.log(name);
}

function oneToTen() {
    for (i = 1; i < 11; i++) {
        console.log(i);
    }
}
function definedToDefined(from, to) {
    for (i = from; i <= to; i++) {
        console.log(i);
    }
}

static();
argument("Jānis");
oneToTen();
definedToDefined(5, 9);