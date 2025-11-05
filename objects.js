person = {
    name: "Jānis",
    age: 18,
    isStudent: true,
    course: "PT2023"
}

function lielaisDžonis() {
    let ageCheckText;
    if (person.age >= 18) {
        ageCheckText = "Persona ir pilngadīga";
    } else {
        ageCheckText = "Persona nav pilngadīga";
    }

    let studentCheckText;
    if (person.isStudent) {
        studentCheckText = "Persona ir students";
    } else {
        studentCheckText = "Persona nav students";
    }

    return person.name + "\n" + ageCheckText + "\n" + studentCheckText + "\n" + "Course: " + person.course;
}

console.log(lielaisDžonis());