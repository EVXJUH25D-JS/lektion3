class User {
  constructor(username, age = 50) {
    this.username = username;
    this.age = age;
  }

  printInfo(greeting) {
    console.log(`${greeting} ${this.username}!`);
  }

  get fullInfo() {
    return this.username + " " + this.age;
  }

  set birthDate(date) {
    const now = new Date();
    const years = now.getFullYear() - date.getFullYear();
    this.age = years;
  }
}

const user = new User("Ironman", 45);
console.log(user);
console.log(new User("Batman", 35));

user.printInfo("Hello");

// Destructuring fungerar samma med klass-objekt
const { username, age } = user;
console.log(username, age);

console.log(user.fullInfo);
// Händer inget
user.fullInfo = "7";
console.log(user.fullInfo);

user.birthDate = new Date(2020, 10);
console.log(user.age);
