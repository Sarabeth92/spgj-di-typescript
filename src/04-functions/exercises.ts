//BÁSICOS

/*1. Describe saludar(nombre: string): string como declaración, sumar como expresión de función 
y multiplicar como arrow function, todas con parámetros y retorno tipados.*/
console.log("Ejercicio 1: ");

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


/*2 Escribe esMayorDeEdad(edad: number): boolean. Llámala con un string; 
deja la llamada comentada con el error.*/
console.log("Ejercicio 2: ");

function esMayorDeEdad(edad: number): boolean {
  return edad >= 18;
}

console.log(esMayorDeEdad(20));
console.log(esMayorDeEdad(15));

// console.log(esMayorDeEdad("20"));
// Error: Argument of type 'string' is not assignable
// to parameter of type 'number'.


/* 3. Añade a saludar un segundo parámetro opcional saludo?: string que, si se pasa, sustituya a "Hola". 
Llámala con y sin él. */
// Añadir un parámetro opcional a saludar.

// Modificamos la función del ejercicio 1:
// function saludar(nombre: string, saludo?: string): string {
//   return `${saludo ?? "Hola"}, ${nombre}`;
// }

console.log("Ejercicio 3: ");

// Para ejecutar este ejercicio, sustituir la función
// saludar del ejercicio 1 por la versión anterior.


/* 4. Escribe crearProducto(nombre: string, precio: number, stock = 0, activo = true) 
con valores por defecto y comprueba, pasando el ratón, qué tipo infiere TypeScript para el objeto devuelto.*/
console.log("Ejercicio 4: ");

function crearProducto(
  nombre: string,
  precio: number,
  stock = 0,
  activo = true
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


/* 5. Escribe promedio(...notas: number[]): number que devuelva 0 si no recibe ninguna nota. */
console.log("Ejercicio 5: ");

function promedio(...notas: number[]): number {
  if (notas.length === 0) return 0;

  const sumaNotas = notas.reduce((total, nota) => total + nota, 0);
  return sumaNotas / notas.length;
}

console.log(promedio(6, 8, 10));
console.log(promedio());


//PARA PENSAR

/* 6. Declara type Validador = (texto: string) => boolean y escribe tres validadores con 
ese tipo: noVacio, esEmail (contiene @) y longitudMinima (al menos 8 caracteres). 
Fíjate en que no necesitas anotar texto en ninguno; explica por qué en un comentario.*/
console.log("Ejercicio 6: ");

type Validador = (texto: string) => boolean;

const noVacio: Validador = texto => texto.length > 0;
const esEmail: Validador = texto => texto.includes("@");
const longitudMinima: Validador = texto => texto.length >= 8;

// No hace falta escribir texto: string en cada función
// porque TypeScript conoce su tipo gracias a Validador.
// Esto se llama tipado contextual.

console.log(noVacio("Hola"));
console.log(esEmail("ana@correo.com"));
console.log(longitudMinima("12345678"));


/*7. Escribe aplicarTodos(texto: string, validadores: Validador[]): boolean que devuelva true
solo si todos los validadores pasan. Pruébala con los tres anteriores.*/
console.log("Ejercicio 7: ");

function aplicarTodos(
  texto: string,
  validadores: Validador[]
): boolean {
  return validadores.every(validador => validador(texto));
}

console.log(aplicarTodos("ana@correo.com", [
  noVacio,
  esEmail,
  longitudMinima
]));

console.log(aplicarTodos("hola", [
  noVacio,
  esEmail,
  longitudMinima
]));


/* 8. Este código no compila. Explica el error en un comentario sin cambiar la firma de procesar, 
y luego corrige la llamada:

function procesar(valores: number[], fn: (n: number) => number): number[] {
  return valores.map(fn);
}
procesar([1, 2, 3], n => `${n}€`);  */
console.log("Ejercicio 8: ");

function procesar(
  valores: number[],
  fn: (n: number) => number
): number[] {
  return valores.map(fn);
}

// procesar([1, 2, 3], n => `${n}€`);

// Error: la función callback devuelve un string,
// pero procesar exige que devuelva un number.

console.log(procesar([1, 2, 3], n => n * 2));


/* 9. Escribe crearContador(inicial = 0): { incrementar: () => number; valor: () => number }. 
¿Puedes extraer ese tipo de retorno a una interface Contador? Hazlo.*/
console.log("Ejercicio 9: ");

interface Contador {
  incrementar: () => number;
  valor: () => number;
}

function crearContador(inicial = 0): Contador {
  let cuenta = inicial;

  return {
    incrementar: () => ++cuenta,
    valor: () => cuenta
  };
}

const contador = crearContador(5);

console.log(contador.valor());
console.log(contador.incrementar());
console.log(contador.incrementar());


//RETO 

/* 10. Escribe una función pipe que reciba una lista de funciones de number a number y 
devuelva una nueva función que las aplique en orden, pasando el resultado de cada una a la siguiente:

const transformar = pipe(n => n + 1, n => n * 2, n => n - 3);
console.log(transformar(5)); // (5 + 1) * 2 - 3 = 9

Tipa la firma completa (parámetros rest y retorno). Después escribe pipeTexto haciendo 
lo mismo para funciones de string a string, y comprueba con una llamada comentada que no 
puedes mezclar una función de números en pipeTexto. En el siguiente apartado sobre genéricos 
verás cómo escribir una sola versión que sirva para ambos. */
console.log("Ejercicio 10: ");

function pipe(
  ...funciones: ((n: number) => number)[]
): (n: number) => number {
  return (numero: number): number => {
    return funciones.reduce(
      (resultado, funcion) => funcion(resultado),
      numero
    );
  };
}

const transformar = pipe(
  n => n + 1,
  n => n * 2,
  n => n - 3
);

console.log(transformar(5)); // 9


// Crear pipeTexto para funciones de strings.

function pipeTexto(
  ...funciones: ((texto: string) => string)[]
): (texto: string) => string {
  return (texto: string): string => {
    return funciones.reduce(
      (resultado, funcion) => funcion(resultado),
      texto
    );
  };
}

const transformarTexto = pipeTexto(
  texto => texto.trim(),
  texto => texto.toUpperCase(),
  texto => texto + "!"
);

console.log(transformarTexto(" hola ")); // HOLA!

// pipeTexto(texto => texto.toUpperCase(), n => n * 2);

// Error: la segunda función trabaja con números,
// pero pipeTexto solo acepta funciones de string a string.
