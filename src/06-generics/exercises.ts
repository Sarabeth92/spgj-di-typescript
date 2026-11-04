
export {};

// BÁSICOS 

/* 1. Escribe ultimo<T>(lista: T[]): T | undefined y comprueba pasando el ratón que 
devuelve number | undefined para un array de números y string | undefined para uno de textos. */

console.log("Ejercicio 1: ");

function ultimo<T>(lista: T[]): T | undefined {
  return lista[lista.length - 1];
}

const ultimoNumero = ultimo([1, 2, 3]);
const ultimoTexto = ultimo(["Ana", "Luis", "Sara"]);

// ultimoNumero: number | undefined
// ultimoTexto: string | undefined

console.log(ultimoNumero);
console.log(ultimoTexto);


/* 2. Escribe envolver<T>(valor: T): { valor: T; fecha: Date } y úsala con un número, un texto 
y un objeto. */

console.log("Ejercicio 2: ");

function envolver<T>(valor: T): { valor: T; fecha: Date } {
  return {
    valor,
    fecha: new Date()
  };
}

console.log(envolver(42));
console.log(envolver("Hola"));
console.log(envolver({ nombre: "Ana", edad: 25 }));


/* 3. Declara interface Pila<T> con elementos: T[], apilar(e: T): void, desapilar(): T | undefined y 
tamano(): number. Implementa una Pila<number> como objeto literal. */

console.log("Ejercicio 3: ");

interface Pila<T> {
  elementos: T[];
  apilar(e: T): void;
  desapilar(): T | undefined;
  tamano(): number;
}

const pilaNumeros: Pila<number> = {
  elementos: [],

  apilar(e: number): void {
    this.elementos.push(e);
  },

  desapilar(): number | undefined {
    return this.elementos.pop();
  },

  tamano(): number {
    return this.elementos.length;
  }
};

pilaNumeros.apilar(10);
pilaNumeros.apilar(20);
pilaNumeros.apilar(30);

console.log(pilaNumeros.elementos);
console.log(pilaNumeros.tamano());
console.log(pilaNumeros.desapilar());
console.log(pilaNumeros.elementos);


/* 4. Escribe filtrarPor<T extends { activo: boolean }>(lista: T[]): T[] que devuelva solo los 
elementos activos. Pruébala con usuarios y con productos que tengan esa propiedad. */

console.log("Ejercicio 4: ");

function filtrarPor<T extends { activo: boolean }>(lista: T[]): T[] {
  return lista.filter(elemento => elemento.activo);
}

const usuariosActivos = [
  { nombre: "Ana", activo: true },
  { nombre: "Luis", activo: false },
  { nombre: "Sara", activo: true }
];

const productosActivos = [
  { nombre: "Teclado", precio: 25, activo: true },
  { nombre: "Ratón", precio: 15, activo: false },
  { nombre: "Monitor", precio: 150, activo: true }
];

console.log(filtrarPor(usuariosActivos));
console.log(filtrarPor(productosActivos));


/* 5. Usa Partial<Usuario> para escribir fusionar(base: Usuario, cambios: Partial<Usuario>): Usuario. */

console.log("Ejercicio 5: ");

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  activo: boolean;
}

function fusionar(
  base: Usuario,
  cambios: Partial<Usuario>
): Usuario {
  return { ...base, ...cambios };
}

const usuarioBase: Usuario = {
  id: 1,
  nombre: "Ana",
  email: "ana@correo.com",
  activo: true
};

const usuarioModificado = fusionar(usuarioBase, {
  nombre: "Sara",
  activo: false
});

console.log(usuarioBase);
console.log(usuarioModificado);


// PARA PENSAR

/* 6. Esta función compila pero pierde información. Explica en un comentario qué tipo devuelve 
resultado y reescríbela con un genérico para que sea string[]:

function duplicar(lista: any[]): any[] {
  return [...lista, ...lista];
}
const resultado = duplicar(["a", "b"]);  */

console.log("Ejercicio 6: ");

// Versión original:
function duplicarAny(lista: any[]): any[] {
  return [...lista, ...lista];
}

const resultadoAny = duplicarAny(["a", "b"]);

// resultadoAny es any[].
// TypeScript pierde la información de que contiene strings.

console.log(resultadoAny);


// Versión genérica:
function duplicar<T>(lista: T[]): T[] {
  return [...lista, ...lista];
}

const resultado = duplicar(["a", "b"]);

// resultado es string[] gracias a la inferencia de T.

console.log(resultado);


/* 7. Escribe agruparPor<T, K extends keyof T>(lista: T[], campo: K): Map<T[K], T[]> que agrupe los 
elementos por el valor de un campo. Pruébala agrupando productos por categoria. ¿Qué tipo tiene 
la clave del Map? */

console.log("Ejercicio 7: ");

function agruparPor<T, K extends keyof T>(
  lista: T[],
  campo: K
): Map<T[K], T[]> {
  const grupos = new Map<T[K], T[]>();

  for (const elemento of lista) {
    const clave = elemento[campo];
    const grupo = grupos.get(clave);

    if (grupo) {
      grupo.push(elemento);
    } else {
      grupos.set(clave, [elemento]);
    }
  }

  return grupos;
}

