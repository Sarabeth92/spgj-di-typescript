# 02 · Tipos básicos de TypeScript

## Básicos

### Ejercicio 1 · Tipos primitivos

**Explicación.** He declarado cinco variables con anotaciones explícitas de tipo: `string`, `number`, `boolean`, `null` y `undefined`. Después he mostrado sus valores por consola.

```typescript
let nombre: string = "Sara";
let edad: number = 30;
let matriculada: boolean = true;
let vacio: null = null;
let sinDefinir: undefined = undefined;

console.log(nombre, edad, matriculada, vacio, sinDefinir);
```

**Salida**

```text
Sara 30 true null undefined
```

---

### Ejercicio 2 · Arrays tipados

**Explicación.** He creado un array de números y he añadido tres notas utilizando `push()`. También he intentado añadir un texto para comprobar que TypeScript detecta el error de tipo.

```typescript
const notas: number[] = [];

notas.push(8);
notas.push(9);
notas.push(7);

// notas.push("diez");
// Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

console.log(notas);
```

**Salida**

```text
[ 8, 9, 7 ]
```

---

### Ejercicio 3 · Tuplas y desestructuración

**Explicación.** He declarado una tupla con tres posiciones de tipos diferentes: nombre, edad y estado de matrícula. Después he utilizado la desestructuración para obtener cada valor en una variable independiente.

```typescript
const alumno: [string, number, boolean] = ["Sara", 30, true];

const [nombreAlumno, edadAlumno, estaMatriculado] = alumno;

console.log(nombreAlumno, edadAlumno, estaMatriculado);
```

**Salida**

```text
Sara 30 true
```

---

### Ejercicio 4 · Objetos con propiedades opcionales

**Explicación.** He creado dos objetos con las propiedades `titulo` y `paginas`, y una propiedad opcional `autor`. Gracias al símbolo `?`, puedo crear un libro sin indicar su autor.

```typescript
const libro1: { titulo: string; paginas: number; autor?: string } = {
  titulo: "El príncipe cruel",
  paginas: 320,
  autor: "Holly Black",
};

const libro2: { titulo: string; paginas: number; autor?: string } = {
  titulo: "Libro sin autor",
  paginas: 200,
};

console.log(libro1);
console.log(libro2);
```

**Salida**

```text
{ titulo: 'El príncipe cruel', paginas: 320, autor: 'Holly Black' }
{ titulo: 'Libro sin autor', paginas: 200 }
```

---

### Ejercicio 5 · Funciones void y never

**Explicación.** He creado dos funciones con tipos de retorno diferentes. La función `mostrar()` utiliza `void` porque no devuelve ningún valor, mientras que `abortar()` utiliza `never` porque siempre lanza una excepción.

He dejado comentada la llamada a `abortar()` para evitar que se interrumpa la ejecución del programa.

```typescript
function mostrar(mensaje: string): void {
  console.log(mensaje);
}

function abortar(motivo: string): never {
  throw new Error(motivo);
}

mostrar("Hola TypeScript");

// abortar("Operación cancelada");
// Si se ejecuta, lanza un error y detiene el programa si no se captura.
```

**Salida**

```text
Hola TypeScript
```

---

## Para pensar

### Ejercicio 6 · Inferencia de tipos

**Explicación.** He declarado distintas variables sin anotaciones explícitas y he comprobado los tipos que TypeScript deduce a partir de sus valores.

```typescript
const a = [1, 2, 3]; // number[]
const b = [1, "dos"]; // (string | number)[]
const c = []; // any[]
const d = { x: 1, y: "dos" }; // { x: number; y: string }
const e = null; // null
let f = null; // Tipo inicial null; puede cambiar según el flujo.

console.log(a, b, d, e, f);
```

**Salida**

```text
[ 1, 2, 3 ] [ 1, 'dos' ] { x: 1, y: 'dos' } null null
```

**Conclusión.** TypeScript puede inferir el tipo de las variables a partir de sus valores iniciales. En el caso de `c`, el array está vacío y no se puede determinar el tipo de sus elementos.

Con `strict` activado, utilizar ese array sin un tipo definido puede provocar un diagnóstico de `any[]` implícito. Por eso he mantenido la declaración original para observar la inferencia, pero no he incluido `c` en el `console.log`.

---

### Ejercicio 7 · Diferencias entre any y unknown

