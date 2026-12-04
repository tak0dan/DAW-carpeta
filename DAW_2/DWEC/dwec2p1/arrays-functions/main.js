"use strict";

// Auto-verified UT helpers (for the tests I may use any array method).
let testNum = 0;
let testsPassed = 0;

console.log("testNum | okKo | name | out | expectedOut");

function ut(name, out, expectedOut) {
  testNum++;
  let okKo;
  if (JSON.stringify(out) === JSON.stringify(expectedOut)) {
    okKo = "OK";
    testsPassed++;
  } else {
    okKo = "KO!";
  }
  console.log(testNum + " | " + okKo + " | " + name + " | "
    + JSON.stringify(out) + " | " + JSON.stringify(expectedOut));
}

// #1 Implement insertInArray()
// Only pop/push/shift/unshift and length. Builds a NEW array, the input
// is not modified. Inserts AFTER the index indexThatIsBefore.
function insertInArray(arrayIn, indexThatIsBefore, arrayOrPrimitiveToInsert) {
  let arrayOut = [];
  let i = 0;

  // Elements up to (and including) indexThatIsBefore
  for (; i < arrayIn.length && i <= indexThatIsBefore; i++) {
    arrayOut.push(arrayIn[i]);
  }

  // What is inserted: flat if it is an array, as is if it is a primitive
  if (Array.isArray(arrayOrPrimitiveToInsert)) {
    for (let j = 0; j < arrayOrPrimitiveToInsert.length; j++) {
      arrayOut.push(arrayOrPrimitiveToInsert[j]);
    }
  } else {
    arrayOut.push(arrayOrPrimitiveToInsert);
  }

  // The rest
  for (; i < arrayIn.length; i++) {
    arrayOut.push(arrayIn[i]);
  }
  return arrayOut;
}

// UT #1
console.log("Block #1");
ut("#1 primitive",
  insertInArray([true, "hi", 4, "yes", null, 8], 3, "bye"),
  [true, "hi", 4, "yes", "bye", null, 8]);
ut("#1 array flat",
  insertInArray([true, "hi", 4, "yes", null, 8], 3, ["bye", 3]),
  [true, "hi", 4, "yes", "bye", 3, null, 8]);
ut("#1 at index 0", insertInArray([8, 9], 0, "hi"), [8, "hi", 9]);
ut("#1 at last index", insertInArray([8, 9], 1, "hi"), [8, 9, "hi"]);
ut("#1 empty array", insertInArray([], 0, [1, 2]), [1, 2]);
let original1 = [1, 2, 3];
insertInArray(original1, 1, 9);
ut("#1 input not modified", original1, [1, 2, 3]);

// #2 Implement insertInArrayInPlace()
// Modifies arrayIn and returns nothing. Only pop/push/shift/unshift and
// length: the tail is moved to a temporary stack and put back after.
function insertInArrayInPlace(arrayIn, indexThatIsBefore,
  arrayOrPrimitiveToInsert) {
  let tail = [];

  while (arrayIn.length > indexThatIsBefore + 1) {
    tail.push(arrayIn.pop());
  }

  if (Array.isArray(arrayOrPrimitiveToInsert)) {
    for (let j = 0; j < arrayOrPrimitiveToInsert.length; j++) {
      arrayIn.push(arrayOrPrimitiveToInsert[j]);
    }
  } else {
    arrayIn.push(arrayOrPrimitiveToInsert);
  }

  while (tail.length > 0) {
    arrayIn.push(tail.pop());
  }
}

// UT #2
console.log("Block #2");
let arrayInOut = [8, 9];
let returned2 = insertInArrayInPlace(arrayInOut, 0, "hi");
ut("#2 primitive", arrayInOut, [8, "hi", 9]);
ut("#2 returns nothing", returned2, undefined);
let arrayInOut1b = [true, "hi", 4, "yes", null, 8];
insertInArrayInPlace(arrayInOut1b, 3, ["bye", 3]);
ut("#2 array flat", arrayInOut1b, [true, "hi", 4, "yes", "bye", 3, null, 8]);
let arrayInOut1c = [8, 9];
insertInArrayInPlace(arrayInOut1c, 1, "hi");
ut("#2 at last index", arrayInOut1c, [8, 9, "hi"]);
let arrayInOut1d = [];
insertInArrayInPlace(arrayInOut1d, 0, [1, 2]);
ut("#2 empty array", arrayInOut1d, [1, 2]);

// #3 Implement cleanArrayInPlace()
// Removes null, undefined and empty (sparse) entries. Not recursive.
// Compacts the good values to the front and then pops the leftovers.
function cleanArrayInPlace(arrayIn) {
  let write = 0;
  for (let read = 0; read < arrayIn.length; read++) {
    // an empty entry reads as undefined, so it is discarded too
    if (arrayIn[read] !== null && arrayIn[read] !== undefined) {
      arrayIn[write] = arrayIn[read];
      write++;
    }
  }
  while (arrayIn.length > write) {
    arrayIn.pop();
  }
}

