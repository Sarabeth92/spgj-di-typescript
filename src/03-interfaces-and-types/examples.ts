
export {};

// 1. Interfaces
console.log("1. Interfaces");

// Una interfaz define las propiedades y tipos de un objeto.
interface Persona {
  nombre: string;
  edad: number;
}

const ana: Persona = {
  nombre: "Ana",
  edad: 30,
};

function saludar(persona: Persona): string {
  return `Hola, ${persona.nombre}`;
}

console.log(saludar(ana));


// 2. Propiedades opcionales y readonly
console.log("2. Propiedades opcionales y readonly");

interface Producto {
  readonly id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
}

const teclado: Producto = {
  id: 1,
  nombre: "Teclado",
  precio: 49.99,
};

teclado.precio = 44.99;

// teclado.id = 2; // Error: id es de solo lectura.

console.log(teclado);
console.log(teclado.descripcion?.length); // undefined


// 3. Extender interfaces
console.log("3. Extender interfaces");

// extends permite añadir propiedades a otra interfaz.
interface Empleado extends Persona {
  puesto: string;
  salario: number;
}

const luis: Empleado = {
  nombre: "Luis",
  edad: 41,
  puesto: "Desarrollador",
  salario: 32000,
};

console.log(luis);
console.log(saludar(luis)); // Empleado también cumple Persona.


// 4. Métodos en interfaces
console.log("4. Métodos en interfaces");

interface Contador {
  valor: number;
  incrementar(): void;
  sumar(cantidad: number): number;
}

const contador: Contador = {
  valor: 0,

  incrementar() {
    this.valor++;
  },

  sumar(cantidad) {
    this.valor += cantidad;
    return this.valor;
  },
};

contador.incrementar();
console.log(contador.valor); // 1

console.log(contador.sumar(5)); // 6


// 5. Alias de tipo
console.log("5. Alias de tipo");

// type también permite describir objetos.
type Punto = {
  x: number;
  y: number;
};

const origen: Punto = {
  x: 0,
  y: 0,
};

console.log(origen);


// 6. Uniones, tuplas y funciones con type
console.log("6. Uniones, tuplas y funciones con type");

type Identificador = string | number;
type Coordenada = [number, number];
type Callback = (error: Error | null) => void;
type Estado = "cargando" | "listo" | "error";

const id: Identificador = "ABC123";
const posicion: Coordenada = [43.36, -5.85];
const estado: Estado = "listo";

const callback: Callback = (error) => {
  if (error) {
    console.log(error.message);
  } else {
    console.log("Sin errores");
  }
};

console.log(id);
console.log(posicion);
console.log(estado);
callback(null);


// 7. Intersección de tipos
console.log("7. Intersección de tipos");

// & combina las propiedades de varios tipos.
type ConNombre = {
  nombre: string;
};

type ConEdad = {
  edad: number;
};

type PersonaCompleta = ConNombre & ConEdad;

const personaCompleta: PersonaCompleta = {
  nombre: "Sara",
  edad: 30,
};

console.log(personaCompleta);


// 8. Tipado estructural
console.log("8. Tipado estructural");

// TypeScript comprueba la forma del objeto, no su nombre.
const punto3D = {
  x: 1,
  y: 2,
  z: 3,
};

function distancia(punto: Punto): number {
  return Math.sqrt(punto.x ** 2 + punto.y ** 2);
}

console.log(distancia(punto3D)); // 2.236...

// distancia({ x: 1, y: 2, z: 3 });
// Error: z no existe en el tipo Punto.


// 9. Firmas de índice
console.log("9. Firmas de índice");

// Permiten definir objetos con propiedades de nombre desconocido.
interface Diccionario {
  [palabra: string]: string;
}

const traducciones: Diccionario = {
  hola: "hello",
  adios: "goodbye",
};

traducciones.gracias = "thanks";

// traducciones.numero = 42;
// Error: number no es asignable a string.

console.log(traducciones);


// 10. Diferencia entre interface y type
console.log("10. Diferencia entre interface y type");

// interface se utiliza habitualmente para describir objetos.
interface Animal {
  nombre: string;
  edad: number;
}

// type permite crear uniones de valores.
type TipoAnimal = "mamifero" | "ave" | "reptil";

const animal: Animal = {
  nombre: "Búho",
  edad: 3,
};

const tipoAnimal: TipoAnimal = "ave";

console.log(animal);
console.log(tipoAnimal);
