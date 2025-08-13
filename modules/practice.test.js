// test cases go here in the test.js file
import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray
} from "./practice.js";
/*
1. write a "capitalize" function that takes a string and 
returns it with the first character capitalized.
*/

describe("1. capitalize() function", () => {
  test("capitalize my name", () => {
    expect(capitalize("christian")).toBe("Christian");
  });

  test('capitalize "mcdonalds"', () => {
    expect(capitalize("mcdonalds")).toBe("Mcdonalds");
  });

  test('capitalize "burgerking"', () => {
    expect(capitalize("burgerking")).toBe("Burgerking");
  });

  //   for checking toThrow and errors, it has to be from an arrow function inside expect() or it won't work
  test("not passed null parameter", () => {
    expect(() => capitalize(null)).toThrow("null parameter");
  });
});

/*
2. write a "reverseString" function that takes a string and returns the string reversed
*/

describe("2. reverseString() fucntion", () => {
  test("reverse my name", () => {
    expect(reverseString("christian")).toBe("naitsirhc");
  });

  test('reverse "mcdonalds"', () => {
    expect(reverseString("mcdonalds")).toBe("sdlanodcm");
  });

  test('capitalize "burgerking"', () => {
    expect(reverseString("burgerking")).toBe("gnikregrub");
  });

  test("not passed a null parameter", () => {
    expect(() => reverseString(null)).toThrow("null parameter");
  });
});

/*
3. a calculator object that contains functions for basic operations: add, subtract, multiply, divide.
Each function should take 2 numbers and return the correct calculation.
*/

describe("3. calculator object with functions inside", () => {
  const calculatorTest = calculator();

  test("add 100 and 200", () => {
    expect(calculatorTest.add(100, 200)).toBe(300);
  });

  test("add 9 and 10", () => {
    expect(calculatorTest.add(9, 10)).toBe(19);
  });

  test("subtract 200 and 100", () => {
    expect(calculatorTest.subtract(200, 100)).toBe(100);
  });

  test("subtract 10 and 9", () => {
    expect(calculatorTest.subtract(10, 9)).toBe(1);
  });

  test("multiply 2 and 6", () => {
    expect(calculatorTest.multiply(2, 6)).toBe(12);
  });

  test("multiply 9 and 9", () => {
    expect(calculatorTest.multiply(9, 9)).toBe(81);
  });

  test("divide 10 and 5", () => {
    expect(calculatorTest.divide(10, 5)).toBe(2);
  });

  test("divide 100 and 10", () => {
    expect(calculatorTest.divide(100, 10)).toBe(10);
  });

  test("prevent dividing by 0", () => {
    expect(() => calculatorTest.divide(100, 0)).toThrow("by 0");
    expect(() => calculatorTest.divide(12, 0)).toThrow("by 0");
    expect(() => calculatorTest.divide(3, 0)).toThrow("by 0");
  });
});

/*
    4. caesarCipher function that takes a string and a shift factor and returns each character "shifted".
    The odin project provides a link to see how a caesar cipher works. Function specifications and special cases are 
    in the odin project page. (image of requirements in README.md)

    Caesar cipher: https://crypto.interactive-maths.com/caesar-shift-cipher.html
*/

describe("4. caesarCipher() function", () => {
  // test if cipher works
  test("cipher encrypts my name correctly by a shift factor of 3", () => {
    expect(caesarCipher("christian", 3)).toBe("fkulvwldq");
  });

  // test for alphabet wrapping
  test("cipher encrypts xyz by a shift factor of 3 to test wrapping around the alphabet", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  // test for case preservation
  test("cipher keeps the case of the characters when encrypting, shift of 3", () => {
    expect(caesarCipher("hElLO", 3)).toBe("kHoOR");
  });

  //   test punctuation is unchanged
  test("cipher doesn't mess with punctuation when encrypting, shift of 3", () => {
    expect(caesarCipher("my name, is Steve!", 3)).toBe("pb qdph, lv Vwhyh!");
  });

  /*
  final note states that I don't have to test EVERY function I write in code, just the public functions that are 
  given. So helper functions are working properly if the main function that is being tested works. It also recommends 
  to split the final function into smaller functions.
  */
});

/*
  5. analyzeArray() function takes an array of numbers and returns an object containing the properties:
  - average()
  - min()
  - max()
  - length()
*/
describe("5. analyzeArray() function", () => {
  const numArr = [42, 17, 85, 63, 29, 91, 56, 73, 8, 34];

  test("average of the input array should be 49.8 or close to it ", () => {
    expect(analyzeArray(numArr).average).toBeCloseTo(49.8);
  });

  test("min value of the array should be 8", () => {
    expect(analyzeArray(numArr).min).toBe(8);
  });

  test("max of the input array should be 91", () => {
    expect(analyzeArray(numArr).max).toBe(91);
  });

  test("length of the input array should be 10", () => {
    expect(analyzeArray(numArr).length).toBe(10);
  });
});
