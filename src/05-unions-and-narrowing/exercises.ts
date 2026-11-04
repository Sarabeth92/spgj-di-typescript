export {};

// BÁSICOS 

/* 1. Escribe formatear(valor: string | number): string que devuelva el texto en mayúsculas 
o el número con dos decimales, según el tipo. */

console.log("Ejercicio 1: ");

function formatear(valor: string | number): string {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  }

  return valor.toFixed(2);
}

console.log(formatear("hola"));
console.log(formatear(3.14159));


/* 2. Declara type Talla = "S" | "M" | "L" | "XL" y una función precioPorTalla(talla: Talla): number. 
Intenta llamarla con "XXL" y deja el error comentado. */

console.log("Ejercicio 2: ");

type Talla = "S" | "M" | "L" | "XL";

function precioPorTalla(talla: Talla): number {
  switch (talla) {
    case "S":
      return 10;
    case "M":
      return 12;
    case "L":
      return 14;
    case "XL":
      return 16;
  }
}

console.log(precioPorTalla("S"));
console.log(precioPorTalla("XL"));

// console.log(precioPorTalla("XXL"));
// Error: "XXL" no es asignable al tipo Talla.


/* 3. Escribe longitud(valor: string | string[]): number que devuelva la longitud del texto 
o el número de elementos del array. Pista: Array.isArray también estrecha. */

console.log("Ejercicio 3: ");

function longitud(valor: string | string[]): number {
  if (Array.isArray(valor)) {
    return valor.length;
  }

  return valor.length;
}

console.log(longitud("TypeScript"));
console.log(longitud(["Ana", "Luis", "Sara"]));


/* 4. Escribe primerElemento(lista: number[]): number | undefined y úsala de tres formas: con if, 
con ?. y con ??. */

console.log("Ejercicio 4: ");

function primerElemento(lista: number[]): number | undefined {
  return lista[0];
}

const primero = primerElemento([10, 20, 30]);
const vacio = primerElemento([]);

// Con if.
if (primero !== undefined) {
  console.log(primero);
}

// Con encadenamiento opcional.
console.log(primero?.toFixed(2));
console.log(vacio?.toFixed(2));

// Con coalescencia nula.
console.log(primero ?? 0);
console.log(vacio ?? 0);


/* 5. Declara interface Coche { ruedas: 4; marca: string } e interface Moto { ruedas: 2; marca: string }, 
y una función describir(v: Coche | Moto) que use el número de ruedas para decir qué es. */

console.log("Ejercicio 5: ");

interface Coche {
  ruedas: 4;
  marca: string;
}

interface Moto {
  ruedas: 2;
  marca: string;
}

function describir(v: Coche | Moto): string {
  if (v.ruedas === 4) {
    return `Es un coche de la marca ${v.marca}`;
  }

  return `Es una moto de la marca ${v.marca}`;
}

const coche: Coche = { ruedas: 4, marca: "Ford" };
const moto: Moto = { ruedas: 2, marca: "Honda" };

console.log(describir(coche));
console.log(describir(moto));


// PARA PENSAR 

/*6. Predice el tipo de x en cada línea marcada antes de comprobarlo con el ratón:

function f(x: st ring | number | null) {
  if (x === null) return;
  // (a) x es …
  if (typeof x === "number") {
    // (b) x es …
    return;
  }
  // (c) x es …
}  */

console.log("Ejercicio 6: ");

function f(x: string | number | null): void {
  if (x === null) return;

  // (a) x es string | number.

  if (typeof x === "number") {
    // (b) x es number.
    return;
  }

  // (c) x es string.
}

f("hola");
f(42);
f(null);

/* TypeScript va descartando tipos según las condiciones. Primero descarta null.
Después, dentro del if, sabe que x es number. Al salir del if, como esa rama termina con return,
solo queda el tipo string. */


/* 7. Este código compila con let pero no con const… o al revés. Averigua cuál, explica por qué 
y arréglalo sin cambiar Direccion:

type Direccion = "norte" | "sur";
let d = "norte";
const rumbo: Direccion = d;  */

console.log("Ejercicio 7: ");

type Direccion = "norte" | "sur";

// let d = "norte";
// const rumbo: Direccion = d;

/* Con let, TypeScript infiere string porque la variable puede cambiar a cualquier cadena.
Con const, TypeScript infiere el literal "norte", que sí pertenece a Direccion. */

const d = "norte";
const rumbo: Direccion = d;

console.log(rumbo);

// Otra solución sería:
// let d2: Direccion = "norte";


/* 8. Modela con una unión discriminada Resultado los dos desenlaces de una operación: 
{ ok: true; valor: number } y { ok: false; error: string }. Escribe dividir(a: number, b: number): 
Resultado y una función que la use e imprima el valor o el error. 
Explica en un comentario qué ventaja tiene frente a lanzar excepciones. */

console.log("Ejercicio 8: ");

type Resultado =
  | { ok: true; valor: number }
  | { ok: false; error: string };

function dividir(a: number, b: number): Resultado {
  if (b === 0) {
    return {
      ok: false,
      error: "No se puede dividir entre cero",
    };
  }

  return {
    ok: true,
    valor: a / b,
  };
}

