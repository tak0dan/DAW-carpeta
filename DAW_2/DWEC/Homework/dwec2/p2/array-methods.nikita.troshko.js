'use strict';

// # Exercises for array methods

// Preliminar declarations:

let users2;
const log = console.log;
const dir = console.dir;
const log2 = () => {
  dir(users2);
  log('users:'); dir(users); // Check that unaffected.
}
const YOUR_CODE_HERE = undefined;

// INSTRUCTIONS:
//
// Implement what is requested in the following sections by changing
//   YOUR_CODE_HERE;
// on them with your own code. Then deliver this updated file.
//
// Unless otherwhise specified:
// - We don't copy users rescursively when creating new arrays: we point to
//   existing users by reference.
// - The original array and its objects should be preserved exactly as it is.

log('\n0. Initial array of users (n: name/a: age).');
const users = [
  { n: 'Teo', a: 2 },
  { n: 'Óscar', a: 10 },
  { n: 'Ángel', a: 20 },
  { n: 'anonymous', a: Infinity },
  { n: 'Alí', a: 10 }
  ];
log2();

log('\n1. Create new array with users with age strictly less than 18.');
users2 =
  users.filter(user => user.a < 18);
log2();

log('\n2. Create new array with users with name containing ' +
  'a lowercase "e" without accents.');
users2 =
  users.filter(user => user.n.includes('e'));
log2();

log('\n3. Create new array with users with name containing' +
  'an "a" in any letter case, without accents.');
users2 =
  users.filter(user => user.n.toLowerCase().includes('a'));
log2();
// Extra: containing 'a' in any letter case and any accent?

// 4.
log('\n4. Create array with users having the name changed to uppercase.');
users2 =
  users.map(user => Object.assign({}, user, { n: user.n.toUpperCase() }));
log2();

log('\n5. Create new array sorted by increasing ages.');
users2 =
  users.slice().sort((a, b) => a.a - b.a);
log2();

log('\n6. Create new array sorted by increasing name (character codes order).');
users2 =
  users.slice().sort((a, b) => a.n > b.n ? 1 : a.n < b.n ? -1 : 0);
log2();

log('\n7. Create new array sorted by decreasing ages.');
users2 =
  users.slice().sort((a, b) => b.a - a.a);
log2();

log('\n8. Create new array sorted by decreasing ages, ' +
  'and by increasing name in case of tie');
users2 =
  users.slice().sort((a, b) => b.a - a.a || a.n.localeCompare(b.n, 'es'));
log2();

log('\n9. Create new array sorted by name, following spanish language order.');
users2 =
  users.slice().sort((a, b) => a.n.localeCompare(b.n, 'es'));
log2();