**Explicación.** He analizado un código que utiliza `any` para almacenar datos obtenidos de un JSON. Este tipo permite acceder a propiedades sin comprobar si existen, lo que puede provocar errores durante la ejecución.

He sustituido `any` por `unknown` para obligar a comprobar el tipo antes de acceder a las propiedades.

```typescript
// const datos: any = JSON.parse('{"nombre": "Ana"}');
// console.log(datos.direccion.calle);

// Versión con unknown:
const datos: unknown = JSON.parse('{"nombre": "Ana"}');

// console.log(datos.direccion.calle);
// Error TS18046: 'datos' is of type 'unknown'.

if (
  typeof datos === "object" &&
  datos !== null &&
  "nombre" in datos &&
  typeof datos.nombre === "string"
) {
  console.log(datos.nombre);
}
```

**Salida**

```text
Ana
```

**Conclusión.** `any` desactiva las comprobaciones de tipos y permite operaciones potencialmente peligrosas. En cambio, `unknown` obliga a verificar el tipo antes de utilizar el valor.

El código original produciría un `TypeError` porque `datos.direccion` es `undefined` y no tiene una propiedad `calle`.

---

### Ejercicio 8 · Arrays y tuplas

**Explicación.** He comparado un array de números con una tupla que contiene una única posición numérica.

El array `number[]` admite cualquier cantidad de elementos, mientras que la tupla `[number]` exige exactamente un elemento en su declaración.

```typescript
let numeros: number[] = [1, 2, 3];
let tupla: [number] = [1];

console.log(numeros);
console.log(tupla);
```

**Salida**

```text
[ 1, 2, 3 ]
[ 1 ]
```

**Conclusión.** El valor `[1, 2, 3]` es válido para `number[]`, pero no para `[number]`. En cambio, `[1]` es válido para ambos.

---

## Reto

### Ejercicio 9 · Describir valores con unknown

**Explicación.** He creado una función que recibe un valor de tipo `unknown` y devuelve una descripción dependiendo de su tipo.

Para identificarlo he utilizado `typeof`, `Number.isInteger()` y `Array.isArray()`. También he comprobado si el valor es `null` antes de tratarlo como un objeto.

De esta manera puedo trabajar con distintos tipos de datos sin utilizar `any` ni aserciones.

```typescript
function describir(valor: unknown): string {
  if (typeof valor === "string") {
    return `texto de ${valor.length} caracteres`;
  }

  if (typeof valor === "number") {
    if (Number.isInteger(valor)) {
      return "número entero";
    }

    return "número decimal";
  }

  if (typeof valor === "boolean") {
    return `booleano ${valor}`;
  }

  if (valor === null) {
    return "nulo";
  }

  if (Array.isArray(valor)) {
    return `array de ${valor.length} elementos`;
  }

  if (typeof valor === "object") {
    return `objeto con ${Object.keys(valor).length} propiedad(es)`;
  }

  return "tipo desconocido";
}

console.log(describir("hola"));
console.log(describir(42));
console.log(describir(3.5));
console.log(describir(true));
console.log(describir(null));
console.log(describir([1, 2, 3]));
console.log(describir({ a: 1 }));
```

**Salida**

```text
texto de 4 caracteres
número entero
número decimal
booleano true
nulo
array de 3 elementos
objeto con 1 propiedad(es)
```

**Conclusión.** He aprendido a comprobar el tipo de un valor desconocido antes de utilizarlo. Esto permite trabajar con distintos tipos de datos de forma más segura y evita los problemas que puede provocar `any`.

---

## Compilación y ejecución

Para compilar el proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios del tema:

```bash
node dist/02-basic-types/exercises.js
```

También puedo utilizar:

```bash
npm run watch
```

para compilar automáticamente los cambios al guardar los archivos.

## Conceptos aprendidos

- Tipos primitivos: `string`, `number`, `boolean`, `null` y `undefined`.
- Arrays tipados con `tipo[]`.
- Tuplas con posiciones de tipos definidos.
- Objetos y propiedades opcionales.
- Funciones con retornos `void` y `never`.
- Inferencia de tipos.
- Diferencias entre `any` y `unknown`.
- Comprobación de tipos mediante `typeof`.
- Identificación de arrays con `Array.isArray()`.
- Comprobación de números enteros con `Number.isInteger()`.
- Acceso seguro a propiedades de objetos.
