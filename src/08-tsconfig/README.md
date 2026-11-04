# Tema 08 · tsconfig y buenas prácticas

## Básicos

### Ejercicio 1. Comparar ES5 y ES2022

**Enunciado:** Cambia `target` a `ES5`, compila y compara el `dist/` de una clase o de un `async/await` con la versión `ES2022`. Anota en un comentario dos diferencias que veas en el código generado.

**Código:**

```typescript
class Saludo {
  constructor(public nombre: string) {}

  saludar(): string {
    return `Hola, ${this.nombre}`;
  }
}

const saludo = new Saludo("Ana");

console.log(saludo.saludar());
```

**Resultado:**

```text
Hola, Ana
```

**Explicación:**

He comparado cómo TypeScript transforma una clase al cambiar la opción `target` de `ES2022` a `ES5`.

He observado dos diferencias:

1. En `ES2022` se conserva la sintaxis `class`, mientras que en `ES5` se transforma en una función constructora.
2. En `ES2022` se conserva el template literal, mientras que en `ES5` se transforma en una concatenación de cadenas.

Para realizar la prueba con `ES5`, he cambiado temporalmente `module` a `CommonJS`, ya que `NodeNext` no admite ese target. Después he restaurado la configuración original.

**Conclusión:** `target` determina la versión de JavaScript que genera TypeScript y cómo transforma las características modernas del lenguaje.

### Ejercicio 2. Comprobar el modo estricto

**Enunciado:** Pon `strict: false`, escribe una función con un parámetro sin tipo y comprueba que compila. Vuelve a `true` y copia el error que aparece.

**Código:**

```typescript
function saludarPersona(nombre: string): string {
  return `Hola, ${nombre}`;
}

console.log(saludarPersona("Luis"));

// function saludarSinTipo(nombre) {
//   return `Hola, ${nombre}`;
// }
```

**Resultado:**

```text
Hola, Luis
```

Al activar `strict: true`, la función sin tipo provoca:

```text
TS7006: Parameter 'nombre' implicitly has an 'any' type.
```

**Explicación:**

He comprobado que, con `strict: false`, TypeScript permite declarar un parámetro sin indicar su tipo.

Al volver a activar `strict: true`, el compilador detecta que `nombre` tiene un tipo `any` implícito.

He corregido el problema indicando que el parámetro es de tipo `string`.

**Conclusión:** El modo estricto permite detectar errores que podrían pasar desapercibidos y mejora la seguridad del código.

### Ejercicio 3. Detectar variables sin utilizar

**Enunciado:** Añade `noUnusedLocals: true`, declara una variable que no uses y anota el error. Decide si dejarías esta opción activada en tus proyectos y por qué.

**Código:**

```typescript
function mostrarEdad(): void {
  const edad = 25;

  console.log(edad);

  // const edadSinUsar = 30;
}

mostrarEdad();
```

**Resultado:**

```text
25
```

Al descomentar `edadSinUsar` aparece:

```text
TS6133: 'edadSinUsar' is declared but its value is never read.
```

**Explicación:**

He activado `noUnusedLocals` para comprobar cómo TypeScript detecta variables declaradas que nunca se utilizan.

He decidido mantener esta opción activada porque ayuda a eliminar código innecesario y mantener los archivos más limpios.

**Conclusión:** `noUnusedLocals` permite identificar declaraciones que no se utilizan y facilita el mantenimiento del proyecto.

### Ejercicio 4. Comprobar tipos sin generar archivos

**Enunciado:** Ejecuta `npx tsc --noEmit` con un error de tipos deliberado. Comprueba que informa del error, pero no toca `dist/`.

**Código:**

```typescript
const numero: number = 10;

console.log(numero);

// const numeroIncorrecto: number = "diez";
```

**Resultado:**

```text
10
```

Al descomentar la línea incorrecta aparece:

```text
TS2322: Type 'string' is not assignable to type 'number'.
```

**Explicación:**

He ejecutado el comando:

```bash
npx tsc --noEmit
```

El compilador ha detectado el error de tipos, pero no ha generado ni modificado archivos JavaScript en `dist/`.

**Conclusión:** `--noEmit` permite comprobar los tipos sin generar archivos de salida.

### Ejercicio 5. Utilizar los tipos de Node.js

**Enunciado:** Instala `@types/node` y escribe un ejemplo que use `process.argv` para leer un argumento de la línea de comandos y `path.basename` para procesarlo. Anota qué error daba antes de instalarlo.

