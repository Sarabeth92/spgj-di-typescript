
export {};

// 1. INFERENCIA DE TIPOS

console.log("Ejemplo 1: Inferencia de tipos");

const nombre = "Ana";
const edad = 25;

console.log(nombre, edad);

// TypeScript sabe que nombre es string y edad es number.
// No hace falta indicar siempre el tipo.


// 2. NO IMPLICIT ANY

console.log("Ejemplo 2: noImplicitAny");

function saludar(persona: string): string {
  return `Hola, ${persona}`;
}

console.log(saludar("Ana"));

// function saludarMal(persona) {}
// Error: el parámetro no tiene tipo.


// 3. STRICT NULL CHECKS

console.log("Ejemplo 3: strictNullChecks");

function mostrarUsuario(usuario: string | undefined): void {
  if (usuario !== undefined) {
    console.log(usuario.toUpperCase());
  } else {
    console.log("No hay usuario");
  }
}

mostrarUsuario("Ana");
mostrarUsuario(undefined);

// Hay que comprobar undefined antes de usar el valor.


// 4. PROPIEDADES DE CLASE

console.log("Ejemplo 4: strictPropertyInitialization");

class Persona {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }
}

const persona = new Persona("Luis");

console.log(persona.nombre);

// Las propiedades deben inicializarse correctamente.


// 5. ERRORES UNKNOWN

console.log("Ejemplo 5: useUnknownInCatchVariables");

try {
  throw new Error("Algo ha fallado");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}

// Comprobamos el tipo del error antes de usarlo.


// 6. ACCESO A ARRAYS

console.log("Ejemplo 6: noUncheckedIndexedAccess");

const frutas = ["Manzana", "Pera"];

const fruta = frutas[0];

if (fruta !== undefined) {
  console.log(fruta);
}

// Si activamos noUncheckedIndexedAccess,
// debemos comprobar si el elemento existe.


// 7. IMPORT TYPE

console.log("Ejemplo 7: import type");

// import type { Punto } from "./geometry.js";

// import type sirve para importar solo tipos.
// No genera una importación de valor en JavaScript.

console.log("Importación de tipos");


// 8. UNKNOWN FRENTE A ANY

console.log("Ejemplo 8: unknown");

const dato: unknown = "Hola TypeScript";

if (typeof dato === "string") {
  console.log(dato.toUpperCase());
}

// unknown obliga a comprobar el tipo antes de usarlo.
// Es más seguro que any.


// 9. INTERFACES

console.log("Ejemplo 9: Interfaces");

interface Producto {
  nombre: string;
  precio: number;
}

const producto: Producto = {
  nombre: "Teclado",
  precio: 30
};

console.log(producto.nombre, producto.precio);


// 10. UNIONES DE TIPOS

console.log("Ejemplo 10: Uniones");

type Estado = "pendiente" | "completado";

const estado: Estado = "pendiente";

console.log(estado);

// Solo se permiten los valores definidos en la unión.
