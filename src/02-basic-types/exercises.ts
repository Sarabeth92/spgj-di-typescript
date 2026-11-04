
export {};

// BÁSICOS 

/* 1. Declara una variable de cada tipo primitivo (string, number, boolean, null, undefined) 
con anotación explícita e imprímelas. */

console.log("Ejercicio 1: ");

let nombre: string = "Sara";
let edad: number = 30;
let matriculada: boolean = true;
let vacio: null = null;
let sinDefinir: undefined = undefined;

console.log(nombre, edad, matriculada, vacio, sinDefinir);


/* 2. Declara un array notas: number[], añade tres valores con push e intenta añadir un string. 
Deja la línea comentada con el error. */

console.log("Ejercicio 2: ");

const notas: number[] = [];

notas.push(8);
notas.push(9);
notas.push(7);

// notas.push("diez");
// Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

console.log(notas);


/* 3. Declara una tupla alumno: [string, number, boolean] con nombre, edad y si está matriculado. 
Desestructúrala en tres variables e imprímelas. */

console.log("Ejercicio 3: ");

const alumno: [string, number, boolean] = ["Sara", 30, true];

const [nombreAlumno, edadAlumno, estaMatriculado] = alumno;

console.log(nombreAlumno, edadAlumno, estaMatriculado);


/* 4. Declara un objeto libro con titulo (string), paginas (number) y autor opcional. 
Crea dos libros: uno con autor y otro sin él. */

console.log("Ejercicio 4: ");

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


/* 5. Escribe mostrar(mensaje: string): void que imprima el mensaje, y abortar(motivo: string): never 
que lance un Error. */

console.log("Ejercicio 5: ");

function mostrar(mensaje: string): void {
  console.log(mensaje);
}

function abortar(motivo: string): never {
  throw new Error(motivo);
}
void abortar;

mostrar("Hola TypeScript");

// abortar("Operación cancelada");
// Si se ejecuta, lanza un error y detiene el programa si no se captura.


// PARA PENSAR 

/* 6. Predice el tipo que infiere TypeScript para cada variable y comprueba pasando el ratón en VS Code:

const a = [1, 2, 3];
const b = [1, "dos"];
const c = [];
const d = { x: 1, y: "dos" };
const e = null;
let f = null;  */

console.log("Ejercicio 6: ");

const a = [1, 2, 3];          // number[]
const b = [1, "dos"];         // (string | number)[]
const c: any[] = []; // any[]. En el caso de c, he indicado explícitamente any[] 
                     // para evitar errores con la configuración estricta del proyecto.
void c; 
const d = { x: 1, y: "dos" }; // { x: number; y: string }
const e = null;               // null
let f = null;                 // Tipo inicial null; puede cambiar según el flujo.

/* TypeScript infiere los tipos a partir de los valores.
La variable c es un array vacío y no tiene un tipo concreto para sus elementos.
No incluimos c en el console.log porque, con strict activado,
TypeScript muestra un error al utilizar su tipo any[] implícito.
Podemos comprobar su tipo pasando el ratón por encima en VS Code. */

console.log(a, b, d, e, f);


/* 7. Este código compila. Explica en un comentario por qué compila y qué ocurrirá al ejecutarlo. 
Reescríbelo con unknown para que el compilador detecte el problema.

const datos: any = JSON.parse('{"nombre": "Ana"}');
console.log(datos.direccion.calle); */

console.log("Ejercicio 7: ");

/* El código original compila porque any desactiva las comprobaciones de tipos.
Al ejecutarlo, datos.direccion es undefined y acceder a la propiedad calle provoca un TypeError. */

// const datos: any = JSON.parse('{"nombre": "Ana"}');
// console.log(datos.direccion.calle);

// Versión con unknown:
const datos: unknown = JSON.parse('{"nombre": "Ana"}');

// console.log(datos.direccion.calle);
// Error TS18046: 'datos' is of type 'unknown'.

// Comprobamos el tipo antes de acceder a sus propiedades.
if (
  typeof datos === "object" &&
  datos !== null &&
  "nombre" in datos &&
  typeof datos.nombre === "string"
) {
  console.log(datos.nombre);
}


/* 8. ¿Cuál es la diferencia entre let x: number[] y let x: [number]? 
Escribe un valor que sea válido para el primero y no para el segundo, y otro válido para ambos. */

console.log("Ejercicio 8: ");

let numeros: number[] = [1, 2, 3];
let tupla: [number] = [1];

console.log(numeros);
console.log(tupla);

/* number[] es un array que puede contener cualquier cantidad de números, incluso ninguno.
[number] es una tupla que debe tener exactamente un número en su declaración.

[1, 2, 3] es válido para number[], pero no para [number].
[1] es válido para ambos. */


// RETO 

/* 9. Escribe describir(valor: unknown): string que devuelva una descripción del valor recibido 
sin usar any ni aserciones:

describir("hola")      → "texto de 4 caracteres"
describir(42)          → "número entero"
describir(3.5)         → "número decimal"
describir(true)        → "booleano verdadero"
describir(null)        → "nulo"
describir([1, 2, 3])   → "array de 3 elementos"
describir({ a: 1 })    → "objeto con 1 propiedad(es)"

Pista: cada if (typeof valor === "...") o Array.isArray(valor) estrecha el tipo de unknown 
a algo concreto dentro del bloque. Para el objeto, Object.keys necesita que ya hayas descartado null. */

console.log("Ejercicio 9: ");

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
