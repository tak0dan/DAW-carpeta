# Expresiones regulares

## Introducción

### ¿Para qué?, para match. Sinónimos. Dialectos.

- Las expresiones regulares son un mini-lenguaje especializado en
  "cazar" (buscar, filtrar) texto, y en ocasiones en manipularlo
  (extraerlo, substituirlo, ...).
- "Cazar" en este contexto se denomina "hacer match" (en inglés, "to
  match").
- Las expresiones regulares se aceptan en muchas utilidades
  (herramientas del sistema), en muchos buscadores de todo tipo
  (activando esa opción o porque las usan predeterminadamente) y en
  muchos lenguajes de programación (nativamente o usando
  librería).
- Se las llama "regular expression", "RE", "regexpr", "regexp", "regex"
  (o en plural cualquiera de ellas).
- Es un sub-lenguage en sí, muy popular y que se usa en muchos
  contextos (lenguajes de programación, herramientas, aplicaciones, ...
  ). Aunque en todos los contextos tienen una base común, se tienen
  muchísimos dialectos que difieren en cuanto a cómo las extienden.
- Aquí vamos a ver el dialecto "regexpr JS": algunas cosas valen
  para cualquier otro, otras para algunos otros pero no todos, otras
  son específicas de solo regexpr en JS.

### Líneas

- En muchos contextos, una regexp está orientada a hacer match
  independientemente por líneas de texto: en esos contextos, el carácter
  (o caracteres) de retorno de línea es para ellas un separador.
  - Ocurre típicamente en herramientas de línea de comando (`grep`,
    `sed`, ...) y en búsquedas en editor de texto con el modo regexpr
    activado (e.g. en vscode).
  - En otros contextos, por ejemplo cuando las usamos en JS sobre una
    string, por omisión hace match sobre la string como un todo (aunque
    contenga retornos de línea).
- En ambos casos (incluido el segundo), como veremos, un caracter de
  retorno de línea suele ser algo especial distinto de los otros
  caracteres.

## Usar regexp en JS, introducción

- JS tiene nativamente soporte a regexps, casi como un tipo de datos
  más: como les pasa a los arrays, son un subtipo de objeto que ha
  "merecido" una sintaxis propia para su declaración literal.
- En JS, algo metido entre barras `/` es una declaración literal de
  una expresión regular (igual que algo metido entre alguno de los
  tres tipos de comillas es una declaración literal de un string).

  `/ALGO_QUE_ES_EXPRESION_REGULAR/`

- Las expresiones regulares se usan en JS como argumentos para funciones
  que "buscan cosas" en strings de texto (para solo decirme si están,
  para extraerlas, o para modificarlas).
- Vamos a verlo con un ejemplo.
- El
  [método `str.replace()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace)
  busca cierto string (el primero que encuentre que haga match) y lo
  cambia por otro.
  - El primer parámetro es lo que buscas, el segundo es con lo que
    quieres que lo cambie si lo encuentra.
  - En su uso básico, lo que buscas es un string normal, definido
    con una declaración literal de string en algún lado.
- Ej.:

  ```js
  txt = 'ola';
  // Sustituye el primer 'ola':
  'Hola, ola'.replace(txt, 'X'); // 'HX, ola'
  // Y si no lo encuentra, lo deja tal cual:
  'Adiós'.replace(txt, 'X'); // 'Adiós'
  ```

- Pero ese método admite como primer parámetro (para lo que se busca),
  una regexpr en vez de un string.
- Una regexpr muy trivial es un texto alfanumérico, y en ese caso
  se comporta igual que si fuera un string:

  ```js
  re = /ola/;
  'Hola, ola'.replace(re, 'X'); // 'HX, ola' : lo encuentra (y lo cambia)
  'Adiós'.replace(re, 'X'); // 'Adiós' : no lo encuentra (y no toca
  nada)
  ```

- Como pasaría con un string, podemos no usar una variable auxiliar, y
  usar una expresión literal de regexpr directamente donde toque:

  ```js
  'Hola, ola'.replace(/ola/, 'X'); // 'HX, ola' : lo encuentra
  'Adiós'.replace(/ola/, 'X'); // 'Adiós' : no lo encuentra
  ```

- Por ahora solo nos hemos mareado con las olas, y no hemos ganado nada
  respecto a un string literal.
- Pero una regexpr tiene en sí un lenguaje que permite especificar
  suscintamente restricciones sobre lo que se busca, cosa que un string
  no permite. Por ejemplo, podemos decir "busca tal cosa, pero solo si
  está al inicio del string", marcándolo con un `^` delante:

  ```js
  'Hola, ola'.replace(/^ola/, 'X'); // 'Hola, ola' : no lo encuentra, no inicia
  'ola, ola'.replace(/^ola/, 'X'); // 'X, ola' : lo encuentra, porque inicia
  ```

- Ese `^` puesto al inicio de la regexpr tiene un significado especial.
  Y solo ocurre **cuando está en una regexpr**, no cuando está en una
  string, donde tiene un significado literal:

  ```js
  'ola, ola'.replace('^ola', 'X'); // 'ola, ola' : no lo encuentra
  'ola, ^ola'.replace('^ola', 'X'); // 'ola, X' : lo encuentra
  'Hola, ^ola'.replace(/^ola/, 'X'); // 'ola, ^ola' : no lo encuentra
  'Hola, ^ola'.replace(/\^ola/, 'X'); // 'ola, X' : escapando el ^, lo encuentra
  ```

- Ojo: aunque "parezca" una regexpr porque veamos barras, si está
  dentro de un string literal, es un string literal:

  ```js
  'ola, ola'.replace(/^ola/, 'X'); // 'X, ola' : sí: regexpr no lleva comillas
  'ola, ola'.replace('/^ola/', 'X'); // 'ola, ola' : no: es string literal
  'ola, /^ola/'.replace('/^ola/', 'X'); // 'ola, X' : se encuentra esto
  ```

- Un regrexpr es un string "especial" en el que mediante símbolos con
  metasignificado se expresan cosas para restringir o ampliar
  una búsqueda de texto, frente a expresarlo con un string literal.
- Hemos visto un ejemplo de restringir. Veremos otros tipos de
  restricciones.
- También, se puede ampliar ("relajar") de distintas maneras lo que se
  busca. Por ejemplo, con cierta sintaxis que ahora no digo, podemos
  expresar suscintamente "encuentra gata o gato, pero no gat seguido de
  otra cosa que no sea una letra a u o".
- Y se pueden combinar cosas: "encuentra lo anterior, pero solo si
  ocurre al inicio".
- En la declaración de la regexpr, pegado al `/` de cierre, se pueden
  indicar con ciertas letras una modificación de su comportamiento.
  A esas letras se les llama "flags" (activan esa modificación si están
  presentes). Vemos los dos flags más habituales.

  `/ALGO_QUE_ES_EXPRESION_REGULAR/[LETRAS_FLAGS]`

- Flag "i" para case insensitive.

  ```js
  'Hola, ola'.replace(/hola/, 'X'); // 'Hola, ola' : no lo encuentra
  'Hola, ola'.replace(/Hola/, 'X'); // 'X, ola' : lo encuentra
  'Hola, ola'.replace(/hola/i, 'X'); // 'X, ola' : también no lo encuentra
  ```

- Flag "g" para búsqueda global: no solo el primero.

  ```js
  'Hola, ola'.replace(/ola/, 'X'); // 'HX, ola' : el primero
  'Hola, ola'.replace(/ola/g, 'X'); // 'HX, X' : todos
  ```

- Estos flags y otros que existen, se pueden combinar (el orden da
  igual):

  ```js
  'HOLA, oLa'.replace(/ola/gi, 'X'); // 'HX, X' : todos, case insensitive
  'HOLA, oLa'.replace(/ola/ig, 'X'); // 'HX, X' : case insensitive, todos
  ```

## Sintaxis de regexpr JS

- Podemos hacer pruebas o bien con un `str.replace()` como los que he
  mencionado, o bien con texto en Vscode y haciendo búsquedas activando
  el flag de regexp.
  - OJO: en ese segundo caso, busca independientemente por cada línea
    y con el flag global y con el flag case insensitive por defecto.
- Aquí las voy a escribir sin los `/` que se usan en JS.
- Vemos algunos ejemplos básicos de las cosas aceptadas en el "dialecto"
  de JS. Los ejemplos van en general complicándose.
- Letras, números, espacios:
  - Ej.: `hola` busca que haya "hola" en algún lugar.
  - Por defecto es case sensitive: al anterior no le valdrá un "Hola".
    - Ej.: `hola Juan` busca que haya exactamente "hola Juan" en algún
      lugar.
  - En general, las letras "no-ASCII estándar" no son especiales aquí. Y
    por supuesto por defecto se es "accent sensitive" (una "A" es
    distinta a una "Á"):
    - Ej.: `hola ñú` busca eso exactamente, no le valdrá un "hola nu". Y
      viceversa.
  - Tampoco son especiales seguro los símbolos que sean suficientemente
    raros, que no estén en el teclado: ™, ©, ...
  - Pero una serie de símbolos del teclado (no todos, pero bastantes),
    tienen metasignificado.
- `^`
  - Fuerza que lo siguiente especificado ocurra al inicio.
  - Ej.: `^hola` busca solo los "hola" que esté al inicio (y después
    pueden haber más cosas, incluido algún "hola" más).
  - Cuando digo "al inicio" es:
    - En las herramientas orientadas a líneas de texto (ej. grep o
      búsqueda en vscode): "inicio de línea".
    - En las que no (ej. uso de regexpr en métodos de strings de JS):
      "inicio de toda la string" (string que lo mismo contiene retornos
      de línea dentro).
  - Es decir, el texto:

    ```txt
    hi John
    hola Juan
    ```

    Si se interpreta por líneas (grep, vscode regexpr search), pues la
    segunda línea hace match a `^hola`. Pero si es un string en JS (ej.
    `let str="hi John\nhola Juan"`), esa string no hace match a `^hola`
    (pero sí a `^hi`).
  - Nota: no tiene mucho sentido ponerlo "no al principio" de una expresión
    regular: `ho^la`. Pero no por ello da error (símplemente no se
    cazará nada). Toca escaparlo con `ho\^la` si queremos buscar
    literalmente `ho^la`.
- `$`
  - Fuerza que lo anterior especificado ocurra al final.
  - Ej.: `adiós$` busca solo los "adiós" al final (y antes pueden
    haber tenido más cosas, incluido algún "adiós" más).
  - De nuevo aquí, cuando digo "al final" es "al final de líneas" o "al
    final de toda la string" según el tipo de herramienta usada.
  - Nota: no tiene mucho sentido ponerlo "no al final" de una expresión
    regular: `ho$la`. Pero no por ello da error (símplemente no se
    cazará nada). Toca escaparlo con `ho\$la` si queremos buscar
    literalmente `ho$la`.
- Se pueden combinar las cosas.
  - Ej.: `^hola$` busca que sea exactamente y solamete "hola" ("hola"
    sin nada delante ni detrás).
  - Si es herramienta que trabaja por líneas, busca líneas que sean
    exactamente eso (no que lo contengan en algún lado). Si no trabaja
    por líneas, pues busca un string que sea exactamente eso.
  - Se puede combinar también con todo lo que vemos a continuación.
- `.`
  - Busca un único carácter, sea cual sea, mientras no sea un retorno de
    línea.
  - Ej.: `ho.a` encontraría cuando contiene `hoja`, `hola`, `hoTa`,
    `ho3a`, `ho#a` en incluso `ho.a`, pero no `hoa` ni `horca`. Ni
    tampoco `ho\na` o

    ```
    ho
    a
    ```

  - Ej.: `^ho.a$` encontraría cuando fuera exactamente `hoja`, `hola`,
    ...  pero no `hoa` ni `horca`. Ni tampoco `ho\na`.
- `.*`
  - Comodín "codicioso" o "hambriento" (**_greedy_**).
  - Ej.: `hola.*adiós` busca algo que empiece por "hola" y acabe por
    "adiós", abarcando hasta el **último** "adiós" que encuentre en esa
    línea. No atraviesa líneas (igual que el `.`).
- `.*?`
  - Comodín "perezoso" o "conformista" (**_lazy_**).
  - Ej.: `hola.*?adiós` busca lo mismo que antes, pero solo hasta el
    **primer** `adiós` que encuentre en la línea.
  - El matiz de lo que se caza en concreto (por ejemplo entre hambriento
    o conformista) es muy importante cuando p.ej. estamos indicando
    después de cazar que queremos sustituir lo cazado por algo o
    queremos extraer ese algo (eso es algo que se hace muchas veces al
    usar regexps).
  - Por ejemplo:

    ```js
    'madre madre mía'.replace(/ma.*e/, 'X');
      // 'X mía' (hambriento)
    'madre madre mía'.replace(/ma.*?e/, 'X');
      // 'X madre mía' (conformista)
    ```

- `[COSAS]`
  - Poner una serie de caracters entre corchetes, funciona como el
    "." (solo caza un carácter), pero restringiendo a que no valga
    cualquiera, sino solo uno de entre los que se indiquemos en
    concreto.
  - Ej.: `ho[lj]a` encontraría `hoja` y `hola`, pero no `hoLa` ni `hopa`
    (ni por supuesto `hoa` ni `horca`).
  - Ej.: `[hH]ola` encontraría `hola` y `Hola`.
  - Importante: [pie] no hace matcha a "pie", sino **un solo carácter**
    que sea una 'p' o bien una 'i' o bien una 'e'.
- `-`
  - Dentro de `[]`, se pueden especificar con un guión rangos
    contiguos de caracteres, según el orden de "ascii estándar" (y
    posiblemente más allá, siguiendo el orden de unicode points).
  - Ej.: `[0-9]` es un dígito decimal.
  - Ej.: `[m-s]` es un único carácter entre la m y la s minúsculas del
    alfabeto ascii estándar.
  - Ej.: `[m-sM-S]` es lo mismo pero sin importar mayúsculas.
  - Nota: las letras acentuadas y la ñ no caen dentro de los rangos.
    Puedes añadirlas "a mano" al rango para que también las cace:
    - Ej.: `[m-sñóò]`
    - Eso cubre español/castellano/catalán/valenciano. Pero si queremos
      ser más universales hay muchas variantes acentuadas de cada letra
      (respecto a la "o": "ô", "ö", ...).
  - Nota: fuera de `[]` el `-` no tiene metasignificado.
- `[^COSAS]`
  - El `^` antes de los caracteres entre corchetes indica negar todo lo
    que se ponga ahí (complementario).
  - Ej.: `[^azAZ]` es un único carácter que no sea a ni z may/minus.
    Vale cualquier otra letra o número o símbolo... o espacio o retorno
    de línea.
  - Ej.: `[^a-z.0-9$]` es un único carácter que no sea letra minúscula
    (ascii estándar), ni punto literal, ni dígito decimal, ni dólar.
  - Notemos que entre corchetes, los caracteres no tienen la misma
    función especial que tienen fuera (el `^` tiene una función especial
    distinta, el `$` y el '.' no tienen función especial, el `-` tiene
    una función especial que no tiene fuera).
- `[^]`
  - Es una manera (un poco hacker, pero muy útil) de decir cualquier
    carácter, incluyendo retornos de línea (recordemos que '.' no los
    incluía).
  - Se puede hacer de una manera más fácil de entender pero más larga
    usando usando una pareja complementaria de "clases de caracteres"
    (abordaremos más abajo lo que son). Podría ser por ejemplo:

    `[\w\W]`.

- `\` delante de un carácter especial
  - Escapa su significado.
  - Ej.:
    - `\.` busca un punto literalmente.
    - `\.doc$` busca literalmente que acabe en `.doc` (en vez de pillar
      algo que acabe con cualquier carácter seguido de "doc").
    - `\^hola\$` busca literalmente que contengan en cualquier lado
      `^hola$`.
  - Aplica delante de los especiales vistos y de otros que vamos a ver:
    `.^$[](){}*?+|`
  - Es inocuo delante de otros símbolos cuando no son caracteres
    especiales de regrexpr.
    - P.ej. `\#` es como `#`, `\@` es como `@`, ...
    - Así que suele ser bastante inocuo "escapar de más" los símbolos
      "por si acaso" (si uno no está claro de que tengan metasignifcado
      en cierto contexto).
      - OJO: **no escapes de más cuando son letras**.
        - Algunas letras sí que tienen significado con `\` delante
          (ahora lo veremos), y no es evidente saber (o tener presente)
          cuales.
  - OJO: si estamos dentro de `[]`.
    - Los caracteres especiales ahí cambian su significado especial.
    - Muchos lo pierden totalmente, dejando de ser especiales (por
      ejemplo `.` o `$`).
      - Ejemplo: `[a.$]` se refiere literalmente a "un solo caracter
        que sea una letra a, o un punto, o un dolar".
    - Otros lo cambian (por ejemplo `^` que esté al inicio).
    - Otros lo ganan (por ejemplo `-` que no esté al inicio o al final).
    - Los que tienen significado especial en ese contexto, se pueden escapar
      ahí para que dejen de tenerlo.
      - Ejemplo: `[\^\-~]`, evita que `^` niegue, y una vez hecho eso,
        evita que `-` defina rango ahora que está entre dos.
      - También se pueden poner en posición donde no tienen
        metasignificado (`^` no al inicio, `-` no en medio), y te
        ahorras escaparlos: `[-^~]`.
      - Y también se pueden escapar de más cuando no hace falta:
        `[\-\^\~\.\$]` es como `[-^~.$]`.
- `\` delante de ciertas letras
  - Delante de ciertas letras, el escape las escapa de su significado
    normal (que es "ser literalmente ellas"), y les da un significado
    especial.
  - Hay dos cosas de este estilo "heredadas" de los string literals (los
    de las comillas de los tres tipos):
    - [String special characters](https://javascript.info/string#special-characters):
      - Son cosas como `\n` (retorno de línea), `\t` (tabulador), ...
    - [Especificación de carácter con su código Unicode](https://javascript.info/unicode):
      - `\xXX` (2 hexas)
        - Ejemplo `\x7A` (letra "z")
        - Cubre solo los 256 primeros de Unicode (ASCII estándar y
          extendido occidental).
      - `\uXXXX` (4 hexas)
        - Ejemplo `\u007A` (letra "z"), `\u00D7` (símbolo multiplicar "×").
        - Cubre el BMP de Unicode (la mayoría de los caracteres de uso
          normal, los típicos cubiertos por UTF-16).
      - `\u{X..XXXXXX}` (1 a 6 hexas)
          - Permite representarlos todos, y ahorrarse completar con
            ceros si uno quiere.
          - Ejemplo `\u{A}` (retorno de línea, como `\x0A` o `\u000A` o
            `\n`: es la posición 10 en decimal en la tabla ASCII).
          - Ejemplo `\u{00000A}` (ese mismo retorno de línea, completado
            con más dígitos).
    - Estas dos cosas (caracteres especiales y especificación por código
      en hexadecimal): si en vez de en un string literal, las usamos
      dentro de una regexpr literal (de las de `/REGEXP/`), también
      tienen ese metasignificado:
      - Ejemplo: una regexp JS literal `/\n\x7A\u007A/` busca un retorno
        de línea seguido de dos letras "z".
      - Excepción: la notación `\u{X..XXXXXX}` en regexp no tiene ese
        significado, a menos que usemos el flag "u" o el "v" que veremos
        más adelante.
  - **Además** de esas letras que aplican solo en string literals, hay
    otras letras que tras un `\` toman significado. En este caso,
    **solo** en regexpr, no en string literals.
  - La mayoría de estas extra, son para representar un solo carácter que
    esté en cierta "**clase de carácter**", ahorrando tener que poner
    `[]` con rangos y/o casuísticas.
    - Ej.:
      - `\w` caza un alfanumérico ASCII estándar o guión bajo. Es
        equivalente más legible a `[A-Za-z0-9_]`.
        - OJO: no caza acentuadas.
        - `\W` es el complementario de lo anterior (los que **no** sean
          eso).
      - `\s` caza un espacio o similar (nbsp, tabulador, retorno de
        línea, ...).
        - `\S` el complementario a lo anterior.
      - `\p{CLASE_DE_CARACTER_UNICODE}`
        - Se expresan muchos tipos de rangos o clases de caracteres.
        - `\P{CLASE_DE_CARACTER_UNICODE} para el complementario.
        - Pero solo tienen ese metasignificado si se activa el flag "u"
          o "v" (lo veremos más adelante).
      - `\d` caza un dígito decimal. Como `[0-9]`.
      - Hay alguna otra.
  - Nota:
    - Se puede usar todo lo anterior en regrexpr dentro de `[]`, no
      pierde ahí su metasignificado. Ejemplos:
      - Podemos buscar retorno de línea o espacio con `[\n ]`
        o con `[\x0A ]`
      - Podemos añadir al alfanumérico ASCII estándar `\w` las
        letras acentuadas españolas minúsculas usando `[\wáéíóúüñ]`.
  - `\b` y `\B` (word boundary)
    - `\b` es como el ^ y el $, pero para indicar que el lugar donde
      lo pongamos tiene que ser inicio o final de palabra (según si lo
      pones delante o detrás).
    - "Palabra" se define como conjunto compacto de caracteres de
      palabra.
    - Se considera un carácter de palabra a: alfanumérico ASCII
      **estándar** o bien "_" (guión bajo).
      - Ejemplos de una palabra: "hola", "H3Akd_3" "_uno_y_dos_".
      - Ejemplos de dos palabras (con cosas en medio): "uno dos",
        "uno\tdos", "uno,dos", "uno, dos", "uno-dos", "uno/dos"...
    - `\B` es para especificar que el lugar donde pongamos eso
      no puede ser inicio o final de palabra.
    - OJO: al igual que pasa con el `^` y el `$`, los de word boundary
      `\b` y `\B` no "consumen caracteres": solo expresan un "ancla"
      (una restricción de posición). Esto es distinto a los otros
      `\LETRA` que hemos visto, que típicamente están respresentando
      cada uno un carácter.
    - Ejemplos de `\b` y `\B`:
      - En este texto:

        `Osea, los gatos, me parece, son guays. Yes!`

        - Cazar las "s" que acaben palabra:
          - Con `s\b` cazaría todas las "s" de ese texto menos la de
            "Osea" y la de "son".
        - Cazar las "s" que empiecen palabra:
          - Con `\bs` cazaría solo la "s" de "son".
        - Cazar las "s" que estén dentro de una palabra:
          - Con `\Bs\B` cazaría solo la "s" de "Osea".
        - Cazar las "s" que no acaben palabra:
          - Con 's\B' cazaría las "s" de "Osea" y de "son".
        - Cazar las "s" que no empiecen palabra:
          - Con '\Bs' cazaría todas las "s" menos "son".
        - Cazar las "s" que sean una palabra entera sin nada más:
          - Lo haría con '\bs\b'. En este texto, no cazaría nada.
    - Sin usar `\b` o `\B`, lograr esas cosas de manera robusta puede
      complicar muchísimo la regexpr.
    - FALTA: ¿Se puede hacer algo para que funcione esto cuando hay
      letras acentuadas? (sin tener que pasar por normalizarlas a
      quitarles el acento).
- `\\`
  - Para especificar literalmente una antibarra `\`.
  - Hay que escaparla así (doblándola una vez) en todos los contextos:
    - Cuando queremos ponerla en una string literal:
      - Ej. `'C:\\Users'`, `"C:\\Users"`, \``C:\\Users`\`.
      - OJO: en la consola del navegador (no la de node), cuando nos
        muestran strings con `\`, nos las muestran dobladas o escapadas,
        pero representan una sola.
    - Cuando queremos ponerla en una regexpr literal:
      - Ej. `/C:\\Users/`
      - Incluso si está dentro de `[]`:
        - Ej. `/[|\\]/` (un caracter que sea o barra vertical o antibarra).
    - Nota: el '/' no se tiene porqué escapar en strings literals, pero
      sí en regexpr literals.
      - Ej.: `/^\/home$/` para buscar que sea exactamente `/home` sin
        nada delante ni detrás.
- `*` tras algo
  - Lo hemos visto en el caso concreto super habitual del comodín
    general hambriento (_greedy_) "`.*`".
    - "Cero o más veces lo anterior".
  - Se tiene que entender en general como un modificador de lo que tiene
    antes: cero o más repeticiones de ese caracter que tenga delante.
  - Ej.: `ma*dre` caza `madre` y `maadre` y `maaaaaadre` e incluso
    `mdre`, pero ni `maidre` ni `padre`.
  - Ej.: `m[ao]*dre` caza `mdre`, `madre`, `maaaaadre`, `modre`,
    `mooodre`, `moaoooaaadre`, ...
  - Ej.: `m[\w]*dre` caza `mdre`, `mieidre`, `mu3dre` y
    `madremadremadre` (en este caso, entero, porque el `*` es
    hambriento por omisión). Pero tiene que haber una "m",
    letras/números/guiones bajos, y luego un "dre": `mi padre` no
    será cazado (ese espacio "rompe" este match).
- `+` tras algo
  - Es como el `*`, pero lo anterior tiene que estar al menos una vez.
    - "Uno o más veces lo anterior".
  - Ej.: `ma+dre` caza `madre` y `maadre` y `maaaaaadre`, pero no
    `mdre`, (ni `maidre` ni `padre`).
  - Ej.: `m.+dre` caza `madre` y `midre` y `maeioudre` y `m3 #dre`, pero
    no `mdre`.
- `?` tras algo
  - Generalmente, indica que lo anterior esté una vez (máximo) o que no
    esté.
    - "Una o ninguna vez lo anterior".
  - Ej.: `ma?dre` caza `madre` y `mdre`, pero no `maadre` ni `midre`.
  - Ver más abajo si lo anterior es un especificador de repeticiones:
    cobra otro sentido en ese contexto.
- `{NUMERO}` o `{NUMERO,}` o `{NUMERO1,NUMERO2}`, tras algo
  - Indica el número exacto de repeticiones o el rango (incluido) de
    repeticiones.
    - "Tantas veces lo anterior".
  - El rango aquí se especifica con ',' y no con '-'.
  - Ej.: `m[ia]{2}dre` caza `maadre`, `miidre`, `maidre`, `miadre`, pero
    no `madre` ni `midre` ni `mdre`, ni `maaadre`, ...
  - Ej.: `ma{0,1}dre` es equivalente a `ma?dre` (de cero a una veces).
  - Ej.: `ma{1,}dre` es equivalente a `ma+dre` (de una a infinitas veces).

- `?` tras un especificador de repeticiones
  - Los especificadores de repeticiones (`*`, `+`, `?` y `{}`) son por
    omisión hambrientos (_greedy_): cazarán lo máximo que puedan que lo
    cumpla (más largo).
  - Con un `?` detrás, se les hace "conformistas" (_lazy_): se quedan
    con lo primero -más corto- que cumpla el cierre.
  - Lo hemos visto ya para el caso del comodín general, hacerlo
    conformista: `.*?`.
  - Ej.: `ma.*re` es hambriento: en el caso de `madremadremadre` caza
    todo. Se le puede hacer no hambriento con `?` después del `*`,
    `ma.*?e` y cazaría solo el primer "madre".
  - OJO: las regexps "no vuelven atrás":
    - El conformista no asegura que sea lo más corto que contenga el
      inicio y el fin marcados.
    - Ej.: `ini.*?fin` aplicado a `blah ini ini cosas fin fin blah`,
      caza `ini ini cosas fin`: encuentra un ini, tira para adelante
      (incluyendo más posibles ini, eso le da igual, no es lo que está
      buscando ya en ese momento) y se planta en el primer fin. Él es
      conformista (vago): en cuanto encuentra algo que le vale, se
      planta, y no hace más trabajo. No lo intenta mejorar para hacerlo
      más corto y dejar lo más corto que lo cumple (que sería en esta
      caso `ini cosas fin`). Su algoritmo de búsqueda "no vuelve atrás".
  - Pero el `? ` no se limita a modificar `.*`. Puede modificar otras
    cosas (que no sean ni `.` lo repetido, ni `*` el repetidor). Por
    ejemplo, un regex que busca, entre dos "a"'s, una serie de uno
    o más dígitos o "a"'s, podría ser hambriento o conformista:

    ```js
    'a123a45a'.replace(/a[0-9a]+a/, 'X'); // 'X' : hambriento
    'a123a45a'.replace(/a[0-9a]+?a/, 'X'); // 'X45a' : conformista
    ```

- `[^]*` y `[^]*?`
  - Comodín multilínea, "habriento" y  "conformista".
    hambriento).
  - Ej.: `hola[^]*?adiós` busca (conformistamente) que tenga "hola"
    hasta el siguiente "adiós", aunque estén en líneas distintas.

