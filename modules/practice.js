// actual code (not test cases) go here

function capitalize(givenString) {
  if (givenString === null || givenString === undefined) {
    throw new Error("null parameter given");
  }

  return givenString.at(0).toUpperCase() + givenString.slice(1);
}

function reverseString(givenString) {
  if (givenString === null || givenString === undefined) {
    throw new Error("null parameter given");
  }

  let tempStringArr = givenString.split("");
  tempStringArr = tempStringArr.reverse();
  const backwardString = tempStringArr.join("");
  return backwardString;
}

// object with functions
function calculator() {
  function add(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }

  function multiply(a, b) {
    return a * b;
  }
  function divide(a, b) {
    if (b === 0) {
      throw new Error("cannot divide by 0");
    }

    return a / b;
  }

  return { add, subtract, multiply, divide };
}

/*
caesarCipher: given a string and a shift factor, perform the caesar cipher on the string and return the encrypted string. 
- has to support wrapping around the alphabet 
- has to not touch punctuation and spaces
- has to keep the character cases the same (capital letters given stay capital letters, etc.)
*/
function caesarCipher(givenString, shiftFactor) {
  const alphabetArr = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];
  const cipherAlphabetArr = generateCipherAlphabet(alphabetArr, shiftFactor);

  const tempStringArr = givenString.split("");
  const cipherString = tempStringArr
    .map((letter) => {
      // check if the "letter" is even a letter. If its not a letter, skip it
      if (checkPuncOrSpace(letter)) {
        return letter;
      }

      // check if the character is uppercase or lowercase, return the letter in their respective cases
      if (letter === letter.toUpperCase()) {
        const cipherLetter =
          cipherAlphabetArr[alphabetArr.indexOf(letter.toLowerCase())];
        return cipherLetter.toUpperCase();
      } else {
        const cipherLetter =
          cipherAlphabetArr[alphabetArr.indexOf(letter.toLowerCase())];
        return cipherLetter;
      }
    })
    .join("");

  return cipherString;
}

// utility function that returns a boolean based on the regex expression
function checkPuncOrSpace(givenChar) {
  const regex = /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~\s]/;

  return regex.test(givenChar);
}

// returns the ciphertext alphabet based on the shift factor as an array
function generateCipherAlphabet(alphaArr, shiftFactor) {
  let cipherAlphabetArr = alphaArr;
  cipherAlphabetArr = cipherAlphabetArr.map((letter, letterIndex) => {
    // loop around the alphabet if the shift factor causes the shift to be larger than the length of the alphabet
    if (letterIndex + shiftFactor >= 26) {
      const loopedIndex = letterIndex + shiftFactor - 26;
      return alphaArr[loopedIndex];
    }

    return alphaArr[letterIndex + shiftFactor];
  });

  return cipherAlphabetArr;
}

/*
analyzeArray() function takes in a numeric array and outputs 
an object with properties containing: 
- average()
- min()
- max()
- length()
*/

function analyzeArray(numArr) {
  const arrAverage = findAverage(numArr);
  const arrMin = findMin(numArr);
  const arrMax = findMax(numArr);
  const arrLength = findLength(numArr);

  return { average: arrAverage, min: arrMin, max: arrMax, length: arrLength };
}

function findAverage(numArr) {
  // sum all elements in the array together and divide by the total number of elements in the array
  const finalAverage = numArr.reduce((prev, curr) => {
    return prev + curr;
  }, 0);

  return finalAverage / numArr.length;
}

function findMin(numArr) {
  const finalMin = numArr.sort((a, b) => a - b)[0];

  return finalMin;
}

function findMax(numArr) {
  const finalMax = numArr.sort((a, b) => a - b)[numArr.length - 1];

  return finalMax;
}

function findLength(numArr) {
  let finalCount = 0;

  numArr.forEach((num) => {
    finalCount += 1;
  });

  return finalCount;
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
