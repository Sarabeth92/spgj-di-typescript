
export {};

// BÁSICOS 

/* 1. Declara una interface Libro con titulo y autor (string), paginas (number) y leido (boolean). 
Crea un array biblioteca: Libro[] con tres libros. */

console.log("Ejercicio 1: ");

interface Libro {
  titulo: string;
  autor: string;
  paginas: number;
  leido: boolean;
  readonly isbn: string;
  valoracion?: number;
}

const biblioteca: Libro[] = [
  {
    titulo: "El príncipe cruel",
    autor: "Holly Black",
    paginas: 320,
    leido: true,
    isbn: "9780000000001",
    valoracion: 5,
  },
  {
    titulo: "La reina de nada",
    autor: "Holly Black",
    paginas: 336,
    leido: true,
    isbn: "9780000000002",
    valoracion: 4,
  },
  {
    titulo: "El rey malvado",
    autor: "Holly Black",
    paginas: 336,
    leido: false,
    isbn: "9780000000003",
  },
];

console.log(biblioteca);


/* 2. Añade a Libro una propiedad readonly isbn: string y una opcional valoracion?: number. 
Actualiza los tres libros e intenta modificar el isbn de uno de ellos; deja el error comentado. */

console.log("Ejercicio 2: ");

// Las propiedades isbn y valoracion ya están añadidas
// a la interfaz y a los libros del ejercicio anterior.

// biblioteca[0]!.isbn = "123456789";
// Error TS2540: Cannot assign to 'isbn' because it is a read-only property.

console.log(biblioteca[0]);


/* 3. Declara interface LibroDigital extends Libro con formato: string y tamanoMB: number. 
Crea uno y pásalo a una función resumen(libro: Libro): string. Explica en un comentario por qué lo acepta. */

console.log("Ejercicio 3: ");

interface LibroDigital extends Libro {
  formato: string;
  tamanoMB: number;
}

const libroDigital: LibroDigital = {
  titulo: "El príncipe cruel",
  autor: "Holly Black",
  paginas: 320,
  leido: true,
  isbn: "9780000000004",
  formato: "EPUB",
  tamanoMB: 2.5,
};

function resumen(libro: Libro): string {
  return `${libro.titulo}, de ${libro.autor} (${libro.paginas} páginas)`;
}

console.log(resumen(libroDigital));

/* TypeScript acepta LibroDigital porque extiende Libro y tiene todas sus propiedades obligatorias.
Las propiedades adicionales formato y tamanoMB no impiden utilizarlo como Libro. */


/* 4. Declara con type un alias Identificador = string | number y una tupla Rango = [number, number]. 
Usa ambos en variables. */

console.log("Ejercicio 4: ");

type Identificador = string | number;
type Rango = [number, number];

const identificador: Identificador = "LIB001";
const rango: Rango = [1, 100];

console.log(identificador);
console.log(rango);


/* 5. Escribe interface Reproductor con una propiedad volumen y los métodos subir(): void, bajar(): void 
y silenciar(): boolean. Implementa un objeto que la cumpla. */

console.log("Ejercicio 5: ");

interface Reproductor {
  volumen: number;
  subir(): void;
  bajar(): void;
  silenciar(): boolean;
}

const reproductor: Reproductor = {
  volumen: 50,

  subir(): void {
    this.volumen++;
  },

  bajar(): void {
    this.volumen--;
  },

  silenciar(): boolean {
    this.volumen = 0;
    return true;
  },
};

reproductor.subir();
console.log(reproductor.volumen); // 51

reproductor.bajar();
console.log(reproductor.volumen); // 50

console.log(reproductor.silenciar()); // true
console.log(reproductor.volumen); // 0


// PARA PENSAR 

/* 6. Predice cuáles de estas asignaciones compilan antes de probarlas y explica cada fallo 
en un comentario:

interface Punto { x: number; y: number }

const a: Punto = { x: 1, y: 2 };
const b: Punto = { x: 1 };
const c: Punto = { x: 1, y: 2, z: 3 };
const objeto = { x: 1, y: 2, z: 3 };
const d: Punto = objeto;  */

console.log("Ejercicio 6: ");

interface Punto {
  x: number;
  y: number;
}

const a: Punto = { x: 1, y: 2 };

// const b: Punto = { x: 1 };
// Error TS2741: Property 'y' is missing in type '{ x: number; }'
// but required in type 'Punto'.

// const c: Punto = { x: 1, y: 2, z: 3 };
// Error TS2353: Object literal may only specify known properties,
// and 'z' does not exist in type 'Punto'.

const objeto = { x: 1, y: 2, z: 3 };
const d: Punto = objeto;

/* a compila porque tiene todas las propiedades de Punto.

b no compila porque le falta la propiedad obligatoria y.

c no compila porque estamos asignando directamente
un objeto literal con una propiedad adicional z.

d sí compila porque objeto ya está declarado y tiene
todas las propiedades necesarias de Punto.

TypeScript utiliza tipado estructural. */