function mostrarResultado(resultado: Resultado): void {
  if (resultado.ok) {
    console.log(`Resultado: ${resultado.valor}`);
  } else {
    console.log(`Error: ${resultado.error}`);
  }
}

mostrarResultado(dividir(10, 2));
mostrarResultado(dividir(10, 0));

/* La unión discriminada permite representar tanto el resultado correcto como el error mediante tipos.
Así, TypeScript obliga a comprobar si la operación ha tenido éxito antes de acceder a valor o error.
A diferencia de lanzar excepciones, el error forma parte explícita del tipo de retorno. */


/* 9. Añade Triangulo (tipo: "triangulo", base, altura) al ejemplo de Figura del apartado sin tocar 
la función area. Observa dónde aparece el error gracias al default: never, y después completa el case. */

console.log("Ejercicio 9: ");

interface Circulo {
  tipo: "circulo";
  radio: number;
}

interface Rectangulo {
  tipo: "rectangulo";
  base: number;
  altura: number;
}

interface Triangulo {
  tipo: "triangulo";
  base: number;
  altura: number;
}

type Figura = Circulo | Rectangulo | Triangulo;

function area(figura: Figura): number {
  switch (figura.tipo) {
    case "circulo":
      return Math.PI * figura.radio ** 2;

    case "rectangulo":
      return figura.base * figura.altura;

    case "triangulo":
      return (figura.base * figura.altura) / 2;

    default: {
      const nunca: never = figura;
      throw new Error(
        `Figura desconocida: ${JSON.stringify(nunca)}`
      );
    }
  }
}

/* Antes de añadir el case "triangulo", TypeScript detectaría un error en:

const nunca: never = figura;

Porque figura todavía podría ser Triangulo y no sería asignable al tipo never.
Al añadir el case, todos los tipos quedan cubiertos. */

console.log(area({ tipo: "circulo", radio: 2 }));
console.log(area({ tipo: "rectangulo", base: 3, altura: 4 }));
console.log(area({ tipo: "triangulo", base: 6, altura: 4 }));


// RETO
/* 10. Modela el estado de un formulario de login con una unión discriminada de cuatro miembros: 
inactivo, enviando (con intentos: number), exito (con usuario: string y token: string) 
y fallo (con mensaje: string e intentos: number).

Escribe:

describirEstado(e: EstadoLogin): string con switch y comprobación exhaustiva.
puedeReintentar(e: EstadoLogin): boolean, que solo es true en fallo con menos de 3 intentos.
Una guarda esExito(e: EstadoLogin): e is … y úsala con filter sobre un array de estados para obtener 
solo los tokens.
Comprueba con dos líneas comentadas que TypeScript rechaza acceder a token fuera del estado exito 
y un estado con nombre inexistente. */

console.log("Ejercicio 10: ");

interface LoginInactivo {
  estado: "inactivo";
}

interface LoginEnviando {
  estado: "enviando";
  intentos: number;
}

interface LoginExito {
  estado: "exito";
  usuario: string;
  token: string;
}

interface LoginFallo {
  estado: "fallo";
  mensaje: string;
  intentos: number;
}

type EstadoLogin =
  | LoginInactivo
  | LoginEnviando
  | LoginExito
  | LoginFallo;


// Describir el estado con comprobación exhaustiva.
function describirEstado(e: EstadoLogin): string {
  switch (e.estado) {
    case "inactivo":
      return "El formulario está inactivo";

    case "enviando":
      return `Enviando datos. Intento ${e.intentos}`;

    case "exito":
      return `Bienvenido, ${e.usuario}`;

    case "fallo":
      return `Error: ${e.mensaje}. Intentos: ${e.intentos}`;

    default: {
      const nunca: never = e;
      throw new Error(
        `Estado desconocido: ${JSON.stringify(nunca)}`
      );
    }
  }
}


// Comprobar si se puede reintentar.
function puedeReintentar(e: EstadoLogin): boolean {
  return e.estado === "fallo" && e.intentos < 3;
}


// Guarda de tipo para identificar estados de éxito.
function esExito(e: EstadoLogin): e is LoginExito {
  return e.estado === "exito";
}


// Array de estados de prueba.
const estados: EstadoLogin[] = [
  { estado: "inactivo" },
  { estado: "enviando", intentos: 1 },
  { estado: "exito", usuario: "Ana", token: "abc123" },
  { estado: "fallo", mensaje: "Contraseña incorrecta", intentos: 2 },
  { estado: "exito", usuario: "Luis", token: "xyz789" },
  { estado: "fallo", mensaje: "Demasiados intentos", intentos: 3 },
];


// Mostrar las descripciones.
estados.forEach(e => {
  console.log(describirEstado(e));
});


// Comprobar los reintentos.
console.log(puedeReintentar(estados[3]!)); // true
console.log(puedeReintentar(estados[5]!)); // false


// Filtrar únicamente los estados de éxito.
const exitos = estados.filter(esExito);

// TypeScript sabe que exitos es LoginExito[].
const tokens = exitos.map(e => e.token);

console.log(tokens);


// Errores de tipos solicitados.

// console.log(estados[0]!.token);
// Error: Property 'token' does not exist on type 'EstadoLogin'.

// const estadoInvalido: EstadoLogin = { estado: "bloqueado" };
// Error: "bloqueado" no pertenece a los estados permitidos.
