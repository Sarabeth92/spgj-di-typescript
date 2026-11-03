# 04 · Funciones

## Básicos

### Ejercicio 1 · Declaración, expresión y arrow function

**Explicación.** He creado tres funciones utilizando las distintas formas de declaración: una función tradicional para saludar, una expresión de función para sumar y una arrow function para multiplicar. En las tres he indicado los tipos de los parámetros y del retorno.

**Código**

```typescript
function saludar(nombre: string): string {
  return `Hola, ${nombre}`;
}

const sumar = function (a: number, b: number): number {
  return a + b;
};

const multiplicar = (a: number, b: number): number => a * b;

console.log(saludar("Sara"));
console.log(sumar(5, 3));
console.log(multiplicar(4, 2));
```

**Salida**

```text
Hola, Sara
8
8
```

---

### Ejercicio 2 · Funciones con retorno booleano

**Explicación.** He creado una función que comprueba si una persona es mayor de edad. Devuelve `true` cuando la edad es igual o superior a 18 y `false` en caso contrario. También he dejado comentada una llamada con un `string` para demostrar que TypeScript detecta el error de tipo.

**Código**

```typescript
function esMayorDeEdad(edad: number): boolean {
  return edad >= 18;
}

console.log(esMayorDeEdad(20));
console.log(esMayorDeEdad(15));

// console.log(esMayorDeEdad("20"));
// Error: Argument of type 'string' is not assignable
// to parameter of type 'number'.
```

**Salida**

```text
true
false
```

---

### Ejercicio 3 · Parámetros opcionales

**Explicación.** He planteado la modificación de la función `saludar()` del primer ejercicio para añadir un segundo parámetro opcional `saludo?: string`. He utilizado el operador `??` para mantener `"Hola"` cuando no se proporciona otro saludo.

He dejado la modificación comentada para conservar la función original del ejercicio 1.

**Código**

```typescript
// Añadir un parámetro opcional a saludar.

// Modificamos la función del ejercicio 1:
// function saludar(nombre: string, saludo?: string): string {
//   return `${saludo ?? "Hola"}, ${nombre}`;
// }

// Para ejecutar este ejercicio, sustituir la función
// saludar del ejercicio 1 por la versión anterior.
```

**Salida**

No se genera ninguna salida en este ejercicio porque la modificación de la función está comentada y no se realizan llamadas.

---

### Ejercicio 4 · Parámetros con valores por defecto

**Explicación.** He creado una función que recibe el nombre y el precio de un producto, además de dos parámetros con valores por defecto: `stock = 0` y `activo = true`.

He comprobado que TypeScript infiere los tipos del objeto devuelto a partir de los parámetros y sus valores.

**Código**

```typescript
function crearProducto(
  nombre: string,
  precio: number,
  stock = 0,
  activo = true,
) {
  return { nombre, precio, stock, activo };
}

const producto1 = crearProducto("Teclado", 25);
const producto2 = crearProducto("Ratón", 15, 10, false);

console.log(producto1);
console.log(producto2);

// TypeScript infiere:
// nombre: string
// precio: number
// stock: number
// activo: boolean
```

**Salida**

```text
{ nombre: 'Teclado', precio: 25, stock: 0, activo: true }
{ nombre: 'Ratón', precio: 15, stock: 10, activo: false }
```

---

### Ejercicio 5 · Parámetros rest y promedio

**Explicación.** He utilizado un parámetro rest para recibir cualquier cantidad de notas numéricas. Con `reduce()` sumo todos los valores y divido el resultado entre el número de notas.

También he comprobado si el array está vacío para devolver `0` y evitar una división entre cero.

**Código**

```typescript
function promedio(...notas: number[]): number {
  if (notas.length === 0) return 0;

  const sumaNotas = notas.reduce((total, nota) => total + nota, 0);
  return sumaNotas / notas.length;
}

console.log(promedio(6, 8, 10));
console.log(promedio());
```

**Salida**

```text
8
0
```

---

## Para pensar

### Ejercicio 6 · Tipos de función y validadores

**Explicación.** He definido un alias `Validador` para representar funciones que reciben un texto y devuelven un booleano.

Después he creado tres validadores: uno comprueba que el texto no esté vacío, otro que contenga `@` y otro que tenga al menos ocho caracteres.

No he necesitado anotar el parámetro `texto` en cada arrow function porque TypeScript lo infiere a partir de `Validador`. Esto se llama tipado contextual.

**Código**

```typescript
type Validador = (texto: string) => boolean;

const noVacio: Validador = (texto) => texto.length > 0;
const esEmail: Validador = (texto) => texto.includes("@");
const longitudMinima: Validador = (texto) => texto.length >= 8;

// No hace falta escribir texto: string en cada función
// porque TypeScript conoce su tipo gracias a Validador.
// Esto se llama tipado contextual.

console.log(noVacio("Hola"));
console.log(esEmail("ana@correo.com"));
console.log(longitudMinima("12345678"));
```

**Salida**

```text
true
true
true
```

---

### Ejercicio 7 · Aplicar varios validadores

**Explicación.** He creado una función que recibe un texto y un array de validadores. He utilizado `every()` para comprobar que todos devuelven `true`.

