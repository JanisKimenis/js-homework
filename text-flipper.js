let inputString = "sveiki";

function reverseString(str) {
    let reversed = [...str].reverse().join("");
    return reversed;
}

console.log("Oriģināls: " + inputString);
console.log("Apgriezts: " + reverseString(inputString));
        

