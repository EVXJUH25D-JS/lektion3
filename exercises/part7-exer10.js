// Skriv ett program som kan omvandla morsekod

// prettier-ignore
const letters = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'
];

// prettier-ignore
const morse = [
  '.-',   '-...', '-.-.', '-...',  '.',   '..-.', '--.',  '....', '..',  '.---', '-.-', '.-..', '--',
  '-.',   '---',  '.--.', '--.-', '.-.',  '...', '-',    '..-',  '...-', '.--', '-..-', '-.--', '--..',
  '-----', '.----', '..---', '...--', '....-', '.....', '-....', '--...', '---..', '----.'
];

function textToMorseCode(text) {
  let result = "";

  for (let i = 0; i < text.length; i++) {
    const c = text[i];

    const mapIndex = letters.indexOf(c.toUpperCase());
    if (mapIndex === -1) {
      throw new Error("Invalid character, not mapped");
    }

    const morseCode = morse[mapIndex];
    result += morseCode;
    result += " ";
  }

  return result;
}

const input = prompt("Skriv något");
const output = textToMorseCode(input);
alert(output);
