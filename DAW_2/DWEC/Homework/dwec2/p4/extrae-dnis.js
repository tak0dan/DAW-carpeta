'use strict';

const log = console.log;

// DNI: 7 u 8 dígitos, opcionalmente con puntos de millar ("12.345.678"),
// y la letra pegada o separada por espacio y/o guion. Las letras I, Ñ, O, U
// no se usan en el DNI. No puede haber letras ni dígitos pegados alrededor.
const dniRegexp =
  /(?<![\p{L}\d])(\d{1,2})(\.?)(\d{3})\2(\d{3}) ?-? ?([A-HJ-NP-TV-Z])(?![\p{L}\d])/giu;

// Devuelve los DNI's de str en formato canónico: 8 dígitos y letra mayúscula.
function extraeDnis(str) {
  return Array.from(str.matchAll(dniRegexp), match =>
    (match[1] + match[3] + match[4]).padStart(8, '0') + match[5].toUpperCase());
}

// UT's
let testNum = 0;
let testsPassed = 0;

function ut(input, expectedOut) {
  testNum++;
  const out = extraeDnis(input);
  const ok = JSON.stringify(out) === JSON.stringify(expectedOut);
  if (ok) {
    testsPassed++;
  }
  log(testNum + ' | ' + (ok ? 'OK' : 'KO!') + ' | ' + input + ' | '
    + JSON.stringify(out) + ' | ' + JSON.stringify(expectedOut));
}

log('testNum | OK/KO! | input | out | expectedOut');
ut('12345678Z', ['12345678Z']);
ut('12345678z', ['12345678Z']);
ut('12345678-Z', ['12345678Z']);
ut('12345678 Z', ['12345678Z']);
ut('12345678 - z', ['12345678Z']);
ut('12.345.678-Z', ['12345678Z']);
ut('1.234.567L', ['01234567L']);
ut('1234567L', ['01234567L']);
ut('Mi DNI es 12345678Z, y el suyo 87.654.321-x.', ['12345678Z', '87654321X']);
ut('', []);
ut('12345678', []);
ut('123456789Z', []);
ut('12345678ZZ', []);
ut('A12345678Z', []);
ut('12345678I', []);
ut('12.345678Z', []);
log('\nPass: ' + testsPassed + '/' + testNum);