console.log(a);
console.log(d);


/* 7. Persona está declarada dos veces. ¿Compila? ¿Qué tipo tiene ana al final? Reescribe lo mismo 
con type y anota qué ocurre.

interface Persona { nombre: string }
interface Persona { edad: number }
const ana: Persona = { nombre: "Ana", edad: 30 };  */

console.log("Ejercicio 7: ");

interface Persona {
  nombre: string;
}

interface Persona {
  edad: number;
}

const ana: Persona = {
  nombre: "Ana",
  edad: 30,
};

console.log(ana);

/*Sí compila.

TypeScript fusiona las dos declaraciones de Persona.
Por eso ana debe tener tanto nombre como edad. */

// Con type no se pueden repetir nombres:

type PersonaNombre = {
  nombre: string;
};

type PersonaEdad = {
  edad: number;
};

// type PersonaNombre = { edad: number };
// Error TS2300: Duplicate identifier 'PersonaNombre'.

// Para combinarlos podemos utilizar una intersección.
type PersonaCompleta = PersonaNombre & PersonaEdad;

const otraPersona: PersonaCompleta = {
  nombre: "Luis",
  edad: 25,
};

console.log(otraPersona);


/* 8. Escribe la misma forma de objeto (Coche con marca, modelo y anio) una vez con interface 
y otra con type. Declara una variable de cada uno y asigna una a la otra en ambos sentidos. 
Explica en un comentario por qué funciona. */

console.log("Ejercicio 8: ");

interface Coche {
  marca: string;
  modelo: string;
  anio: number;
}

type TipoCoche = {
  marca: string;
  modelo: string;
  anio: number;
};

let coche1: Coche = {
  marca: "Ford",
  modelo: "Focus",
  anio: 2018,
};

let coche2: TipoCoche = {
  marca: "Seat",
  modelo: "Ibiza",
  anio: 2020,
};

// Asignación en ambos sentidos.
coche1 = coche2;
coche2 = coche1;

console.log(coche1);
console.log(coche2);

/* Las asignaciones funcionan porque TypeScript utiliza tipado estructural. No importa que uno 
esté definido con interface y otro con type: ambos tienen las mismas propiedades y tipos. */


// RETO 

/* 9. Modela un pequeño sistema de pedidos con tipos:

interface Cliente con id (readonly), nombre y email opcional.
interface LineaPedido con producto (string), cantidad y precioUnitario.
interface Pedido con id (readonly), cliente: Cliente, lineas: LineaPedido[] y fecha: Date.
type EstadoPedido = "pendiente" | "enviado" | "entregado" y añade estado: EstadoPedido a Pedido.
Escribe totalPedido(pedido: Pedido): number y resumenPedido(pedido: Pedido): string que devuelva algo 
como "Pedido 7 de Ana: 3 líneas, 128.47 € (enviado)". Crea un pedido de prueba e imprime el resumen. 
Demuestra con dos líneas comentadas que TypeScript rechaza un estado inexistente ("perdido") 
y un pedido sin fecha. */

console.log("Ejercicio 9: ");

interface Cliente {
  readonly id: number;
  nombre: string;
  email?: string;
}

interface LineaPedido {
  producto: string;
  cantidad: number;
  precioUnitario: number;
}

type EstadoPedido = "pendiente" | "enviado" | "entregado";

interface Pedido {
  readonly id: number;
  cliente: Cliente;
  lineas: LineaPedido[];
  fecha: Date;
  estado: EstadoPedido;
}

function totalPedido(pedido: Pedido): number {
  return pedido.lineas.reduce(
    (total, linea) => total + linea.cantidad * linea.precioUnitario,
    0
  );
}

function resumenPedido(pedido: Pedido): string {
  const total = totalPedido(pedido).toFixed(2);

  return `Pedido ${pedido.id} de ${pedido.cliente.nombre}: ${pedido.lineas.length} líneas, ${total} € (${pedido.estado})`;
}

const pedido: Pedido = {
  id: 7,
  cliente: {
    id: 1,
    nombre: "Ana",
    email: "ana@email.com",
  },
  lineas: [
    { producto: "Teclado", cantidad: 1, precioUnitario: 49.99 },
    { producto: "Ratón", cantidad: 2, precioUnitario: 19.99 },
    { producto: "Alfombrilla", cantidad: 1, precioUnitario: 38.50 },
  ],
  fecha: new Date("2026-11-04"),
  estado: "enviado",
};

console.log(resumenPedido(pedido));

// Estado incorrecto:
// pedido.estado = "perdido";
// Error TS2322: Type '"perdido"' is not assignable to type 'EstadoPedido'.

// Pedido sin fecha:
// const pedidoSinFecha: Pedido = { ...pedido, fecha: undefined };
// Error TS2322: Type 'undefined' is not assignable to type 'Date'.

/* TypeScript rechaza "perdido" porque no pertenece a los valores permitidos de EstadoPedido.
También rechaza un pedido sin fecha porque fecha es una propiedad obligatoria de tipo Date. */
