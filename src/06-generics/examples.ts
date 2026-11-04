
export {};

// 1. El problema de no utilizar genéricos
console.log("1. El problema de no utilizar genéricos");

function primeroNumero(lista: number[]): number | undefined {
  return lista[0];
}

function primeroTexto(lista: string[]): string | undefined {
  return lista[0];
}

console.log(primeroNumero([1, 2, 3]));
console.log(primeroTexto(["a", "b"]));

// Con any se pierde la comprobación de tipos.
function primeroAny(lista: any[]): any {
  return lista[0];
}

const valorAny = primeroAny(["a", "b"]);
console.log(valorAny);

// valorAny.foo.bar;
// TypeScript no detecta el error por utilizar any,
// pero provocaría un error durante la ejecución.


// 2. Funciones genéricas
console.log("2. Funciones genéricas");

function primero<T>(lista: T[]): T | undefined {
  return lista[0];
}

const n = primero([1, 2, 3]);
const s = primero(["a", "b"]);
const v = primero<boolean>([]);

console.log(n);
console.log(s);
console.log(v);

// TypeScript infiere T según el argumento.
// n: number | undefined
// s: string | undefined
// v: boolean | undefined


// 3. Varios parámetros de tipo
console.log("3. Varios parámetros de tipo");

function emparejar<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

const par = emparejar("edad", 30);
const otroPar = emparejar(true, "activo");

console.log(par);
console.log(otroPar);


// 4. Interfaces genéricas
console.log("4. Interfaces genéricas");

interface Caja<T> {
  contenido: T;
  etiqueta: string;
}

const cajaNumeros: Caja<number> = {
  contenido: 42,
  etiqueta: "respuesta",
};

const cajaLista: Caja<string[]> = {
  contenido: ["a", "b"],
  etiqueta: "letras",
};

console.log(cajaNumeros);
console.log(cajaLista);


// 5. Respuestas genéricas de una API
console.log("5. Respuestas genéricas de una API");

interface Respuesta<T> {
  ok: boolean;
  datos: T;
  mensaje?: string;
}

interface Usuario {
  id: number;
  nombre: string;
}

const r1: Respuesta<Usuario> = {
  ok: true,
  datos: { id: 1, nombre: "Ana" },
};

const r2: Respuesta<Usuario[]> = {
  ok: true,
  datos: [
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" },
  ],
};

console.log(r1);
console.log(r2);


// 6. Tipos genéricos con valores por defecto
console.log("6. Tipos genéricos con valores por defecto");

type Resultado<T, E = Error> =
  | { ok: true; valor: T }
  | { ok: false; error: E };

const bien: Resultado<number> = {
  ok: true,
  valor: 7,
};

const mal: Resultado<number> = {
  ok: false,
  error: new Error("fallo"),
};

const malTexto: Resultado<number, string> = {
  ok: false,
  error: "fallo",
};

console.log(bien);
console.log(mal);
console.log(malTexto);


// 7. Restricciones con extends
console.log("7. Restricciones con extends");

function longitud<T extends { length: number }>(valor: T): number {
  return valor.length;
}

console.log(longitud("hola"));
console.log(longitud([1, 2, 3]));
console.log(longitud({ length: 9 }));

// longitud(42);
// Error: number no tiene la propiedad length.


// 8. Buscar objetos por id
console.log("8. Buscar objetos por id");

function buscarPorId<T extends { id: number }>(
  lista: T[],
  id: number
): T | undefined {
  return lista.find(item => item.id === id);
}

const usuarios = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Luis" },
];

const ana = buscarPorId(usuarios, 1);
const inexistente = buscarPorId(usuarios, 99);

console.log(ana);
console.log(inexistente);


// 9. keyof y acceso a propiedades
console.log("9. keyof y acceso a propiedades");

function obtener<T, K extends keyof T>(
  objeto: T,
  clave: K
): T[K] {
  return objeto[clave];
}

const usuario = {
  id: 1,
  nombre: "Ana",
  activo: true,
};

