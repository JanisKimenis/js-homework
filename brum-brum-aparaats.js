let car = {
    marka: "Toyota",
    modelis: "Corolla",
    gads: 2012
};
console.log("Marka (dot):", car.marka);
console.log("Modelis (dot):", car.modelis);
console.log("Marka (bracket):", car["marka"]);
console.log("Modelis (bracket):", car["modelis"]);
let currentYear = new Date().getFullYear();

if (currentYear - car.gads > 10) {
    console.log("brum-brums ir vecāks par 10 gadiem");
} else {
    console.log("brum-brums nav vecāks par 10 gadiem");
}
if (car.marka === "Toyota") {
    console.log("Das ist Toyota.");
}
car.owner = "nezināms";
console.log("atjauninātais brum-bruma objekts: ", car);
