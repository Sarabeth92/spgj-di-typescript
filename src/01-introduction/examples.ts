export {};

// 1. Anotaciones de tipo
console.log("1. Anotaciones de tipo");

let nombre: string = "Ana";
let edad: number = 30;
let activo: boolean = true;

console.log(nombre, edad, activo);


// 2. Inferencia de tipos
console.log("2. Inferencia de tipos");

// TypeScript deduce el tipo automáticamente.
let ciudad = "Oviedo";
let habitantes = 220000;

console.log(ciudad, habitantes);

// ciudad = 123; // Error: number no es asignable a string.


// 3. Funciones con tipos
console.log("3. Funciones con tipos");

// Los parámetros y el resultado tienen tipos definidos.
function calcularTotal(precio: number, cantidad: number): number {
  return precio * cantidad;
}

console.log(calcularTotal(19.99, 3)); // 59.97

// calcularTotal("19.99", 3); // Error: se esperaba number.
// calcularTotal(19.99);      // Error: falta un argumento.


// 4. Tipos en objetos
console.log("4. Tipos en objetos");

// TypeScript infiere las propiedades del objeto.
const usuario = {
  nombre: "Ana",
  edad: 30
};

console.log(usuario.nombre);
console.log(usuario.edad);

// console.log(usuario.email); // Error: la propiedad no existe.


// 5. Diferencia entre let y const
console.log("5. let y const");

let puntuacion = 10;
puntuacion = 20; // Permitido: sigue siendo number.

const lenguaje = "TypeScript";
// lenguaje = "JavaScript"; // Error: no se puede reasignar una constante.

console.log(puntuacion);
console.log(lenguaje);


// 6. Evitar any
console.log("6. Evitar any");

// any permite cualquier tipo y desactiva las comprobaciones.
// Es preferible declarar un tipo concreto.

let mensaje: string = "Hola TypeScript";
console.log(mensaje);

// mensaje = 42; // Error: number no es asignable a string.


// 7. Compilación de TypeScript
console.log("7. Compilación");

// TypeScript comprueba los tipos antes de generar JavaScript.
// Las anotaciones desaparecen al compilar.

function saludar(persona: string): string {
  return `Hola, ${persona}`;
}

console.log(saludar("Sara"));
