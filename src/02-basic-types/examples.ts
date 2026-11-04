export {};

// 1. Tipos primitivos
console.log("1. Tipos primitivos");

let nombre: string = "Ana";
let edad: number = 30;
let activo: boolean = true;
let saldo: bigint = 9007199254740993n;
let nada: null = null;
let sinDefinir: undefined = undefined;

console.log(nombre, edad, activo, saldo, nada, sinDefinir);


// 2. Tipo number
console.log("2. Tipo number");

// TypeScript utiliza number tanto para enteros como para decimales.
let entero: number = 42;
let decimal: number = 3.14;
let negativo: number = -7;
let infinito: number = Infinity;

console.log(entero, decimal, negativo, infinito);


// 3. Arrays
console.log("3. Arrays");

// Todos los elementos deben respetar el tipo indicado.
const numeros: number[] = [1, 2, 3];
const nombres: Array<string> = ["Ana", "Luis"];

numeros.push(4);
// numeros.push("cinco"); // Error: string no es asignable a number.

console.log(numeros, nombres);

// También podemos declarar arrays vacíos con su tipo.
const lista: string[] = [];
lista.push("Sara");

console.log(lista);


// 4. Arrays con tipos mezclados
console.log("4. Arrays con tipos mezclados");

// TypeScript infiere una unión de los tipos de sus elementos.
const mezcla = [1, "dos", true];

console.log(mezcla);


// 5. Tuplas
console.log("5. Tuplas");

// Una tupla define el tipo de cada posición.
const coordenada: [number, number] = [43.36, -5.85];
const entrada: [string, number] = ["Ana", 30];

const [usuario, puntos] = entrada;

console.log(coordenada);
console.log(usuario, puntos);

// entrada[2] = "extra"; // Error: la tupla no tiene índice 2.


// 6. Objetos
console.log("6. Objetos");

// Podemos indicar el tipo de cada propiedad.
const persona: { nombre: string; edad: number } = {
  nombre: "Ana",
  edad: 30,
};

persona.edad = 31;

console.log(persona);

// persona.email = "a@b"; // Error: la propiedad email no existe.


// 7. Propiedades opcionales y readonly
console.log("7. Propiedades opcionales y readonly");

const config: { readonly host: string; puerto?: number } = {
  host: "localhost",
};

// Una propiedad opcional puede añadirse después.
config.puerto = 3000;

// config.host = "otro"; // Error: host es de solo lectura.

console.log(config);


// 8. any y unknown
console.log("8. any y unknown");

// any permite cualquier operación sin comprobar el tipo.
// Es preferible evitarlo.

// unknown acepta cualquier valor, pero obliga a comprobarlo.
let dato: unknown = "Hola TypeScript";

// Comprobamos el tipo antes de utilizar métodos de string.
if (typeof dato === "string") {
  console.log(dato.toUpperCase());
}

dato = 42;

if (typeof dato === "number") {
  console.log(dato * 2);
}


// 9. void
console.log("9. void");

// void indica que una función no devuelve ningún valor útil.
function registrar(mensaje: string): void {
  console.log(`[LOG] ${mensaje}`);
}

registrar("Operación completada");


// 10. never
console.log("10. never");

// never indica que una función nunca termina normalmente.
function fallar(mensaje: string): never {
  throw new Error(mensaje);
}
void fallar;
// fallar("Ha ocurrido un error"); // Provocaría una excepción.


// 11. Aserciones de tipo
console.log("11. Aserciones de tipo");

// as permite indicar un tipo que TypeScript no puede deducir.
// No convierte el valor ni comprueba su tipo en ejecución.

const valor: unknown = "Hola Sara";
const texto = valor as string;

console.log(texto.toUpperCase());


// 12. Inferencia de tipos
console.log("12. Inferencia de tipos");

// TypeScript deduce los tipos a partir de los valores.
const producto = {
  nombre: "Teclado",
  precio: 49.99,
};

console.log(producto.nombre);
console.log(producto.precio);