- `|`
  - Permite separar alternativas.
  - Ej.: `gato|perro` busca algo que contenga "gato" o "perro".
- `()`
  - Se pueden agrupar cosas con paréntesis. Vemos ejemplos de casos de
    uso:
  - Marcar una alternativa rodeada de partes comunes:
    `COMUN1(A|B|C)COMUN2`.  COMUN1 y COMUN2 no tienen porqué ser strings
    "normales", pueden ser regexps.
  - Especificar repeticion de algo que no se limite a modificar un único
    caracter anterior:

    `(ALGO)+`, `(ALGO)?`, `(ALGO){3}`, ...

    ALGO no tiene porqué ser string "normal", puede ser regexp.

  - Solo "marcar zonas" del match para luego poderlas usar en una
    substitución por ejemplo de un `str.replace()`. A este caso de uso
    se le llama "capturing groups".
    - En una substitución, `$1` se expande a lo que se haya hecho match
      en la primera zona marcada entre paréntesis:

      `'--Pérez, Juan--'.replace(/--.*, (.*)--/, 'Hola, $1:')`

      daría:

      `Hola, Juan:`

    - Si se marcan varias zonas, se las referencia por $1, $2, $3, ...:

      `'Pérez, Juan'.replace(/(.*), (.*)/, '$2 $1')`

      daría:

      `Juan Pérez`