**Código:**

```typescript
import path from "node:path";

const argumento = process.argv[2];

if (argumento !== undefined) {
  console.log(path.basename(argumento));
} else {
  console.log("No se ha indicado ningún archivo");
}
```

**Instalación:**

```bash
npm install -D @types/node
```

He añadido esta opción a `tsconfig.json`:

```json
"types": ["node"]
```

**Resultado:**

Sin indicar ningún argumento:

```text
No se ha indicado ningún archivo
```

Con el comando:

```bash
node dist/08-tsconfig/exercises.js documento.txt
```

El resultado de `path.basename` es:

```text
documento.txt
```

Antes de configurar los tipos aparecían los errores:

```text
TS2591: Cannot find name 'node:path'.
TS2591: Cannot find name 'process'.
```

**Explicación:**

He utilizado `process.argv[2]` para leer el primer argumento que se introduce después del nombre del archivo.

Después he utilizado `path.basename()` para obtener el nombre del archivo a partir de una ruta.

También he comprobado que el argumento no sea `undefined` antes de utilizarlo.

**Conclusión:** `@types/node` proporciona las declaraciones necesarias para que TypeScript reconozca las funcionalidades de Node.js.

## Para pensar

### Ejercicio 6. Comprobar accesos a arrays

**Enunciado:** Activa `noUncheckedIndexedAccess` y compila el proyecto entero. ¿Cuántos errores nuevos aparecen y en qué apartados? Corrige dos de ellos con la comprobación adecuada y explica en un comentario si el error señalaba un fallo real.

**Código:**

```typescript
const frutas = ["Manzana", "Pera", "Plátano"];

const primeraFruta = frutas[0];

// console.log(primeraFruta.toUpperCase());

if (primeraFruta !== undefined) {
  console.log(primeraFruta.toUpperCase());
}

const numeros = [10, 20, 30];

const primerNumero = numeros[0];

// console.log(primerNumero * 2);

if (primerNumero !== undefined) {
  console.log(primerNumero * 2);
}
```

**Resultado:**

```text
MANZANA
20
```

Al activar `noUncheckedIndexedAccess` y ejecutar `npx tsc --noEmit`:

- Errores nuevos: **0**.
- Apartados afectados: **ninguno**.

Al intentar utilizar los valores sin comprobarlos, aparecen estos errores:

```text
TS18048: 'primeraFruta' is possibly 'undefined'.
TS18048: 'primerNumero' is possibly 'undefined'.
```

**Explicación:**

He comprobado que acceder a una posición de un array puede devolver `undefined`.

Para evitar errores, he utilizado `!== undefined` antes de llamar a `toUpperCase()` y antes de multiplicar el número.

Aunque no aparecieron errores nuevos en el resto del proyecto, he comprobado dos situaciones en las que esta opción detecta accesos potencialmente inseguros.

**Conclusión:** `noUncheckedIndexedAccess` ayuda a prevenir errores al acceder a posiciones de arrays que podrían no existir.

### Ejercicio 7. Comprobar rootDir e include

**Enunciado:** Borra `rootDir` de `tsconfig.json` y compila. ¿Cambia la estructura de `dist/`? Añade un archivo `test.ts` fuera de `src/`, vuelve a compilar y explica lo que ocurre y por qué `include` no lo impide del todo.

**Código:**

```typescript
console.log("Comprobación de rootDir e include");
```

**Resultado:**

Al eliminar `rootDir` de `tsconfig.json`, TypeScript 7.0.2 mostró un error de configuración relacionado con `rootDir` y `outDir`.

No pude completar la comparación de estructuras ni la prueba con `test.ts`.

**Explicación:**

He comprobado que mi configuración requiere conservar `rootDir` para compilar correctamente.

También he aprendido que `include: ["src"]` selecciona los archivos iniciales del proyecto, pero no impide que se incorporen archivos externos cuando son importados desde archivos incluidos.

Después de la prueba, he restaurado:

```json
"rootDir": "src"
```

**Conclusión:** `rootDir` influye en la estructura de salida del proyecto, mientras que `include` determina los archivos iniciales que participan en la compilación.

### Ejercicio 8. Excluir los tipos del DOM

**Enunciado:** Explica en un comentario por qué `document.getElementById("x")` compila en este proyecto de Node y qué opción de `tsconfig` haría que dejara de compilar. Aplícala y comprueba.

