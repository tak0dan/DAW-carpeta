'use strict';

const log = console.log;

const PREFIXES = 'kmgtpezy';

// Comparison of two parsed values: the unexpected ones (null) go to the end,
// keeping their order among them.
function compareParsed(a, b, compare) {
  if (a === null || b === null) {
    return (a === null) - (b === null);
  }
  return compare(a, b);
}

// "2,5G" -> { rank: 3, num: 2.5 }, or null if unexpected. No regexprs here.
function parseMagnitude(str) {
  if (typeof str !== 'string' || str === '') {
    return null;
  }
  const rank = PREFIXES.indexOf(str.at(-1).toLowerCase()) + 1;
  const parts = (rank > 0 ? str.slice(0, -1) : str).split(',');
  const onlyDigits = part => part !== ''
    && part.split('').every(char => '0123456789'.includes(char));
  if (parts.length > 2 || !parts.every(onlyDigits)) {
    return null;
  }
  return { rank: rank, num: Number(parts.join('.')) };
}

function humanCompare(a, b) {
  return compareParsed(parseMagnitude(a), parseMagnitude(b),
    (x, y) => x.rank - y.rank || x.num - y.num);
}

// number, optional single space, optional prefix (with "i" if binary), unit
const bitsRegexp = /^(\d+(?:,\d+)?) ?(?:([kmgtpezy])(i?))?(bits?|bytes?|b)$/i;

// Value in bits, or null if unexpected.
function parseBits(str) {
  const match = typeof str === 'string' ? str.match(bitsRegexp) : null;
  if (match === null) {
    return null;
  }
  const [, num, prefix, binary, unit] = match;
  const exponent = prefix ? PREFIXES.indexOf(prefix.toLowerCase()) + 1 : 0;
  const base = binary ? 1024 : 1000;
  // single letter: the case matters; words: it does not
  const isByte = unit === 'B' || /^byte/i.test(unit);
  return Number(num.replace(',', '.')) * base ** exponent * (isByte ? 8 : 1);
}

function humanCompareBits(a, b) {
  return compareParsed(parseBits(a), parseBits(b), (x, y) => x - y);
}

// UT's
let testNum = 0;
let testsPassed = 0;

function ut(name, out, expectedOut) {
  testNum++;
  const ok = JSON.stringify(out) === JSON.stringify(expectedOut);
  if (ok) {
    testsPassed++;
  }
  log(testNum + ' | ' + (ok ? 'OK' : 'KO!') + ' | ' + name + ' | '
    + JSON.stringify(out) + ' | ' + JSON.stringify(expectedOut));
}

const sorted = (arr, compare) => arr.slice().sort(compare);
const sign = Math.sign;

log('testNum | OK/KO! | name | out | expectedOut');
ut('same value', sign(humanCompare('12G', '12g')), 0);
ut('prefix wins', sign(humanCompare('822G', '2,05T')), -1);
ut('decimals', sign(humanCompare('2,5G', '2,05G')), 1);
ut('no prefix', sign(humanCompare('999', '1k')), -1);
ut('sort all prefixes',
  sorted(['1Y', '1Z', '1E', '1P', '1T', '1G', '1M', '1k', '23'], humanCompare),
  ['23', '1k', '1M', '1G', '1T', '1P', '1E', '1Z', '1Y']);
ut('unexpected at the end, in order',
  sorted(['x', '2M', '2.5G', '', ',5k', '1k', '5,', 'G'], humanCompare),
  ['1k', '2M', 'x', '2.5G', '', ',5k', '5,', 'G']);
ut('b is bit, B is byte', sign(humanCompareBits('2B', '23 b')), -1);
ut('8 b = 1 B', humanCompareBits('8b', '1 B'), 0);
ut('words any case', humanCompareBits('23Bits', '23 BIT'), 0);
ut('bytes word', humanCompareBits('2 bytes', '16bits'), 0);
ut('not normalized', humanCompareBits('0,003kB', '3 B'), 0);
ut('leading zeros', humanCompareBits('004,200kByte', '4,2 kbytes'), 0);
ut('binary prefix', humanCompareBits('1 kiB', '1024B'), 0);
ut('binary > decimal', sign(humanCompareBits('42 GiBytes', '42GB')), 1);
ut('binary bits', humanCompareBits('42kib', '43008 bits'), 0);
ut('sort mixed',
  sorted(['83 MBITS', '12345678 kbit', '4,2 kB', '2  B', '23 b', '5k'],
    humanCompareBits),
  ['23 b', '4,2 kB', '83 MBITS', '12345678 kbit', '2  B', '5k']);
log('\nPass: ' + testsPassed + '/' + testNum);