console.log(obtener(usuario, "nombre"));
console.log(obtener(usuario, "activo"));
console.log(obtener(usuario, "id"));

// obtener(usuario, "email");
// Error: email no es una propiedad de usuario.


// 10. Ordenar objetos por una propiedad
console.log("10. Ordenar objetos por una propiedad");

function ordenarPor<T, K extends keyof T>(
  lista: T[],
  campo: K
): T[] {
  return [...lista].sort((a, b) =>
    a[campo] > b[campo] ? 1 : -1
  );
}

console.log(ordenarPor(usuarios, "nombre"));
console.log(ordenarPor(usuarios, "id"));

// ordenarPor(usuarios, "edad");
// Error: edad no es una propiedad de los objetos.


// 11. Array como tipo genérico
console.log("11. Array como tipo genérico");

const nums: Array<number> = [1, 2, 3];

const dobles = nums.map(n => n * 2);
const textos = nums.map(n => `Número ${n}`);

console.log(nums);
console.log(dobles);
console.log(textos);

// Array<number> equivale a number[].
// map también utiliza genéricos para inferir
// el tipo de los elementos del nuevo array.


// 12. Partial<T>
console.log("12. Partial<T>");

interface UsuarioCompleto {
  id: number;
  nombre: string;
  email: string;
  activo: boolean;
}

function actualizar(
  id: number,
  cambios: Partial<UsuarioCompleto>
): void {
  console.log(`Actualizar usuario ${id}:`, cambios);
}

actualizar(1, { activo: false });
actualizar(1, {
  nombre: "Ana",
  email: "ana@x.com",
});

// Partial permite indicar solo algunas propiedades.


// 13. Pick<T, K>
console.log("13. Pick<T, K>");

type UsuarioPublico = Pick<
  UsuarioCompleto,
  "id" | "nombre"
>;

const usuarioPublico: UsuarioPublico = {
  id: 1,
  nombre: "Ana",
};

console.log(usuarioPublico);

// Pick selecciona únicamente las propiedades indicadas.


// 14. Omit<T, K>
console.log("14. Omit<T, K>");

type NuevoUsuario = Omit<UsuarioCompleto, "id">;

const nuevoUsuario: NuevoUsuario = {
  nombre: "Luis",
  email: "luis@correo.com",
  activo: true,
};

console.log(nuevoUsuario);

// Omit excluye las propiedades indicadas.


// 15. Record<K, V>
console.log("15. Record<K, V>");

type Estado = "pendiente" | "completado" | "cancelado";

const mensajes: Record<Estado, string> = {
  pendiente: "Esperando",
  completado: "Finalizado",
  cancelado: "Anulado",
};

console.log(mensajes);
console.log(mensajes.pendiente);

// Record crea un objeto con las claves y
// el tipo de valor especificados.


// 16. Required<T> y Readonly<T>
console.log("16. Required<T> y Readonly<T>");

interface Configuracion {
  tema?: string;
  idioma?: string;
}

const configCompleta: Required<Configuracion> = {
  tema: "oscuro",
  idioma: "es",
};

const configFija: Readonly<Configuracion> = {
  tema: "claro",
  idioma: "en",
};

console.log(configCompleta);
console.log(configFija);

// configFija.tema = "oscuro";
// Error: tema es una propiedad readonly.


// 17. ReturnType<T> y Parameters<T>
console.log("17. ReturnType<T> y Parameters<T>");

function crearPersona(nombre: string, edad: number) {
  return { nombre, edad };
}

type PersonaCreada = ReturnType<typeof crearPersona>;
type ArgumentosPersona = Parameters<typeof crearPersona>;

const persona: PersonaCreada = {
  nombre: "Sara",
  edad: 25,
};

const argumentos: ArgumentosPersona = ["Ana", 30];

console.log(persona);
console.log(argumentos);

// ReturnType obtiene el tipo de retorno.
// Parameters obtiene los tipos de los parámetros
// como una tupla.
