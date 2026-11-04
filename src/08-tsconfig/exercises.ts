export {};

import path from "node:path";

// BÁSICOS

/* 1. Cambia `target` a `ES5`, compila y compara el `dist/` de una clase o de un `async/await` 
con la versión `ES2022`. Anota en un comentario dos diferencias que veas en el código generado. */

console.log("Ejercicio 1: ");

class Saludo {
  constructor(public nombre: string) {}

  saludar(): string {
    return `Hola, ${this.nombre}`;
  }
}

const saludo = new Saludo("Ana");

console.log(saludo.saludar());

/* Comparación entre ES5 y ES2022:
1. En ES2022 se conserva la sintaxis class. En ES5, las clases se transforman en funciones constructoras.
2. En ES2022 se conserva el template literal. En ES5, se transforma en concatenaciones de cadenas.

Para realizar la prueba con ES5 hay que cambiar temporalmente module a CommonJS, porque NodeNext 
no admite target ES5. Después se restauran ambas opciones. */


/* 2. Pon `strict: false`, escribe una función con un parámetro sin tipo y comprueba que compila. 
Vuelve a `true` y copia el error que aparece. */

console.log("Ejercicio 2: ");

function saludarPersona(nombre: string): string {
  return `Hola, ${nombre}`;
}

console.log(saludarPersona("Luis"));

// function saludarSinTipo(nombre) {
//   return `Hola, ${nombre}`;
// }

/* Con strict: false, la función sin tipo compila.

Con strict: true, aparece:
TS7006: Parameter 'nombre' implicitly has an 'any' type.

La solución es indicar que nombre es de tipo string. */


/* 3. Añade `noUnusedLocals: true`, declara una variable que no uses y anota el error. 
Decide si dejarías esta opción activada en tus proyectos y por qué. */

console.log("Ejercicio 3: ");

function mostrarEdad(): void {
  const edad = 25;

  console.log(edad);

  // const edadSinUsar = 30;
}

mostrarEdad();

/* Al activar noUnusedLocals y descomentar edadSinUsar aparece:
TS6133: 'edadSinUsar' is declared but its value is never read.

Dejaría esta opción activada porque ayuda a mantener el código limpio y evita variables innecesarias. */


/* 4. Ejecuta `npx tsc --noEmit` con un error de tipos deliberado. Comprueba que informa del error 
pero **no** toca `dist/`. */

console.log("Ejercicio 4: ");

const numero: number = 10;

console.log(numero);

// const numeroIncorrecto: number = "diez";

/* Al descomentar la línea incorrecta aparece:
TS2322: Type 'string' is not assignable to type 'number'.
El comando npx tsc --noEmit comprueba los tipos, pero no genera ni modifica archivos en dist/. */


/* 5. Instala `@types/node` y escribe un ejemplo que use `process.argv` para leer un argumento de 
la línea de comandos y `path.basename` para procesarlo. Anota qué error daba antes de instalarlo. */

console.log("Ejercicio 5: ");

const argumento = process.argv[2];

if (argumento !== undefined) {
  console.log(path.basename(argumento));
} else {
  console.log("No se ha indicado ningún archivo");
}

/* He instalado los tipos de Node con: npm install -D @types/node

Antes de configurar los tipos, aparecían estos errores:
TS2591: Cannot find name 'node:path'.
TS2591: Cannot find name 'process'.

He añadido "types": ["node"] al tsconfig.json para que TypeScript reconozca los tipos instalados.

Para probar el ejercicio:
node dist/08-tsconfig/exercises.js documento.txt */


// PARA PENSAR

/* 6. Activa `noUncheckedIndexedAccess` y compila el proyecto entero. ¿Cuántos errores nuevos aparecen 
y en qué apartados? Corrige **dos** de ellos con la comprobación adecuada y explica en un comentario 
si el error señalaba un fallo real. */

console.log("Ejercicio 6: ");

const frutas = ["Manzana", "Pera", "Plátano"];

const primeraFruta = frutas[0];

// console.log(primeraFruta.toUpperCase());
// Error TS18048: 'primeraFruta' is possibly 'undefined'.

if (primeraFruta !== undefined) {
  console.log(primeraFruta.toUpperCase());
}

const numeros = [10, 20, 30];

const primerNumero = numeros[0];

// console.log(primerNumero * 2);
// Error TS18048: 'primerNumero' is possibly 'undefined'.

if (primerNumero !== undefined) {
  console.log(primerNumero * 2);
}

