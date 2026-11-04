# 06 · Genéricos

## Básicos

### Ejercicio 1 · Funciones genéricas

**Explicación.** He creado una función genérica `ultimo<T>()` que devuelve el último elemento de un array. He utilizado `T` para que la función pueda trabajar con distintos tipos sin perder la información de los elementos.

El retorno es `T | undefined` porque el array puede estar vacío. TypeScript infiere automáticamente el tipo según el array que recibe.

**Código**

```typescript
function ultimo<T>(lista: T[]): T | undefined {
  return lista[lista.length - 1];
}

const ultimoNumero = ultimo([1, 2, 3]);
const ultimoTexto = ultimo(["Ana", "Luis", "Sara"]);

// ultimoNumero: number | undefined
// ultimoTexto: string | undefined

console.log(ultimoNumero);
console.log(ultimoTexto);
```

**Salida**

```text
3
Sara
```

**Conclusión.** Los genéricos permiten reutilizar una misma función con distintos tipos sin recurrir a `any`.

---

### Ejercicio 2 · Genéricos en objetos de retorno

**Explicación.** He creado una función `envolver<T>()` que recibe un valor de cualquier tipo y devuelve un objeto que contiene ese valor y la fecha actual.

He probado la función con un número, un texto y un objeto para comprobar que mantiene el tipo original de cada valor.

**Código**

```typescript
function envolver<T>(valor: T): { valor: T; fecha: Date } {
  return {
    valor,
    fecha: new Date(),
  };
}

console.log(envolver(42));
console.log(envolver("Hola"));
console.log(envolver({ nombre: "Ana", edad: 25 }));
```

**Salida**

```text
{ valor: 42, fecha: 2026-11-04T... }
{ valor: 'Hola', fecha: 2026-11-04T... }
{ valor: { nombre: 'Ana', edad: 25 }, fecha: 2026-11-04T... }
```

_La fecha y la hora cambian en cada ejecución._

---

### Ejercicio 3 · Interfaces genéricas

**Explicación.** He definido una interfaz genérica `Pila<T>` que contiene un array de elementos y tres métodos: `apilar()`, `desapilar()` y `tamano()`.

Después he implementado una pila de números mediante un objeto literal. He utilizado `push()` para añadir elementos y `pop()` para retirar el último, siguiendo el funcionamiento LIFO de una pila.

**Código**

```typescript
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
  },
};

pilaNumeros.apilar(10);
pilaNumeros.apilar(20);
pilaNumeros.apilar(30);

console.log(pilaNumeros.elementos);
console.log(pilaNumeros.tamano());
console.log(pilaNumeros.desapilar());
console.log(pilaNumeros.elementos);
```

**Salida**

```text
[ 10, 20, 30 ]
3
30
[ 10, 20 ]
```

**Conclusión.** Una interfaz genérica permite definir una estructura reutilizable y especificar posteriormente el tipo de sus elementos.

---

### Ejercicio 4 · Restricciones genéricas con extends

**Explicación.** He creado una función `filtrarPor()` que recibe un array de objetos y devuelve únicamente los que tienen la propiedad `activo` a `true`.

He utilizado `T extends { activo: boolean }` para exigir que todos los elementos tengan esa propiedad, sin limitar la función a una interfaz concreta.

**Código**

```typescript
function filtrarPor<T extends { activo: boolean }>(lista: T[]): T[] {
  return lista.filter((elemento) => elemento.activo);
}

const usuariosActivos = [
  { nombre: "Ana", activo: true },
  { nombre: "Luis", activo: false },
  { nombre: "Sara", activo: true },
];

const productosActivos = [
  { nombre: "Teclado", precio: 25, activo: true },
  { nombre: "Ratón", precio: 15, activo: false },
  { nombre: "Monitor", precio: 150, activo: true },
];

console.log(filtrarPor(usuariosActivos));
console.log(filtrarPor(productosActivos));
```

**Salida**

```text
[
  { nombre: 'Ana', activo: true },
  { nombre: 'Sara', activo: true }
]
[
  { nombre: 'Teclado', precio: 25, activo: true },
  { nombre: 'Monitor', precio: 150, activo: true }
]
```

**Conclusión.** `extends` permite restringir los tipos aceptados por una función genérica, manteniendo las propiedades específicas de cada objeto.

---

### Ejercicio 5 · Partial y fusión de objetos

**Explicación.** He definido una interfaz `Usuario` y he utilizado `Partial<Usuario>` para permitir que el segundo parámetro de `fusionar()` contenga únicamente las propiedades que quiero modificar.

He utilizado el operador spread `...` para copiar las propiedades del objeto original y sobrescribir las que aparecen en `cambios`.

**Código**