**Código:**

```typescript
// const elemento = document.getElementById("x");

console.log("Comprobación de tipos del DOM");
```

**Configuración temporal:**

```json
"lib": ["ES2022"]
```

**Resultado:**

Al excluir los tipos del DOM y descomentar la línea aparece:

```text
TS2584: Cannot find name 'document'.
```

**Explicación:**

He comprobado que TypeScript incluye por defecto las declaraciones de tipos del DOM, incluso en este proyecto de Node.js.

Esto permite compilar código que utiliza `document`, aunque ese objeto no exista realmente al ejecutar el programa con Node.

Para excluir esos tipos, he añadido temporalmente `lib: ["ES2022"]` y después he restaurado la configuración original.

**Conclusión:** La opción `lib` permite seleccionar las bibliotecas de tipos disponibles durante la compilación.

### Ejercicio 9. Gestionar errores con narrowing

**Enunciado:** Con `strict` activado, escribe un `try/catch` que capture un error y acceda a `error.message`. Anota el error del compilador y resuélvelo con narrowing (`instanceof Error`).

**Código:**

```typescript
try {
  throw new Error("Error de prueba");
} catch (error) {
  // console.log(error.message);

  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

**Resultado:**

```text
Error de prueba
```

Al acceder directamente a `error.message` aparece:

```text
TS18046: 'error' is of type 'unknown'.
```

**Explicación:**

He comprobado que, con el modo estricto activado, TypeScript considera que el valor capturado en un `catch` puede ser de tipo desconocido.

He utilizado `instanceof Error` para comprobar que el valor es una instancia de `Error` antes de acceder a su propiedad `message`.

**Conclusión:** El narrowing permite comprobar los tipos antes de utilizar propiedades que podrían no existir.

## Reto

### Ejercicio 10. Preparar un build seguro

**Enunciado:** Prepara el proyecto para que un error de tipos impida el build, como se hará en React. Añade el script `check`, modifica `build` para comprobar antes de compilar, introduce y corrige un error deliberado, activa `noUnusedLocals` y `noImplicitOverride` y documenta los scripts en el README principal.

**Código:**

```typescript
const mensaje: string = "Compilación correcta";

// const mensajeIncorrecto: string = 123;

console.log(mensaje);
```

**Configuración de `package.json`:**

```json
"scripts": {
  "build": "npm run check && tsc",
  "watch": "tsc --watch",
  "check": "tsc --noEmit"
}
```

**Configuración añadida a `tsconfig.json`:**

```json
"noUnusedLocals": true,
"noImplicitOverride": true
```

**Resultado:**

Primero he ejecutado:

```bash
npm run check
```

TypeScript ha detectado cinco errores `TS6133` en cuatro archivos de temas anteriores, porque había declaraciones que no se utilizaban.

He corregido los cinco errores y he vuelto a ejecutar el comando. Esta vez ha terminado correctamente.

Después he provocado un error deliberado:

```typescript
const mensajeIncorrecto: string = 123;
```

Al ejecutar `npm run build`, han aparecido:

```text
TS2322: Type 'number' is not assignable to type 'string'.
TS6133: 'mensajeIncorrecto' is declared but its value is never read.
```

El proceso se ha detenido durante la comprobación de tipos, sin ejecutar el comando que genera `dist/`.

He vuelto a comentar la línea incorrecta y he ejecutado:

```bash
npm run build
```

Esta vez la compilación ha terminado sin errores.

**Explicación:**

He configurado `build` para que ejecute primero `npm run check` y después `tsc`.

El operador `&&` hace que la compilación solamente continúe si la comprobación anterior termina correctamente.

También he activado y conservado `noUnusedLocals` y `noImplicitOverride` para reforzar las comprobaciones del compilador.

Los scripts del proyecto son:

| Script          | Función                                                 |
| --------------- | ------------------------------------------------------- |
| `npm run build` | Comprueba los tipos y genera `dist/` si no hay errores. |
| `npm run watch` | Compila automáticamente al guardar cambios.             |
| `npm run check` | Comprueba los tipos sin generar archivos.               |

**Conclusión:** He configurado un proceso de compilación que impide generar nuevos archivos JavaScript cuando existen errores de tipos, lo que permite detectar problemas antes de ejecutar o entregar el proyecto.