- Combinaciones de todo lo anterior (y de lo que no hemos visto)
  hacen todo un lenguaje, muy expresivo: con unos pocos caracteres
  especiales que tienen mucho significado, se especifica mucho, con
  mucha flexibilidad.

## Métodos JS que usan regexpr

### str.replace()

- Lo hemos abordado ya en la introducción y este documento.
- `str.replace()` reemplaza los matches del primer parámetro con el
  segundo.
  - El primer parámetro puede ser un string literal o un regexpr.
  - El segundo parámetro es un string literal como tipo de dato, pero se
    interpretan cosas en él cuando usamos ciertas regrexprs (inserción
    de matches usando `$1`, `$2`, ...).
- Nota: `str.replaceAll()`
  - Como alternativa a `str.replace()` con flag "g", tenemos
    `str.replaceAll()`, que reemplaza a todas.
  - Es relativamente reciente (ojo a cobertura de navegadores).
  - Si vamos a usar regexp's no aporta nada (más bien molesta): obliga a
    ponerle explícito el flag "g" de todas formas.
  - Su utilidad es que, al igual que `str.replace()`, acepta también
    un primer parámetro que sea string fijo (no una regexp): permite
    por tanto reemplazar todas sus ocurrencias sin necesidad de pasar a
    usar regexps (y por tanto sin necesidad de preocuparnos en escapar
    nada cuando lo que queramos sea reemplazar cosas literalmente).
  - Desgraciadamente: no hay un `str.replaceInsensitive()` o un
    `str.replaceInsensitiveAll()` para algo parecido respecto al flag
    "i". Case insensitiveness te "arrastra" a usar regexpr, con lo bueno
    y con lo malo.