Si uno de los validadores falla, el resultado es `false`.

**Código**

```typescript
function aplicarTodos(texto: string, validadores: Validador[]): boolean {
  return validadores.every((validador) => validador(texto));
}

console.log(aplicarTodos("ana@correo.com", [noVacio, esEmail, longitudMinima]));

console.log(aplicarTodos("hola", [noVacio, esEmail, longitudMinima]));
```

**Salida**

```text
true
false
```

---

### Ejercicio 8 · Tipos de retorno en callbacks

**Explicación.** He analizado una función que recibe un array de números y un callback que debe transformar cada número en otro número.

La llamada original no compila porque el callback devuelve un `string` al añadir el símbolo `€`. He dejado esa llamada comentada y he utilizado una operación numérica para corregirla sin modificar la firma de `procesar()`.

**Código**

```typescript
function procesar(valores: number[], fn: (n: number) => number): number[] {
  return valores.map(fn);
}

// procesar([1, 2, 3], n => `${n}€`);

// Error: la función callback devuelve un string,
// pero procesar exige que devuelva un number.

console.log(procesar([1, 2, 3], (n) => n * 2));
```

**Salida**

```text
[ 2, 4, 6 ]
```

**Conclusión.** TypeScript comprueba que el valor devuelto por un callback sea compatible con el tipo establecido en la función que lo recibe.

---

### Ejercicio 9 · Closures e interfaces

**Explicación.** He creado una interfaz `Contador` que define dos métodos: `incrementar()` y `valor()`.

La función `crearContador()` devuelve un objeto que cumple esa interfaz. He utilizado una variable local `cuenta` que se conserva entre llamadas gracias a un closure.

**Código**

```typescript
interface Contador {
  incrementar: () => number;
  valor: () => number;
}

function crearContador(inicial = 0): Contador {
  let cuenta = inicial;

  return {
    incrementar: () => ++cuenta,
    valor: () => cuenta,
  };
}

const contador = crearContador(5);

console.log(contador.valor());
console.log(contador.incrementar());
console.log(contador.incrementar());
```

**Salida**

```text
5
6
7
```

**Conclusión.** La función devuelta mantiene acceso a la variable `cuenta` aunque `crearContador()` ya haya terminado su ejecución. La interfaz permite definir claramente la estructura del objeto devuelto.

---

## Reto

### Ejercicio 10 · Composición de funciones con pipe

**Explicación.** He creado una función `pipe()` que recibe una cantidad variable de funciones mediante un parámetro rest. Cada función recibe un número y devuelve otro número.

He utilizado `reduce()` para aplicar las funciones en el orden recibido, utilizando el resultado de cada una como entrada de la siguiente.

Después he creado `pipeTexto()` siguiendo el mismo funcionamiento, pero utilizando funciones que reciben y devuelven cadenas de texto.

**Código**

```typescript
function pipe(...funciones: ((n: number) => number)[]): (n: number) => number {
  return (numero: number): number => {
    return funciones.reduce((resultado, funcion) => funcion(resultado), numero);
  };
}

const transformar = pipe(
  (n) => n + 1,
  (n) => n * 2,
  (n) => n - 3,
);

console.log(transformar(5)); // 9

// Crear pipeTexto para funciones de strings.

function pipeTexto(
  ...funciones: ((texto: string) => string)[]
): (texto: string) => string {
  return (texto: string): string => {
    return funciones.reduce((resultado, funcion) => funcion(resultado), texto);
  };
}

const transformarTexto = pipeTexto(
  (texto) => texto.trim(),
  (texto) => texto.toUpperCase(),
  (texto) => texto + "!",
);

console.log(transformarTexto(" hola ")); // HOLA!

// pipeTexto(texto => texto.toUpperCase(), n => n * 2);

// Error: la segunda función trabaja con números,
// pero pipeTexto solo acepta funciones de string a string.
```

**Salida**

```text
9
HOLA!
```

**Conclusión.** He utilizado funciones como argumentos y valores de retorno para crear una composición de operaciones.

En `pipe()`, el número `5` pasa por tres transformaciones consecutivas:

```text
5 + 1 = 6
6 * 2 = 12
12 - 3 = 9
```

En `pipeTexto()`, el texto pasa por `trim()`, `toUpperCase()` y la concatenación del signo de exclamación.

TypeScript impide mezclar funciones que trabajan con tipos incompatibles, por lo que he tenido que crear una versión para números y otra para textos.

---

## Compilación y ejecución

Para compilar el proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios del tema:

```bash
node dist/04-functions/exercises.js
```

Para compilar automáticamente al guardar los cambios:

```bash
npm run watch
```

## Conceptos utilizados

- Declaraciones de funciones, expresiones y arrow functions.
- Tipado de parámetros y valores de retorno.
- Parámetros opcionales con `?`.
- Operador de coalescencia nula `??`.
- Parámetros con valores por defecto.
- Parámetros rest con `...`.
- Inferencia de tipos.
- Alias de tipos de función con `type`.
- Tipado contextual de callbacks.
- Métodos `reduce()` y `every()`.
- Funciones que reciben otras funciones como argumentos.
- Interfaces para definir objetos con métodos.
- Closures y conservación de variables.
- Composición de funciones con `pipe()`.
