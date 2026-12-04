"use strict";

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
for (let i = 0; i < users.length; i++) {
  if (users[i].n === name) {
    user = users[i];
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
user = users.find(function (item) { return item.n === name; });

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
user = users.find(function (item) {
  return item.n.toLowerCase() === name.toLowerCase();
});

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
function normalizeSpanishName(value) {
  return value.toLowerCase().replace(/[áéíóúüñ]/g, function (letter) {
    const accents = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u', ñ: 'n' };
    return accents[letter];
  });
}

user = users.find(function (item) {
  return normalizeSpanishName(item.n) === normalizeSpanishName(name);
});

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
users2 = users.filter(function (item) {
  return normalizeSpanishName(item.n).startsWith(normalizeSpanishName(prefix));
});

dir(users2);

log('\n----------------------------------------------');
log('6. Same, but contains a string instead of starts with a prefix.');

// Don't do ad-hoc for this particular case:
let str = "n";

// STUB:
users2 = [users[2], users[3]]; // Ángel and anonymous objs
dir(users2);

// YOUR_CODE_HERE:
users2 = users.filter(function (item) {
  return normalizeSpanishName(item.n).includes(normalizeSpanishName(str));
});

dir(users2);

log('\n----------------------------------------------');
log('7. Same, but a generic "all accents" approach (not limited to Spanish).'
   + ' HERE (not elsewhere), you can Google it (but don\'t ChatGPT it).');

str = "i";

// STUB:
users2 = [users[4]]; // Alí
dir(users2);

// YOUR_CODE_HERE:
function normalizeAllAccents(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

users2 = users.filter(function (item) {
  return normalizeAllAccents(item.n).includes(normalizeAllAccents(str));
});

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
for (let i = 0; i < users.length; i++) {
  usersByName[users[i].n] = users[i];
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
usersByName = users.reduce(function (dictionary, item) {
  dictionary[item.n] = item;
  return dictionary;
}, {});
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
const usersByMap = new Map();
for (let i = 0; i < users.length; i++) {
  usersByMap.set(users[i].n, users[i]);
}
user = usersByMap.get(name);

dir(user);

log('\n----------------------------------------------');
log('11. Same. But be case and accent insensitive in the search.');

name = "angel";

// STUB:
user = users[2];
dir(user);

// YOUR_CODE_HERE:
const usersByNormalizedName = new Map();
for (let i = 0; i < users.length; i++) {
  usersByNormalizedName.set(normalizeAllAccents(users[i].n), users[i]);
}
user = usersByNormalizedName.get(normalizeAllAccents(name));

dir(user);