```typescript
interface Usuario {
  id: number;
  nombre: string;
  email: string;
  activo: boolean;
}

function fusionar(base: Usuario, cambios: Partial<Usuario>): Usuario {
  return { ...base, ...cambios };
}

const usuarioBase: Usuario = {
  id: 1,
  nombre: "Ana",
  email: "ana@correo.com",
  activo: true,
};

const usuarioModificado = fusionar(usuarioBase, {
  nombre: "Sara",
  activo: false,
});

console.log(usuarioBase);
console.log(usuarioModificado);
```

**Salida**

```text
{
  id: 1,
  nombre: 'Ana',
  email: 'ana@correo.com',
  activo: true
}
{
  id: 1,
  nombre: 'Sara',
  email: 'ana@correo.com',
  activo: false
}
```

**Conclusión.** `Partial<T>` convierte todas las propiedades de un tipo en opcionales y resulta útil para realizar actualizaciones parciales.

---

## Para pensar

### Ejercicio 6 · Sustituir any por genéricos

**Explicación.** He analizado una función que duplica los elementos de un array utilizando `any[]`. Aunque funciona, TypeScript pierde la información del tipo de sus elementos.

Después he reescrito la función utilizando un genérico `T` para conservar el tipo original del array recibido.

**Código**

```typescript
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
```

**Salida**

```text
[ 'a', 'b', 'a', 'b' ]
[ 'a', 'b', 'a', 'b' ]
```

**Conclusión.** Ambas funciones producen el mismo resultado, pero la versión genérica conserva la información de tipos y permite detectar errores durante la compilación.

---

### Ejercicio 7 · keyof y agrupación mediante Map

**Explicación.** He creado una función genérica `agruparPor()` que agrupa los elementos de un array según el valor de una propiedad.

He utilizado dos parámetros de tipo: `T` representa el objeto y `K extends keyof T` limita el campo a las propiedades existentes.

El resultado es un `Map<T[K], T[]>`, donde cada clave contiene un array con los elementos que comparten ese valor.

**Código**

```typescript
function agruparPor<T, K extends keyof T>(
  lista: T[],
  campo: K,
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
  { nombre: "Mesa", categoria: "Muebles" },
];

const productosAgrupados = agruparPor(productos, "categoria");

// La clave del Map es string porque categoria es string.

console.log(productosAgrupados);
```

**Salida**

```text
Map(2) {
  'Informática' => [
    { nombre: 'Teclado', categoria: 'Informática' },
    { nombre: 'Ratón', categoria: 'Informática' }
  ],
  'Muebles' => [
    { nombre: 'Mesa', categoria: 'Muebles' }
  ]
}
```

**Conclusión.** La combinación de `keyof` y `T[K]` permite acceder a propiedades de manera segura y conservar el tipo de sus valores. En este ejemplo, las claves del `Map` son de tipo `string`.

---

### Ejercicio 8 · Utility types: Omit, Pick y Readonly

**Explicación.** He reutilizado la interfaz `Usuario` para crear tres tipos nuevos sin repetir sus propiedades.

He utilizado `Omit` para excluir el email, `Pick` para seleccionar únicamente el email y combinarlo con un campo `password` mediante `&`, y `Readonly` para impedir modificaciones en las propiedades.

**Código**

```typescript
type UsuarioSinEmail = Omit<Usuario, "email">;

type Credenciales = Pick<Usuario, "email"> & {
  password: string;
};

type UsuarioSoloLectura = Readonly<Usuario>;

const usuarioSinEmail: UsuarioSinEmail = {
  id: 1,
  nombre: "Ana",
  activo: true,
};

const credenciales: Credenciales = {
  email: "ana@correo.com",
  password: "123456",
};

const usuarioSoloLectura: UsuarioSoloLectura = {
  id: 2,
  nombre: "Luis",
  email: "luis@correo.com",
  activo: true,
};

console.log(usuarioSinEmail);
console.log(credenciales);
console.log(usuarioSoloLectura);

// usuarioSoloLectura.nombre = "Pedro";
// Error: no se puede modificar una propiedad readonly.

/*
Pick solo permite seleccionar propiedades que ya existen.
Para añadir password, he combinado Pick con &.
*/
```

**Salida**

```text
{ id: 1, nombre: 'Ana', activo: true }
{ email: 'ana@correo.com', password: '123456' }
{
  id: 2,
  nombre: 'Luis',
  email: 'luis@correo.com',
  activo: true
}
```

**Conclusión.** Los utility types permiten crear variantes de un tipo existente sin duplicar sus definiciones. `Pick` no permite añadir propiedades nuevas por sí solo, pero puede combinarse con otros tipos mediante `&`.

---

### Ejercicio 9 · Record con claves literales y string

**Explicación.** He definido un tipo `Rol` con tres valores posibles y he utilizado `Record<Rol, string[]>` para crear un objeto de permisos.