const productos = [
  { nombre: "Teclado", categoria: "Informática" },
  { nombre: "Ratón", categoria: "Informática" },
  { nombre: "Mesa", categoria: "Muebles" }
];

const productosAgrupados = agruparPor(productos, "categoria");

// La clave del Map es string porque categoria es string.
// El tipo completo es Map<string, typeof productos>.

console.log(productosAgrupados);


/* 8. Con interface Usuario del apartado, declara usando solo utility types 
(sin repetir propiedades): UsuarioSinEmail, Credenciales (solo email y un nuevo campo… 
¿se puede añadir con Pick? Si no, combina con &), y UsuarioSoloLectura. */

console.log("Ejercicio 8: ");

type UsuarioSinEmail = Omit<Usuario, "email">;

type Credenciales = Pick<Usuario, "email"> & {
  password: string;
};

type UsuarioSoloLectura = Readonly<Usuario>;

const usuarioSinEmail: UsuarioSinEmail = {
  id: 1,
  nombre: "Ana",
  activo: true
};

const credenciales: Credenciales = {
  email: "ana@correo.com",
  password: "123456"
};

const usuarioSoloLectura: UsuarioSoloLectura = {
  id: 2,
  nombre: "Luis",
  email: "luis@correo.com",
  activo: true
};

console.log(usuarioSinEmail);
console.log(credenciales);
console.log(usuarioSoloLectura);

// usuarioSoloLectura.nombre = "Pedro";
// Error: no se puede modificar una propiedad readonly.

/* Pick solo permite seleccionar propiedades que ya existen.
Para añadir password, he combinado Pick con &. */


/* 9. ¿Por qué Record<Rol, string[]> da error si olvidas una de las tres claves, y Record<string, 
string[]> no? Escribe ambos casos y explica la diferencia en un comentario. */

console.log("Ejercicio 9: ");

type Rol = "admin" | "editor" | "usuario";

// const permisosIncorrectos: Record<Rol, string[]> = {
//   admin: ["crear", "eliminar"],
//   editor: ["editar"]
// };

// Error: falta la propiedad usuario.

const permisos: Record<Rol, string[]> = {
  admin: ["crear", "editar", "eliminar"],
  editor: ["editar"],
  usuario: ["leer"]
};

const permisosLibres: Record<string, string[]> = {
  admin: ["crear", "eliminar"],
  editor: ["editar"]
};

console.log(permisos);
console.log(permisosLibres);

/* Record<Rol, string[]> exige las tres claves porque Rol es una unión de tres valores literales.
Record<string, string[]> permite cualquier clave de tipo string y no exige nombres concretos. */


// RETO 

/* 10. Vuelve al pipe del apartado de funciones y escríbelo una sola vez de forma genérica: 
pipe<T>(...fns: Array<(x: T) => T>): (x: T) => T. Comprueba que sirve tanto para números como 
para textos y que sigue rechazando mezclas.

Después escribe mapearObjeto<T, R>(objeto: Record<string, T>, fn: (valor: T) => R): Record<string, R>
que aplique fn a cada valor manteniendo las claves:

mapearObjeto({ a: 1, b: 2 }, n => n * 10);         // { a: 10, b: 20 }
mapearObjeto({ x: "hola" }, s => s.length);         // { x: 4 }

Pista: Object.entries y Object.fromEntries, o un for...in acumulando en un objeto anotado 
como Record<string, R>. */

console.log("Ejercicio 10: ");


// Pipe genérico.
function pipe<T>(
  ...fns: Array<(x: T) => T>
): (x: T) => T {
  return (valor: T): T => {
    return fns.reduce(
      (resultado, fn) => fn(resultado),
      valor
    );
  };
}


// Pipe con números.
const transformarNumeros = pipe<number>(
  n => n + 1,
  n => n * 2,
  n => n - 3
);

console.log(transformarNumeros(5)); // 9


// Pipe con textos.
const transformarTextos = pipe<string>(
  texto => texto.trim(),
  texto => texto.toUpperCase(),
  texto => texto + "!"
);

console.log(transformarTextos(" hola ")); // HOLA!


// No se pueden mezclar tipos.
// pipe<number>(n => n + 1, texto => texto.toUpperCase());

// Error: toUpperCase no existe en number.


// Mapear los valores de un objeto.
function mapearObjeto<T, R>(
  objeto: Record<string, T>,
  fn: (valor: T) => R
): Record<string, R> {
  const resultado: Record<string, R> = {};

  for (const clave in objeto) {
    if (Object.prototype.hasOwnProperty.call(objeto, clave)) {
      resultado[clave] = fn(objeto[clave]!);
    }
  }

  return resultado;
}


// Transformar números.
const numerosTransformados = mapearObjeto(
  { a: 1, b: 2 },
  n => n * 10
);

console.log(numerosTransformados);


// Transformar textos en sus longitudes.
const longitudes = mapearObjeto(
  { x: "hola" },
  s => s.length
);

console.log(longitudes);
