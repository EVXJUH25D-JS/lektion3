// Skriv ett hänga-gubbe spel

function chooseRandomWord() {
  // prettier-ignore
  const words = [
    "whisper", "thunder", "lantern", "cobalt", "frozen",
    "marble", "eclipse", "dagger", "cipher", "summit",
    "hollow", "ember", "tangle", "vortex", "glimmer"
  ];

  const random = Math.floor(Math.random() * words.length);
  return words[random].toUpperCase();
}

const randomWord = chooseRandomWord().split("");
console.log(randomWord);
const allGuesses = [];
const correctGuesses = randomWord.map(() => "_");
let chances = 15;

function gameRound() {
  const input = prompt("Gissa på en bokstav:");

  if (input === null || input.length !== 1 || input === " ") {
    console.log("Ogitlig gissning, försök igen!");
    gameRound();
    return;
  }

  const guess = input.toUpperCase();
  if (allGuesses.includes(guess)) {
    console.log("Du har redan gissat på den bokstaven! Försök igen.");
    gameRound();
    return;
  }

  allGuesses.push(guess);

  let isCorrectGuess = false;

  for (let i = 0; i < randomWord.length; i++) {
    const correctChar = randomWord[i];

    if (guess === correctChar) {
      correctGuesses[i] = correctChar;
      isCorrectGuess = true;
    }
  }

  if (isCorrectGuess) {
    console.log("Rätt! Kvar: " + correctGuesses.join(""));
  } else {
    console.log("Fel! Kvar: " + correctGuesses.join(""));
    chances--;
  }

  if (chances < 0) {
    console.log("Du förlorade!");
  } else if (!correctGuesses.includes("_")) {
    console.log("Du vann! Svaret var: " + randomWord);
  }
}

while (chances > 0) {
  gameRound();
}
