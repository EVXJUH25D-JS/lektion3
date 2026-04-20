class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  makeSound() {}
}

class Cat extends Animal {
  constructor(name, age, tailSize) {
    super(name, age);

    this.tailSize = tailSize;
  }

  // Polymorphism
  makeSound() {
    console.log("Meow");
  }
}

const cat = new Cat("Elvis", 4, 10);

cat.makeSound();
console.log(cat);
