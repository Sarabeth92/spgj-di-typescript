
export {};

// 1. Parámetros y tipos de retorno
console.log("1. Parámetros y tipos de retorno");

// Declaración de función.
function sumar(a: number, b: number): number {
  return a + b;
}

// Expresión de función.
const restar = function (a: number, b: number): number {
  return a - b;
};

// Arrow function.
const multiplicar = (a: number, b: number): number => a * b;

console.log(sumar(5, 3));
console.log(restar(5, 3));
console.log(multiplicar(5, 3));


// 2. Comprobación del tipo de retorno
console.log("2. Comprobación del tipo de retorno");

function dividir(a: number, b: number): number {
  if (b === 0) {
    throw new Error("No se puede dividir por cero");
  }

  return a / b;
}

console.log(dividir(10, 2));

// return "No se puede dividir por cero";
// Error: string no es asignable al retorno number.


// 3. Parámetros opcionales
console.log("3. Parámetros opcionales");

function saludar(nombre: string, titulo?: string): string {
  if (titulo) {
    return `Hola, ${titulo} ${nombre}`;
  }

  return `Hola, ${nombre}`;
}

console.log(saludar("Ana"));
console.log(saludar("Ana", "Dra."));


// 4. Parámetros con valores por defecto
console.log("4. Parámetros con valores por defecto");

function crearUsuario(
  nombre: string,
  rol = "visitante",
  activo = true
) {
  return { nombre, rol, activo };
}

console.log(crearUsuario("Ana"));
console.log(crearUsuario("Luis", "admin"));
console.log(crearUsuario("Eva", "editor", false));


// 5. Parámetros rest
console.log("5. Parámetros rest");

// ...numeros permite recibir cualquier cantidad de números.
function sumarTodos(...numeros: number[]): number {
  return numeros.reduce((acc, n) => acc + n, 0);
}

console.log(sumarTodos(1, 2, 3));
console.log(sumarTodos());

// sumarTodos(1, "2");
// Error: string no es asignable a number.


// 6. Funciones como tipo
console.log("6. Funciones como tipo");

// Un alias puede definir los parámetros y el retorno.
type OperacionBinaria = (a: number, b: number) => number;

const sumarOperacion: OperacionBinaria = (a, b) => a + b;
const restarOperacion: OperacionBinaria = (a, b) => a - b;

console.log(sumarOperacion(10, 5));
console.log(restarOperacion(10, 5));


// 7. Tipado contextual
console.log("7. Tipado contextual");

// TypeScript infiere que n es number.
const numeros = [1, 2, 3];

const duplicados = numeros.map(n => n * 2);
const mayoresQueUno = numeros.filter(n => n > 1);

console.log(duplicados);
console.log(mayoresQueUno);


// 8. Callbacks tipados
console.log("8. Callbacks tipados");

function procesar(
  valores: number[],
  transformar: (n: number) => number
): number[] {
  return valores.map(transformar);
}

console.log(procesar([1, 2, 3], n => n * 10));

// procesar([1, 2, 3], n => n.toFixed(2));
// Error: el callback devuelve string en lugar de number.


// 9. Funciones definidas con interface
console.log("9. Funciones definidas con interface");

interface Comparador {
  (a: string, b: string): number;
}

const porLongitud: Comparador = (a, b) => a.length - b.length;

const palabras = ["aaa", "b", "cc"];

console.log(palabras.sort(porLongitud));


// 10. void en callbacks
console.log("10. void en callbacks");

function repetir(veces: number, accion: () => void): void {
  for (let i = 0; i < veces; i++) {
    accion();
  }
}

repetir(3, () => console.log("hola"));

// También acepta una función que devuelve un valor,
// aunque ese valor no se utiliza.
repetir(2, () => 42);


// 11. Funciones que devuelven funciones
console.log("11. Funciones que devuelven funciones");

// La función devuelta recuerda el valor de factor.
function multiplicador(factor: number): (n: number) => number {
  return n => n * factor;
}

const doble = multiplicador(2);
const triple = multiplicador(3);

console.log(doble(5));
console.log(triple(5));


// 12. Sobrecargas de funciones
console.log("12. Sobrecargas de funciones");

// Varias firmas para una única implementación.
function formatear(valor: number): string;
function formatear(valor: Date): string;

function formatear(valor: number | Date): string {
  if (valor instanceof Date) {
    return valor.toLocaleDateString("es-ES");
  }

  return valor.toFixed(2);
}

console.log(formatear(3.14159));
console.log(formatear(new Date("2026-09-16T12:00:00")));

// formatear("texto");
// Error: ninguna sobrecarga acepta string.


// 13. Funciones void y never
console.log("13. Funciones void y never");

// void indica que la función no devuelve un valor útil.
function mostrarMensaje(mensaje: string): void {
  console.log(mensaje);
}

// never indica que la función nunca termina normalmente.
function siempreFalla(): never {
  throw new Error("Se ha producido un error");
}
void siempreFalla;

mostrarMensaje("Fin de los ejemplos");

// siempreFalla();
// Se deja comentada para no interrumpir la ejecución.
