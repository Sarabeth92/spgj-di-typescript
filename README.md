# TypeScript

**Autora:** Sara Pérez García-Jove  
**Curso:** 2.º de Desarrollo de Aplicaciones Multiplataforma (DAM)  
**Asignatura:** Desarrollo de Interfaces

## Descripción

Repositorio de prácticas y ejercicios de TypeScript.

El proyecto está organizado por temas e incluye ejemplos prácticos, ejercicios resueltos y documentación para facilitar el aprendizaje y la consulta de los diferentes conceptos de TypeScript.

## Contenidos

| Tema | Contenido                                            |
| ---- | ---------------------------------------------------- |
| 01   | [Introducción a TypeScript](./src/01-introduction/)  |
| 02   | [Tipos básicos](./src/02-basic-types/)               |
| 03   | [Interfaces y tipos](./src/03-interfaces-and-types/) |
| 04   | [Funciones](./src/04-functions/)                     |
| 05   | [Genéricos](./src/05-generics/)                      |
| 06   | [Narrowing](./src/06-narrowing/)                     |
| 07   | [Clases y módulos](./src/07-classes-and-modules/)    |
| 08   | [tsconfig y buenas prácticas](./src/08-tsconfig/)    |

## Estructura del proyecto

Cada tema se encuentra organizado en una carpeta independiente dentro de `src/`.

Los archivos principales son:

- **`examples.ts`**: ejemplos prácticos de los conceptos explicados en la teoría.
- **`exercises.ts`**: ejercicios resueltos para practicar los contenidos.
- **`README.md`**: documentación de los ejercicios, con explicaciones, código y resultados.

El repositorio también incluye:

- **`tsconfig.json`**: archivo de configuración del compilador de TypeScript.
- **`package.json`**: configuración del proyecto y scripts de ejecución.
- **`dist/`**: carpeta donde se generan los archivos JavaScript compilados.

## Ejecución

Para ejecutar los ejemplos y ejercicios:

1. Clonar o descargar el repositorio.
2. Abrir el proyecto en **Visual Studio Code**.
3. Abrir una terminal en la raíz del proyecto.
4. Instalar las dependencias:

   ```bash
   npm install
   ```

5. Compilar el proyecto:

   ```bash
   npm run build
   ```

6. Ejecutar el archivo JavaScript compilado del tema correspondiente mediante Node.js.

**Ejemplos:**

```bash
node dist/01-introduction/examples.js
```

**Ejercicios:**

```bash
node dist/01-introduction/exercises.js
```

Para ejecutar otro tema, modificar la ruta indicando la carpeta correspondiente dentro de `dist/`.

Los resultados se muestran en la terminal mediante `console.log()`.

## Scripts del proyecto

### build

`npm run build`

Compruebo que no haya errores de tipos y, si todo es correcto, compilo el proyecto y genero los archivos JavaScript en `dist/`.

### watch

`npm run watch`

Mantengo el compilador activo para que vuelva a compilar automáticamente cada vez que guardo cambios en los archivos TypeScript.

### check

`npm run check`

Compruebo los tipos de todo el proyecto sin generar archivos JavaScript ni modificar `dist/`.

## Tecnologías utilizadas

- TypeScript
- JavaScript (ES2022)
- Node.js
- npm
- Visual Studio Code
- Git y GitHub

## Objetivo

Practicar y consolidar los fundamentos de TypeScript, desde la configuración inicial y los tipos básicos hasta el trabajo con interfaces, funciones, genéricos, narrowing, clases, módulos y buenas prácticas de compilación.

Aprender a utilizar el sistema de tipos de TypeScript para desarrollar código más seguro, organizado y fácil de mantener.