/* Al activar noUncheckedIndexedAccess y ejecutar npx tsc --noEmit, no han aparecido errores nuevos 
en el proyecto.

Número de errores nuevos: 0.
Apartados afectados: ninguno.

He comprobado dos posibles errores en este ejercicio:
1. Acceder a toUpperCase() sin comprobar si primeraFruta existe.
2. Multiplicar primerNumero sin comprobar si existe.

Los he solucionado utilizando !== undefined.

Estos errores señalan un problema real, porque acceder a una posición inexistente de un array 
devuelve undefined. */


/* 7. Borra `rootDir` de `tsconfig.json` y compila. ¿Cambia la estructura de `dist/`? 
Añade un archivo `test.ts` fuera de `src/` (en la raíz), vuelve a compilar y explica lo que ocurre 
y por qué `include` no lo impide del todo. */

console.log("Ejercicio 7: ");

console.log("Comprobación de rootDir e include");

/* Al eliminar rootDir de tsconfig.json, TypeScript 7.0.2 muestra un error de configuración 
porque exige indicar rootDir cuando se utiliza outDir.

Por tanto, no puedo completar la comparación de estructuras con esta configuración.

include: ["src"] selecciona los archivos de src, pero no impide que se incluyan archivos externos 
si son importados desde un archivo del proyecto.

He restaurado rootDir: "src" para mantener la configuración original y permitir que el proyecto
compile correctamente. */


/* 8. Explica en un comentario por qué `document.getElementById("x")` compila en este proyecto de Node 
y qué opción de `tsconfig` haría que dejara de compilar. Aplícala y comprueba. */

console.log("Ejercicio 8: ");

// const elemento = document.getElementById("x");

/* document.getElementById("x") compila porque TypeScript incluye por defecto las declaraciones de 
tipos del DOM. Esto no significa que document exista cuando ejecutamos el programa con Node.js.

Para excluir los tipos del navegador, puedo añadir temporalmente al tsconfig.json: "lib": ["ES2022"]

Al descomentar la línea aparece: TS2584: Cannot find name 'document'.

Después de la comprobación, debo restaurar la configuración original. */

console.log("Comprobación de tipos del DOM");


/* 9. Con `strict` activado, escribe un `try/catch` que capture un error y acceda a `error.message`. 
Anota el error del compilador y resuélvelo con narrowing (`instanceof Error`). */

console.log("Ejercicio 9: ");

try {
  throw new Error("Error de prueba");
} catch (error) {
  // console.log(error.message);

  if (error instanceof Error) {
    console.log(error.message);
  }
}

/* Al acceder directamente a error.message aparece: TS18046: 'error' is of type 'unknown'.
Lo he solucionado utilizando instanceof Error.
De esta forma, TypeScript comprueba que error es una instancia de Error antes de acceder a message. */


// RETO

/* Prepara el proyecto para que un error de tipos **impida el build**, como se hará en React:

1. Añade a `package.json` un script `"check": "tsc --noEmit"` y modifica `"build"` para que ejecute 
la comprobación **y después** genere `dist/` solo si no hay errores (pista: `&&`).

2. Introduce un error de tipos en cualquier apartado, ejecuta `npm run build` y comprueba 
que `dist/` **no se actualiza**. Corrige el error y comprueba que sí.

3. Añade `"noUnusedLocals": true` y `"noImplicitOverride": true` a `tsconfig.json` 
y deja el proyecto entero compilando sin avisos (esta vez sí se conservan en el commit).

4. Documenta en el `README.md` de la raíz del proyecto los tres scripts (`build`, `watch`, `check`) 
y cuándo usar cada uno. */

console.log("Ejercicio 10: ");

const mensaje: string = "Compilación correcta";
//const mensajeIncorrecto: string = 123;   //error a proposito

console.log(mensaje);

// const mensajeIncorrecto: string = 123;

/* En package.json debo configurar:

"build": "npm run check && tsc"
"watch": "tsc --watch"
"check": "tsc --noEmit"

El operador && permite ejecutar tsc solamente cuando la comprobación anterior termina correctamente.

Para comprobarlo:
1. Descomentar mensajeIncorrecto.
2. Ejecutar npm run build.
3. Comprobar que aparece TS2322 y no se actualiza dist/.
4. Volver a comentar la línea.
5. Ejecutar npm run build otra vez.
6. Comprobar que ahora sí compila.

En tsconfig.json debo conservar:
"noUnusedLocals": true
"noImplicitOverride": true

También debo documentar los tres scripts en el README.md principal. */