### str.search() y re.test()

- `str.search()` es como un `str.indexOf()`, pero que usa una regexp en
  vez de un string literal (y **no** permite un string literal).
  - Devuelve la posición del primer match, y -1 si no lo encuentra.
- Ejemplos:

  ```js
  'Hola, ola'.search(/l[ao]/); // 2
  'Hola, ola'.search(/l[ao]/) !== -1? 'sí' : 'no' // "sí"
  ```

- No hay un método de string con regexpr que sea equivalente
  a `str.includes()`: algo que dé directamente un booleano de si está o
  no.
- Para lo anterior, se usa o bien lo que hemos visto (`str.search()`
  testeado con `-1`), o bien de esta otra manera, con un método
  que tienen las propias regexpr, `re.test()`:

  ```js
  // Si solo me interesa saber si hace match o no:
  'patata'.search(/t.*a/) !== -1 // true (en este caso)

  // Equivale a:
  /t.*a/.test('patata') // true (en este caso)

  // Vemos que se ha "invertido", pq es un método de la regexp y no del
  // string.
  ```

- Ojo: a diferencia de `str.indexOf()`, a `str.search()` no se le puede
  pasar un offset (posición) desde la que empezar. Solo nos encuentra la
  posición del primero. Alternativas:
  - Apañarse y hacerlo a mano con manipulación de strings.
  - Usar `re.test()` y la propiedad de una RegExpr llamada
    [`lastIndex`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex),
    que se puede leer (saber posición del match) y se puede escribir
    (para forzar empezar desde ahí). Con eso, `re.test()` se puede usar
    para iterar matches.
  - El recientemenete añadido `str.matchAll()` (ver más abajo) sí que
    nos da las posiciones de todos (aparte de extraerlos).