He comprobado que TypeScript exige incluir las tres claves. Después he utilizado `Record<string, string[]>`, que permite cualquier clave de texto sin exigir nombres concretos.

**Código**

```typescript
type Rol = "admin" | "editor" | "usuario";

// const permisosIncorrectos: Record<Rol, string[]> = {
//   admin: ["crear", "eliminar"],
//   editor: ["editar"]
// };

// Error: falta la propiedad usuario.

const permisos: Record<Rol, string[]> = {
  admin: ["crear", "editar", "eliminar"],
  editor: ["editar"],
  usuario: ["leer"],
};

const permisosLibres: Record<string, string[]> = {
  admin: ["crear", "eliminar"],
  editor: ["editar"],
};

console.log(permisos);
console.log(permisosLibres);

/*
Record<Rol, string[]> exige las tres claves porque Rol
es una unión de tres valores literales.

Record<string, string[]> permite cualquier clave de
tipo string y no exige nombres concretos.
*/
```

**Salida**

```text
{
  admin: [ 'crear', 'editar', 'eliminar' ],
  editor: [ 'editar' ],
  usuario: [ 'leer' ]
}
{
  admin: [ 'crear', 'eliminar' ],
  editor: [ 'editar' ]
}
```

**Conclusión.** `Record` permite definir el tipo de las claves y de sus valores. Cuando las claves son una unión de literales, TypeScript comprueba que estén todas presentes.

---

## Reto

### Ejercicio 10 · Pipe genérico y transformación de objetos

**Explicación.** He recuperado la función `pipe()` del tema de funciones y la he convertido en genérica para poder utilizar una única implementación con números y cadenas de texto.

He utilizado `T` para indicar que todas las funciones de la composición deben recibir y devolver el mismo tipo. Después he probado su funcionamiento con operaciones numéricas y transformaciones de texto.

También he creado `mapearObjeto<T, R>()`, que recibe un objeto y una función para transformar sus valores. He utilizado un bucle `for...in` para recorrer las claves y construir un nuevo objeto conservándolas.

**Código**

```typescript
// Pipe genérico.
function pipe<T>(...fns: Array<(x: T) => T>): (x: T) => T {
  return (valor: T): T => {
    return fns.reduce((resultado, fn) => fn(resultado), valor);
  };
}

// Pipe con números.
const transformarNumeros = pipe<number>(
  (n) => n + 1,
  (n) => n * 2,
  (n) => n - 3,
);

console.log(transformarNumeros(5)); // 9

// Pipe con textos.
const transformarTextos = pipe<string>(
  (texto) => texto.trim(),
  (texto) => texto.toUpperCase(),
  (texto) => texto + "!",
);

console.log(transformarTextos(" hola ")); // HOLA!

// No se pueden mezclar tipos.
// pipe<number>(n => n + 1, texto => texto.toUpperCase());

// Error: toUpperCase no existe en number.

// Mapear los valores de un objeto.
function mapearObjeto<T, R>(
  objeto: Record<string, T>,
  fn: (valor: T) => R,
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
const numerosTransformados = mapearObjeto({ a: 1, b: 2 }, (n) => n * 10);

console.log(numerosTransformados);

// Transformar textos en sus longitudes.
const longitudes = mapearObjeto({ x: "hola" }, (s) => s.length);

console.log(longitudes);
```

**Salida**

```text
9
HOLA!
{ a: 10, b: 20 }
{ x: 4 }
```

**Conclusión.** Los genéricos permiten crear funciones reutilizables que mantienen la seguridad de tipos.

Con `pipe<T>()` he sustituido dos funciones específicas por una sola implementación genérica. Con `mapearObjeto<T, R>()` he utilizado dos parámetros de tipo diferentes porque el valor original y el resultado de la transformación no tienen por qué ser del mismo tipo.

---

## Compilación y ejecución

Para compilar el proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios del tema:

```bash
node dist/06-generics/exercises.js
```

Para compilar automáticamente al guardar los cambios:

```bash
npm run watch
```

## Conceptos utilizados

- Funciones genéricas con `<T>`.
- Inferencia de parámetros de tipo.
- Interfaces genéricas.
- Varios parámetros de tipo `<T, R>`.
- Restricciones genéricas mediante `extends`.
- Tipos de retorno genéricos.
- `keyof` para obtener claves de un tipo.
- Acceso a propiedades mediante `T[K]`.
- Arrays y colecciones genéricas.
- `Map<K, V>`.
- `Partial<T>`.
- `Pick<T, K>`.
- `Omit<T, K>`.
- `Readonly<T>`.
- `Record<K, V>`.
- Intersección de tipos con `&`.
- Composición de funciones genéricas.
- Transformación de objetos mediante `for...in`.
- Operador spread `...`.
- Comprobación de propiedades con `Object.prototype.hasOwnProperty.call()`.
