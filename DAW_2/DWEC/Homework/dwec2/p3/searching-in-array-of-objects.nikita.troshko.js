// Exercises: searching in an array of objects.

// INSTRUCTIONS:
//
// Implement what is requested in the following sections by using
// generic (non ad-hoc) code, then deliver this updated file.
//
// For each section:
// - A "STUB" is presented showing and logging what should be obtained
//   in that particular case, for ease comparison.
// - Then, a tag "YOUR_CODE_HERE" indicates where your code should be
//   placed (just after that line).
// - Then, the result of your work is logged (and can be visually
//   compared with the expected result shown by the stub).
// - Take into account the other code you see (the variables declared
//   are the ones to be used).
//
// Unless otherwhise specified:
// - Don't deep copy users.
// - The original array and its objects should be preserved exactly as
//   it is.
// - Don't flashforward into the jsinfo course: stick to what has
//   already been covered.
// - Don't search the Web (no Googling).
// - Don't ask to a generative AI (no ChatGPTing).
// - In any case, put a disclaimer if not following the instructions
//   with accuracy and precision. If you have to relax restrictions, do
//   it in this order:
//   1. Not obeying restrictions like "single expression" or "don't use
//      array methods" and/or implementing more ad-hoc solution than
//      requested (solution works for a more particular case than
//      expected).
//      - Note: if you are not able to do the question number 3 in a
//        generic way, ask for hints in the forum. The technique used
//        there can then be extrapolated for further questions.
//   2. Flashforward in jsinfo, but stick to it. But starting from here
//      it is a symptom that you've better ask for help (course forum).
//   3. Web search. But you stand up for the code you use.
//   4. Generative AI. Again, you stand up for the code you use.

'use strict';

const log = console.log;
const dir = console.dir;

log('\n----------------------------------------------');
log('0. Initial array of users (n: name/a: age).');
//* Toggle code (remove first '/') for testing the "not found" scenario:
const users = [
  { n: 'Teo', a: 2 },
  { n: 'Óscar', a: 10 },
  { n: 'Ángel', a: 20 },
  { n: 'anonymous', a: Infinity },
  { n: 'Alí', a: 10 }
  ];
/*/
const users = [ { n: '', a: 100 } ];
// */
dir(users);

log('\n----------------------------------------------');
log('1. Search the user (whole object) with a given name,'
  + ' without using array methods.');

let user, name;

name = "Ángel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
user = undefined;
for (let item of users) {
  if (item.n === name) {
    user = item;
    break;
  }
}

dir(user);

log('\n----------------------------------------------');
log('2. Same, with single expression. You can now use array methods.');

name = "Ángel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
user = users.find(item => item.n === name);

dir(user);

log('\n----------------------------------------------');
log('3. Same, but search case insensitive for a name.');

// Don't do ad-hoc for this particular case (and it could
// itself also be uppercase):
name = "ángel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
user = users.find(item => item.n.toLowerCase() === name.toLowerCase());

dir(user);

log('\n----------------------------------------------');
log('4. Same, but search both case and Spanish accent insensitive.');

// Don't do ad-hoc for this particular case (and it could
// itself also be uppercase or with accents):
name = "angel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
function simplify(text) {
  const accented = 'áéíóúü';
  const plain = 'aeiouu';
  let result = '';
  for (let char of text.toLowerCase()) {
    let pos = accented.indexOf(char);
    result += pos === -1 ? char : plain[pos];
  }
  return result;
}

user = users.find(item => simplify(item.n) === simplify(name));

dir(user);

log('\n----------------------------------------------');
log('5. Search all the users with name starting with a prefix, both case' +
  ' and (Spanish) accent insensitive. Better if done in a single expression.');

// Don't do ad-hoc for this particular case (and it could
// itself also be uppercase or with accents):
let prefix = "an";
// Array of found users (empty array if none matches):
let users2;

// STUB:
users2 = [users[2], users[3]]; // Ángel and anonymous objs
dir(users2);

// YOUR_CODE_HERE:
users2 = users.filter(item => simplify(item.n).startsWith(simplify(prefix)));

dir(users2);

log('\n----------------------------------------------');
log('6. Same, but contains a string instead of starts with a prefix.');

// Don't do ad-hoc for this particular case:
let str = "n";

// STUB:
users2 = [users[2], users[3]]; // Ángel and anonymous objs
dir(users2);

// YOUR_CODE_HERE:
users2 = users.filter(item => simplify(item.n).includes(simplify(str)));

dir(users2);

log('\n----------------------------------------------');
log('7. Same, but a generic "all accents" approach (not limited to Spanish).'
   + ' HERE (not elsewhere), you can Google it (but don\'t ChatGPT it).');

str = "i";

// STUB:
users2 = [users[4]]; // Alí
dir(users2);

// YOUR_CODE_HERE:
function simplifyAll(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

users2 = users.filter(item => simplifyAll(item.n).includes(simplifyAll(str)));

dir(users2);

log('\n----------------------------------------------');
log('8. For speeding up search, prepare a dictionnary: an object' +
  'with property names the user name, and property values each user object' +
  ' No array methods allowed. Then search for user "Ángel"');

name = "Ángel";

// Dictionnary:
let usersByName;

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
usersByName = {};
for (let item of users) {
  usersByName[item.n] = item;
}
user = usersByName[name];

dir(user);
dir(usersByName);

log('\n----------------------------------------------');
log('9. Same. But prepare the object in a single expression.'
  + 'Prefer not using global variables (hint: use reduce).');

name = "Ángel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
usersByName = users.reduce(
  (dictionary, item) => Object.assign(dictionary, { [item.n]: item }), {});
user = usersByName[name];

dir(user);
dir(usersByName);

log('\n----------------------------------------------');
log('10. Same. But use as dictionnary a Map collection instead of an object'
  + ' (read before the Map section in jsinfo)');

name = "Ángel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
usersByName = new Map(users.map(item => [item.n, item]));
user = usersByName.get(name);

dir(user);

log('\n----------------------------------------------');
log('11. Same. But be case and accent insensitive in the search.');

name = "angel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
usersByName = new Map(users.map(item => [simplify(item.n), item]));
user = usersByName.get(simplify(name));

dir(user);