### str.match()

- `str.match()`: permite extraer todo lo que haya hecho match. Para
  obtenerlos tal cual, o para tal vez hacer luego un procesado sobre
  lo extraido. Es como un "extractor".
- Devuelve un array de lo que ha hecho match:
  - Si nada hace match, devuelve null.
  - Si algo hace match:
    - Si no usé flag "g", a lo sumo tendrá un elemento el array.
    - Si usé flag "g", tendrá uno o más elementos, de todo lo que haya
      hecho match.
- Ejemplo:

  ```js
  'Hola, hojas. Decídme la hora.'.match(/ho.as?/);
    // [ "hojas" ]
  'Hola, hojas. Decídme la hora.'.match(/ho.as?/gi);
    // [ "Hola", "hojas", "hora" ]
  'Hola, ...'.match(/^hola/);
    // null
  ```

- Nota avanzada: capturing groups:
  - Vimos que dentro de la regexpr pueden haber capturing groups:
    subpartes dentro de la regexpr marcadas entre paréntesis.
  - `str.match()` me permite extraer también por separado del match
    entero, lo matcheado por los capturing groups.
  - Pero solo cuando no usamos flag "g", es decir, solo para un primer
    match.
  - Lo hace metiendo en el array de salida, tras el primer elemento que
    es el primer match entero, los matches de los capturing groups que
    hayamos marcado.
  - Hay una más reciente `str.matchAll()` que permite obtener toda la
    información para todos los matches, y no solo para el primero:
    devuelve un iterable, que es un objeto como un array de arrays.
    Cada elemento del iterable contiene la información de cada uno
    de los matches. Esa información es a su vez un array que tiene como
    primer elemento el match entero, y siguientes elementos los matches
    de los capturing groups. Y ese array tiene una propiedad `index` que
    da la posición del match en el string original.
  - Más info, con ejemplos, de
    [`str.match()` vs. `str.matchAll()`](https://blog.tildeloop.com/posts/javascript-the-difference-between-match-and-matchall)
  - Si no vamos a usar capturing groups y/o no requerimos las posiciones
    de los matches, lo más fácil (y compatible) es usar el
    `str.match()`, y se hace en ese caso de la manera descrita antes de
    esta nota avanzada.

### `str.split()`

- Ya conocemos `str.split()` para trocear un string con un separador,
  metiendo en un array los trozos.
- Símplemente: aparte de un string fijo como separador a buscar, permite
  poner una regexp, que permite hacer (fácilmente) spliteados más
  inteligentes.
- Ej.:

  ```js
  'a,b, c,   d   ,e'.split(','); // [ "a", "b", " c", "   d   ", "e" ]
  'a,b, c,   d   ,e'.split(/ *, */); // [ "a", "b", "c", "d", "e" ]
  'a;b;;c:d e'.split(/[;:, ]/); // [ "a", "b", "", "c", "d", "e" ]
  'a;b;;c:d e'.split(/[;:, ]*/); // [ "a", "b", "c", "d", "e" ]
  ```

- Frente al `str.match()` que es un extractor donde la regexpr indica
  qué cazar para extraerlo, en `str.split()` la regexpr indica qué cazar
  "para no extraerlo a eso", sino a todo lo que no sea eso.

- Nota: OJO a pretender procesar un CSV con `str.split()`:
  - Un CSV que use coma como separador permite usar comas no-separador
    están dentro de un string (escapado en quotes).
  - Sin embargo, el split no es tan listo:

    ```js
    '3,"Hello, world!",4'.split(',') // No da lo que queremos
    ```
  - Y no quieres meterte en una regexp que cubra lo anterior.
  - Solo sirve un `str.split()` si tenemos muy controlado qué CSV
    concreto es (quién lo ha generado) y sabemos que en ese caso
    concreto no pueden pasar cosas que no nos convengan a nuestro
    separador sencillo.
  - Si eso no está asegurado, enseguida vale la pena usar una 3rd party
    library especializada en parsear CSV (no hacer de aprendices de
    brujo). Por ejemplo, le preguntamos a Google "parse csv in js", y a
    ver qué sugiere.

## Constructor RegExpr

- A menudo nos apañamos con la notación literal.
- Pero si queremos "construir" una regexpr, tenemos un constructor
  para ello: la clase `RegExp`.
- En ese constructor se indica como primer parámetro una string
  (y sin las barras) para que se interprete como regexpr:

  ```js
  re = new RegExp('^ola');
  // Equivale a:
  // re=/^ola/;

  'ola, ola'.replace(re, 'X'); // 'X, ola' : lo encuentra
  'ola, ola'.replace('^ola', 'X'); // 'ola, ola' : no: no está en constructor
  ```

- OJO: en el constructor dentro de la string no se ponen las barras `/`.

  ```js
  re = new RegExp('^ola'); // Sí.
  re = new RegExp(/^ola/); // También: acepta una regexp literal, si quieres
  re = new RegExp('/^ola/'); // ¡NO!
  ```

- Los flags se ponen opcionalmente, como segundo parámetro. Ejemplo:

  ```js
  re = new RegExp('ola', 'gi');
  // Equivale a:
  // re = /ola/gi;

  'OLA, OLA'.replace(re, 'X'); // 'X, X' : todos, case insensitive
  ```

- Podemos querer usar constructor por ejemplo si queremos construir
  la regexpr, hacerla que varíe (porque con una literal... tiene que
  ser fija).

  ```js
  creaRe = txt => new RegExp(txt+'sa', 'gi');

  re = creaRe('e'); // Equivale a: re = /esa/gi
  'mesa, PESA, rosa, CoSa'.replace(re, 'X'); // 'mX, PX, rosa, CoSa'
  re = creaRe('co'); // Equivale a: re = /cosa/gi
  'mesa, PESA, rosa, CoSa'.replace(re, 'X'); // 'mesa, PESA, rosa, X'
  ```

- OJO: una cosa es constuir nosotros flexiblemente y de manera
  controlada, y otra muy distinta abrir la entrada a un usuario
  (usuario final humano en un UI o usuario programador de una API
  abierta que hagamos).
  - Ejemplo:

    ```js
    creaRe = txt => new RegExp(txt+'sa', 'gi');

    txt = prompt('¿Texto?');
    re = creaRe(txt);
    'mesa, PESA, rosa, CoSa'.replace(re, 'X');
    ```

  - Piénsate mucho antes de hacer algo así.
    - Para empezar: el usuario podría no saber de regexprs (o no
      saber que construyes regexprs) y estar metiendo en el texto
      caracteres especiales que espera que se busquen literalmente.
    - Y sobre todo, como pasa en general cuando "abres" a usuario algo
      que se usa en el contexto de un lenguaje de programación, puedes
      tener problemas de seguridad: exploits, injections, etc
      ([exploits of a Mom, de xkcd](https://m.xkcd.com/327/)).
    - En este caso, existen por ejemplo
      [ataques de DDoS por regexpr (en OWASP)](https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS).
  - Pero por otro lado, en JS las RegExpr son muy tentadoras.
    - Por ejemplo para permitir búsquedas y/o sustituciones case
      insensitive al usuario.
    - A veces se puede rodear y hacer de otras maneras sin usar
      regexprs (ej. normalizando poniendo todo en minúsculas antes de
      buscar).
    - A veces no se puede lo anterior para lo que necesitamos. Si vas a
      usar regexpr, asegúrate en ese caso de sanitizar antes de usar.
      - O bien limpiar antes de usar todo lo no alfanumérico (fácil
        cuando sabes usar regexpr: usando tú una sustitución con
        regexpr sobre esa entrada, antes de construir a partir
        de ella la regrexpr a usar).
      - O bien escapar antes de usar: escapar todo lo que pueda tener
        metasignificado en una regexpr. Este caso es bastante más
        ambicioso, y puede ser conveniente buscar una 3rd party library
        establecida y contrastada que permita hacer eso.

## Flags "u" y "v" de regexpr

- El modificador "u" indica, entre otras cosas que se soporte
  especificar rangos de Unicode usando "palabras" (bastante reciente...
  soporte navegadores: mayoría, salvo IE).
- En un caso de uso concreto, nos viene fenomenal para cazar letras
  "acento insensitive" de una manera no farragosa.
- Al activarlo, entre otras cosas permite que se especifiquen rangos con
  `\p{NOMBRE_DE_RANGO}`.
- Ejemplo: usando `\p{L}` que es para clase de carácter "letra Unicode":

  `'eres moñas'.replace(/ \p{L}+/u, 'X'); // eresX`

  Mientras que

  `'eres moñas'.replace(/ \w+/, 'X') // eresXñas`

  porque las eñes no le gustan a `\w` como letras.
- Ojo: no es compatible hacia atrás porque antes la `\p` no tenía
  significado especial y poner `\p` era como `p`. Por eso se tiene que
  especificar el flag para que se use este nuevo comportamiento.
- Otro ejemplo de no compatibilidad hacia atrás:
  - Ya comentamos otro efecto del flag "u": la notación `\u{X..XXXXXX}`
    funciona en strings literales pero para que lo haga también en
    regexpr literales, se ha de activar el flag "u".
    - Vimos que las notaciones `\uXXXX` y `\xXX` no requieren activar
      este flag, y funcionan en strings y en regexprs.
  - Ejemplo de la rotura:
    - `/\u{61}/u` con el flag "u" activo, caza una "a" , solo que la
      hemos representado con su code point.
    - Pero sin el flag "u", `/\u{61}/`, esa "u" escapada no tiene detrás
      cuatro dígitos, luego es una "u" normal, y escapar una "u" normal
      es poner una "u" normal. Así que esa regexpr es equivalente a
      `/u{61}/`, es decir: una repetición de 61 letras "u".
- Para ver qué se puede meter dentro de `\p{}`, ver las distintas
  [categorías generales de Unicode](https://unicode.org/reports/tr18/#General_Category_Property)
  que se pueden usar aparte de la "L" para letras. P.ej. "Lu" para
  mayúsculas, "Ll" para minúsculas...
- Si usamos `\P{}` mayúscula en vez de `\p{}` minúscula es lo contrario
  (es decir "lo que no sea lo que ponemos entre llaves").
- También se pueden especificar categorías unicode (ej. la categoría de
  caracteres occidentales, la categoría de los emojis, ...).
- Nota: combinación de caracteres en unicode
  - Lo cierto es que es aún más complicado. En Unicode, una `á` puede
    estar codificada como ese carácter único o como la combinación del
    caracter `a` y del carácter especial tipo "combining mark" `´`
    (`U+0300`).
  - El `\p{L}` que hemos visto caza letras, pero si está el acento
    separado en un combining mark, ese no lo caza.
  - Se pueden cazar esos acentos modificadores con `\p{Diacritic}`.
  - En todo caso, esto sofistica las expresiones regulares que vayamos a
    usar si queremos que sean robustas a todo tipo de representación de
    letras acentuadas...
  - Una estrategia habitual es
    [normalizar con `str.normalize()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize)
    antes de procesar con regexp. Elegimos una de las dos maneras, pero
    todos igual. Así nuestra regexpr no tiene que contemplar ambas
    posibilidades en todos los casos, solo una que ya es bastante.
  - A veces, si nos lo podemos permitir en el caso de uso, normalizamos
    a separar, y filtramos los diacríticos para quitar todos los acentos
    y trabajar con eso.

- Nuevo flag "v":
  - Por si todo lo anterior nos aburre por lo sencillo que es, hay aún
    un flag más reciente aún que "u", que es "v" (siguiente letra en el
    alfabeto), y que es una mejora del flag "u" (permite especificar más
    cosas), pero con una sintaxis no "totalmente" compatible hacia atrás
    con "u" (aunque bastante), y tuvieron que por eso cambiar la letra.

- Rollo, pero inevitable:
  - Con toda esta dificultad, tienta mucho "pasar" de las letras con
    acentos... pero en una aplicación que trate texto por ejemplo en
    español, no es algo que nos debamos (podamos) permitir.
  - Aquí hemos visto que no es fácil hacerlo fácil, robusto y genérico,
    pero hemos dado indicaciones de cómo hacer las cosas como poco para
    ciertos idiomas concretos conocidos.

## Warnings

### Ambigüedad: dialectos y versiones

- Las expresiones regulares son todo un lenguaje en sí como hemos
  visto. Y hay muchos distintos "dialectos" (con sus variaciones y su
  parte común), y cada dialecto puede tener versiones succesivas (que
  típicamente añaden más cosas con compatibilidad hacia atrás).
- Cuando se ve el término "expresión regular" (o cualquiera de las
  otras maneras de abreviarlas), en muchas ocasiones hay ambigüedad de
  a qué variante se refiere.
- Si el contexto no lo deja muy claro, mejor especificar lo
  explícitamente. Por ej.:
  - "regexp nativa de JS"
  - "regexp nativa de JS ES6+" (sí: en JS las van mejorando, con
  compatibilidad hacia atrás)
  - "regexp del grep original"
  - "regexp extendida de grep"
  - "regexp de Python 3"
  - ...
- No hay que sacar conclusiones precipitadas de que algo que
  funciona en un dialecto funcionará igual en otro (algunas cosas
  comunes sí, otras no).
- Aquí vemos las de JS, que son de las más potentes, pero puede haber
  otras, también potentes con potencia lograda de distinta manera.
- Por ejemplo:
  - El estándar HTML acepta actualmente, para ciertos tipos de
    elemento `<input>` de formulario, un attributo `pattern`:

    `<input type="text" pattern="SOME_PATTERN">`

  - Resulta ser que en "SOME_PATTERN" uno pone una expresión regular
    (que haga que no se acepte esa entrada si no hace match a lo que
    expresemos ahí).
  - Vale, pero, ¿qué dialecto de regexpr exactamente, de todos los
    muchos que hay?
  - Si miramos rápidamente en
    [MDN el atributo "pattern" de HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/pattern),
    como era de esperar (por "afinidad" entre las tecnologías), lo que
    se usa ahí es una regexpr con el dialecto de JS (aunque estemos
    en ese lugar en contexto de HTML, que es otro lenguaje).
  - Vale: eso es el "más o menos" (que ya es muchísimo).
  - Pero si miramos allí en más detalle, nos avisan de que no es una
    regexp normal pelada de JS:
    - Se interpreta ahora como si tuviera el flag "v" activado, y hasta
      cierto año se interpretaba como si tuviera el flag "u" activado
      (parecido pero no igual a "v"). Hay cosas que cambian cuando se
      activa el flag "u".
    - [Y no se le pueden poner otros flags (e.g. "i")](https://stackoverflow.com/questions/5524842/have-html5s-a-inputs-pattern-attribute-ignore-case).
    - ¿Necesitas otros flags? Pues toca usar JS y no plain-HTML.
- Otro ejemplo:
  - En ciertas aplicaciones (instaladas o aplicaciones Web), el
    desarrollador puede darnos la posibilidad de usar regexprs en
    búsquedas... Pero si no especifica más, puede ser cualquier
    dialecto. Siempre podemos hacer pruebas minimalistas para ver qué
    le gusta y qué no, pero viene mejor enterarse de qué ha utilizado
    exactamente para no ir a ciegas.
  - Por ejemplo, VScode permite activar regexpr en las búsquedas.
  - Intuitivamente, en este caso serán de tipo JS, puesto que VScode
    está desarrollado él mismo en JS... Y así es.
  - Menos menos evidente es que al parecer tiene activado el flag "u" en
    las búsquedas (aparte del más evidente "g" que hace que busque todas
    las ocurrencias, y el "i" por omisión). Eso hace que soporte cosas
    que no soportaría si no lo tuviera activado.

### Falsos positivos, falsos negativos

- Como en todos los lenguajes de este estilo (digamos de búsqueda o de
  "query"), se tiene la problemática de que nosotros creamos la regexp
  para intentar cazar ciertas cosas, pero luego cuando se la aplicamos a
  texto real, podemos tener "falsos positivos" (hace match también a
  algo que realmente no queríamos inicialmente) y "falsos negativos" (se
  le ha escapado algo que queríamos).
- Es a menudo un equilibrio entre ambas cosas y también la complejidad
  de regexp que estás dispuesto a implementar. Y a menudo, texto que no
  habíamos pensado y que de hecho se puede dar produce en nuestro código
  falsos positivos o negativos, y nos toca corregir el bug modificando
  la regexp, y con cuidado de no regresionar.
- Como siempre, y aquí si acaso más, una buena batería de pruebas
  unitarias de regresión puede ser muy conveniente.

### No las abuses

- Warning: Cuando aprendes regexps, es tentador usarlas para parsear de
  manera desatendida HTML/XML/URL's/JSON/YAML/CSV y otros lenguajes.
- Pero **no** es una buena práctica: son lenguajes demasiado complejos
  en su caso genérico. Lo hemos visto en el caso sencillo del CSV... los
  otros lenguajes mencionados, son mucho más complicados aún.
- En esos casos, mejor usar librerías de parseado específicas.
- Sin embargo:
  - Como acción rápida e interactiva (atendida) en la que uno va a
    validar visualmente lo "encontrado", pueden venir muy bien.
  - Y también para casos sencillitos y/o entornos que estén
    suficientemente controlados en cuanto a la generación de lo que se
    va a parsear (se sabe exactamente cómo se genera).
  - Muchos otros desarrolladores van a usarlas (y a veces abusarlas):
    como poco hay que saber entenderlas para poder leer código ajeno...
    O empezar ese viaje al menos. En ello estamos.

### Difícil leerlas

- Son un lenguaje muy expresivo (se dice mucho con muy pocos
  caracteres).
- Cuando dejan de ser triviales (y dejan de serlo muy rápido), no os
  extrañe que a veces pueden costar bastante menos de escribir que de
  leer... Incluido de leer (entender) un tiempo después lo que uno mismo
  ha escrito.
- Cuando uses una regexp que no sea trivial, es muy pertinente añadir
  comentario explicitando la intención (lo que se busca, o más detalle
  incluso explicando cómo se busca). O incluso explicándose uno en
  el comentario con un ejemplo. En el caso de regexprs, suele faltar
  comentarios/explicaciones mucho más a menudo que que sobren.

### Ataques

- Hemos comentado que si abres al usuario la regexpr que vas a usar,
  puedes tener problemas de exploits o de DDoS.
- Pero el ataque de DDoS no se limita solo a cuando abres la regexpr
  al usuario. Tu propia regexpr (aunque sea fija por ti) puede ser
  susceptible de ser abusada cuando hace ciertas cosas si el usuario
  puede controlar el texto sobre el que vas a aplicarla. Ver el
  artículo en OWASP para más detalles.

## Practicar y más info

- Para aprender/practicar viendo qué caza una regexpr se puede usar
  código de replace como los ejemplos que he mostrado (en la consola
  directamente, o en un playground) o haciendo búsquedas con "regexp"
  activado en VScode, comprobando en el texto qué cazan.

- La
  [guía inicial sobre regexps (en MDN Web)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)
  da un overview chuletoso bastante completo. Complementable con la
  [regexps cheatsheet (en MDN Web)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet).
  - Nota MDN en 2023 hizo una mejora sustancial de su documentación
    sobre expresiones regulares, que va mucho más allá de las anteriores
    "megasíntesis".
    [Este post anuncia la mejora](https://developer.mozilla.org/en-US/blog/regular-expressions-reference-updates/)
    y resume lo muy interesante que hay disponible.
- [jsinfo tiene un bloque entero sobre regexprs](https://javascript.info/regular-expressions)
  al final muy completo y bien explicado.
- Hay muchos recursos más online para aprenderlas o practicarlas. Algún
  ejemplo:
  - [RegexLearn](https://regexlearn.com) con tutoriales interactivos muy
    guiados y progresivos.
  - [Regex101](https://regex101.com/), seleccionando modo ECMAScript,
    porque tiene distintos engines/dialectos de regexp. De hecho, este
    recurso puede ser útil si quieremos comprobar cómo de "universal"
    sea algo de regexprs que estemos usando.
  - [Debuggex](https://www.debuggex.com/)
    - Muestra visualmente la regexp que pongamos (con un diagrama).
    - Facilita el debugging sobre texto que pongamos, para entender porqué
      no funciona (ver el video tutorial para entender cómo).

## Ejercicios

Unos ejercicios muy básicos.

```txt
Con este texto:

A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.

Di las expresiones regulares para hacer match de golpe a todas las cosas
"subrayadas" de cada línea (todas las regexpr tendrán al menos un flag
de match global):

1.
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.
     ---   ---                 ---                    ---
2.
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.
         -------                    ----        ---
3.
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.
-

4.
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.
                                 --          --         --
5.
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.
                                                        --

"Subraya" en el texto lo que cazarán las siguientes expresiones
regulares:

6. /^.*s/
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.

7. /na.*?u/
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.

8. /a.a/i
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.

9. /na.*na/
A Susana y Ana les gustaba la lana. Y el cuero. Y la pana.


Responde también a estas otras cuestiones:

10. Indica una regexpr que haga match en un texto a todas la variantes
    de la palabra "niño" (inicio de frase o no, masculino o femenino,
    plural o singular), pero sin usar '|' para especificar alternativas.

11. Indica una regexpr que haga match a las fechas en formato
    YYYY/MM/DD.

12. Indica otra que haga match a las fechas, ya sean en formato
    YYYY/MM/DD como en formato YYYY/M/D.
```

Responde dentro de un fichero `ejercicios.txt` con contenido inicial lo
anterior, con tus respuestas entre líneas.

## Problema extraeDnis

Realiza lo siguiente dentro de un fichero `extrae-dnis.js`.

Asigna a la variable `dniRegexp`, una regexpr que haga match a un
DNI español, de las distintas maneras que un usuario podría
típicamente meterlo en un campo de formulario o haberlo escrito en
un texto.

Haz una función `extraeDnis()` que acepta un string, y devuelve un
array de strings que contiene los DNI's localizados dentro de ese
string usando la regexpr `dniRegexp`, y normalizados a que sean en
formato: "solo números, seguido pegado de la letra en mayúscula"
(que es la realmente canónica).

No dudes en hacer casuística de pruebas unitarias (si no tienes
margen, que no sean auto corregidas, pero que al menos se estimule
la función con distinta casuística).

## Problema humanCompare

Realiza lo siguiente dentro de un fichero `human-compare.js`.

Do a function `humanCompare(a,b)`:

- Output follows convention suited for an `arr.sort()` callback for
  sorting in increasing order.
- Input:
  - Two strings that represent magnitudes optionally followed
    by a prefix for unit, but not the unit itself.
    - That is:
      - "12GB" (gigabytes) would be represented as "12G" (without
        the B of the particular unit).
      - "23B" (23 bytes) as "23".
      - "32MW" as "32M".
      "32M".
  - Assume decimal separator is Spanish "," and not English ".".
    - That is:
      - "2,5GHz" as "2,5G", and represents two and a half gigas.
  - Accepted prefixes, in increasing size (but be case insensitive):
    k for kilo, M for mega, G for giga, T for tera, P for peta,
    E for exa, Z for Zetta, Y for Yotta.
    - Note: there are recent further additions, but we leave it here.
  - If using this for sorting, do in order that if something is
    unexpected, it is placed at the end. And that between two
    unexpected, the order is mantained.
  - Assume that number has been normalized:
    - The next prefix is used if we reach the needed number (1000 or
      1024 depending if binary or decimal prefix).
    - E.g. in case of decimal prefixes:
      - 2050M has to use for sure the next one "G": 2,05G or 2,050G.
      - 822G **cannot** use the previous one "M": 0,822M would not be
        acceptable.
  - With this:
    - We know for sure that the prefix present is enough for knowing the
      magnitude regarding other possible prefix present.
    - It works for both binary and decimal prefixes.
  - **DON'T use** regular expressions in this solution.

Do a function `humanCompareBits(a,b)`:

It's similar to `humanCompare()` but:

- It is restricted to bit or bytes units.
- The unit is specified in the string.
  - Accept as units:
    - "b" or "bit" or "bits" for bits.
    - "B" or "byte" or "bytes" for bytes.
  - Be case insensitive, except when single letter "b" or "B" is used.
  - Allow for a single space between the magnitude and the unit.
- Examples of acceptable and mixable entries:
  - "2B", "2 B", "2 bytes", "23 b", "23bits", "23Bits",
    "4,2 kB", "4,2 kbytes", "004,200kByte", "83 MBITS", ...
- Normalization is not assured. Possible entries:
  - "0,003kB", "12345678 kbit", ...
- Binary prefix notation (×1024) uses explicit "i"  prefixes.
  - All the previous examples were decimal prefixes (×1000).
  - Possible entries for binary prefixes:
    - "42kiB" (42 kibibytes), "42kib" (42 kibibits),
      "42 GiBytes" (42 gibibytes), ... (for every prefix)
- You **CAN** use regexprs now (and possibly should).

For both functions, do at least some significant unit testing.

## Entrega

El fichero `ejercicios.txt` y los dos ficheros `.js`.

