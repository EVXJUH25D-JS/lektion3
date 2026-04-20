// Objekt: syntax, skapande
// Egenskaper, metoder, anonyma objekt
// Destructuring, bracket notation
// Klasser: syntax, skapa instanser/objekt
// Constructors, metoder
// Getters
// OOP: inheritance, polymorphism

const username = "Ironman";
const email = "ironman@avengers.com";
const age = 45;

const user = {
  username: "Ironman",
  email: "ironman@avengers.com",
  age: 45,

  printHello: () => {
    console.log("Hello!");
  },
};

console.log(user.username);

// Byt värde på egenskap
user.age = 34;
console.log(user.age);

user.createdAt = "2026-04-20";
console.log(user.createdAt);

console.log(user.loginTime);
user.createdAt = undefined;
console.log(user);
delete user.createdAt;
console.log(user);

user.printHello();

// Utan destructuring
function printUserInfo(user) {
  console.log(user.username);
  console.log(user.email);
  console.log(user.age);
}

// Med destructuring
function printUserInfoDestructuring({
  username,
  email,
  age,
  createdAt = "2020", // Default värde
}) {
  console.log(username);
  console.log(email);
  console.log(age);
  console.log(createdAt);
}

printUserInfo(user);
printUserInfoDestructuring({ username: "Superman", email: "email", age: 45 });

const recipe = {
  title: "Pannkakor",
  rating: 10.0,
  ingredients: {
    mjölk: "2dl",
    mjöl: "3dl",
    smör: "1dl",
  },
};

const {
  // Destructuring med objekt inom objekt (nesting)
  ingredients: { mjöl },
  // Byt namn på egenskap (temporärt) ifall originalet används redan
  title: recipeTitle,
} = recipe;
console.log(mjöl);
console.log(recipeTitle);

const propertyName = "rating";
console.log(recipe[propertyName]);

/*

let formData = {
    namn: "",
    lösenord: "",
    epost: "",
};

function updateForm(inputName, inputValue) {
    formData[inputName] = inputValue;
}

Namn:
<input> (updateForm)

Lösenord:
<input>  (updateForm)

Epost:
<input>  (updateForm)
*/

recipe["recept beskrivning"] = "Väldigt goa pannkakor";
console.log(recipe);
recipe["Content-Type"] = "application/json";