// UT #3
console.log("Block #3");
let arrayInOut2 =
  [3, , , , 4, undefined, 5, null, { a: 6 }, [7, 8, null, 9], 10];
let returned3 = cleanArrayInPlace(arrayInOut2);
ut("#3 mixed", arrayInOut2, [3, 4, 5, { a: 6 }, [7, 8, null, 9], 10]);
ut("#3 returns nothing", returned3, undefined);
let arrayInOut2b = [null, undefined, , ];
cleanArrayInPlace(arrayInOut2b);
ut("#3 all removed", arrayInOut2b, []);
let arrayInOut2c = [0, "", false, NaN];
cleanArrayInPlace(arrayInOut2c);
ut("#3 falsy values stay", arrayInOut2c, [0, "", false, NaN]);
let arrayInOut2d = [];
cleanArrayInPlace(arrayInOut2d);
ut("#3 empty array", arrayInOut2d, []);

// #4 Implement insertInArray2() with LANG5.5 array methods
function insertInArray2(arrayIn, indexThatIsBefore, arrayOrPrimitiveToInsert) {
  const arrayOut = arrayIn.slice();
  // concat flattens one level: an array goes flat, a primitive goes as is
  arrayOut.splice(indexThatIsBefore + 1, 0,
    ...[].concat(arrayOrPrimitiveToInsert));
  return arrayOut;
}

// UT #4 (regression: same cases as #1)
console.log("Block #4");
ut("#4 primitive",
  insertInArray2([true, "hi", 4, "yes", null, 8], 3, "bye"),
  [true, "hi", 4, "yes", "bye", null, 8]);
ut("#4 array flat",
  insertInArray2([true, "hi", 4, "yes", null, 8], 3, ["bye", 3]),
  [true, "hi", 4, "yes", "bye", 3, null, 8]);
ut("#4 at index 0", insertInArray2([8, 9], 0, "hi"), [8, "hi", 9]);
ut("#4 at last index", insertInArray2([8, 9], 1, "hi"), [8, 9, "hi"]);
ut("#4 empty array", insertInArray2([], 0, [1, 2]), [1, 2]);
let original4 = [1, 2, 3];
insertInArray2(original4, 1, 9);
ut("#4 input not modified", original4, [1, 2, 3]);
ut("#4 same as #1",
  insertInArray2([1, 2, 3, 4], 1, [7, 8]),
  insertInArray([1, 2, 3, 4], 1, [7, 8]));

// #5 Implement insertInArrayInPlace2() with LANG5.5 array methods
function insertInArrayInPlace2(arrayIn, indexThatIsBefore,
  arrayOrPrimitiveToInsert) {
  arrayIn.splice(indexThatIsBefore + 1, 0, ...[].concat(arrayOrPrimitiveToInsert));
}

// UT #5 (regression: same cases as #2)
console.log("Block #5");
let arrayInOut5 = [8, 9];
let returned5 = insertInArrayInPlace2(arrayInOut5, 0, "hi");
ut("#5 primitive", arrayInOut5, [8, "hi", 9]);
ut("#5 returns nothing", returned5, undefined);
let arrayInOut5b = [true, "hi", 4, "yes", null, 8];
insertInArrayInPlace2(arrayInOut5b, 3, ["bye", 3]);
ut("#5 array flat", arrayInOut5b, [true, "hi", 4, "yes", "bye", 3, null, 8]);
let arrayInOut5c = [8, 9];
insertInArrayInPlace2(arrayInOut5c, 1, "hi");
ut("#5 at last index", arrayInOut5c, [8, 9, "hi"]);
let arrayInOut5d = [];
insertInArrayInPlace2(arrayInOut5d, 0, [1, 2]);
ut("#5 empty array", arrayInOut5d, [1, 2]);

// #6 Implement cleanArrayInPlace2() with LANG5.5 array methods
function cleanArrayInPlace2(arrayIn) {
  // filter skips the empty entries by itself; the callback drops null/undefined
  const clean = arrayIn.filter((value) => value !== null && value !== undefined);
  arrayIn.splice(0, arrayIn.length, ...clean);
}

// UT #6 (regression: same cases as #3)
console.log("Block #6");
let arrayInOut6 =
  [3, , , , 4, undefined, 5, null, { a: 6 }, [7, 8, null, 9], 10];
let returned6 = cleanArrayInPlace2(arrayInOut6);
ut("#6 mixed", arrayInOut6, [3, 4, 5, { a: 6 }, [7, 8, null, 9], 10]);
ut("#6 returns nothing", returned6, undefined);
let arrayInOut6b = [null, undefined, , ];
cleanArrayInPlace2(arrayInOut6b);
ut("#6 all removed", arrayInOut6b, []);
let arrayInOut6c = [0, "", false, NaN];
cleanArrayInPlace2(arrayInOut6c);
ut("#6 falsy values stay", arrayInOut6c, [0, "", false, NaN]);
let arrayInOut6d = [];
cleanArrayInPlace2(arrayInOut6d);
ut("#6 empty array", arrayInOut6d, []);

console.log("Tests passed: " + testsPassed + "/" + testNum);
