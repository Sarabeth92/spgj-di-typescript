# 05 · Uniones y narrowing

## Básicos

### Ejercicio 1 · Tipos unión y typeof

**Explicación.** He creado una función `formatear()` que acepta tanto cadenas de texto como números mediante una unión `string | number`. He utilizado `typeof` para comprobar el tipo y devolver el texto en mayúsculas o el número con dos decimales.

**Código**

```typescript
function formatear(valor: string | number): string {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  }

  return valor.toFixed(2);
}

console.log(formatear("hola"));
console.log(formatear(3.14159));
```

**Salida**

```text
HOLA
3.14
```

---

### Ejercicio 2 · Tipos literales

**Explicación.** He definido un tipo `Talla` que únicamente permite los valores `"S"`, `"M"`, `"L"` y `"XL"`. Después he creado una función que devuelve un precio diferente según la talla mediante `switch`.

He dejado comentada una llamada con `"XXL"` para comprobar que TypeScript rechaza los valores que no pertenecen a la unión.

**Código**

```typescript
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
```

**Salida**

```text
10
16
```

---

### Ejercicio 3 · Narrowing con Array.isArray

**Explicación.** He creado una función que recibe un `string` o un array de cadenas `string[]`. He utilizado `Array.isArray()` para distinguir ambos tipos.

En los dos casos puedo utilizar `.length`, pero para un texto devuelve el número de caracteres y para un array devuelve el número de elementos.

**Código**

```typescript
function longitud(valor: string | string[]): number {
  if (Array.isArray(valor)) {
    return valor.length;
  }

  return valor.length;
}

console.log(longitud("TypeScript"));
console.log(longitud(["Ana", "Luis", "Sara"]));
```

**Salida**

```text
10
3
```

---

### Ejercicio 4 · undefined, encadenamiento opcional y coalescencia nula

**Explicación.** He creado una función que devuelve el primer elemento de un array de números o `undefined` si está vacío.

Después he utilizado tres formas de trabajar con un resultado que puede no existir: una comprobación mediante `if`, el encadenamiento opcional `?.` y la coalescencia nula `??`.

**Código**

```typescript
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
```

**Salida**

```text
10
10.00
undefined
10
0
```

**Conclusión.** `?.` evita acceder a métodos de un valor inexistente, mientras que `??` permite proporcionar un valor alternativo cuando el resultado es `null` o `undefined`.

---

### Ejercicio 5 · Uniones discriminadas con propiedades literales

**Explicación.** He creado dos interfaces, `Coche` y `Moto`, que comparten las propiedades `ruedas` y `marca`, pero tienen un número literal de ruedas diferente.

He utilizado la propiedad `ruedas` para distinguir qué tipo de vehículo recibe la función.

**Código**

```typescript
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
```

**Salida**

```text
Es un coche de la marca Ford
Es una moto de la marca Honda
```

---

## Para pensar

### Ejercicio 6 · Estrechamiento progresivo de tipos

**Explicación.** He analizado cómo TypeScript va descartando tipos según las condiciones de una función que recibe `string | number | null`.

Primero he descartado `null` y después he utilizado `typeof` para identificar los números. Como ambas comprobaciones terminan con `return`, al final solo puede quedar un `string`.

**Código**

```typescript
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
```

**Salida**

No se genera ninguna salida porque la función no contiene instrucciones `console.log()`.

**Conclusión.** TypeScript analiza el flujo del programa para estrechar los tipos sin necesidad de realizar conversiones explícitas.

---

### Ejercicio 7 · Inferencia de literales con let y const

**Explicación.** He comprobado que una variable declarada con `let` e inicializada con `"norte"` se infiere como `string`, mientras que con `const` se conserva el tipo literal `"norte"`.

He sustituido `let` por `const` para que la asignación sea compatible con `Direccion`, sin modificar el tipo original.

**Código**

```typescript
type Direccion = "norte" | "sur";

// let d = "norte";
// const rumbo: Direccion = d;

/*
Con let, TypeScript infiere string porque la variable
puede cambiar a cualquier cadena.

Con const, TypeScript infiere el literal "norte",
que sí pertenece a Direccion.
*/

const d = "norte";
const rumbo: Direccion = d;

console.log(rumbo);

// Otra solución sería:
// let d2: Direccion = "norte";
```

**Salida**

```text
norte
```

---

### Ejercicio 8 · Unión discriminada para resultados

**Explicación.** He creado un tipo `Resultado` con dos posibilidades: una operación correcta que contiene un número y una operación fallida que contiene un mensaje de error.

La función `dividir()` devuelve uno de estos resultados y `mostrarResultado()` utiliza la propiedad `ok` para determinar qué información debe mostrar.

**Código**

```typescript
type Resultado = { ok: true; valor: number } | { ok: false; error: string };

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
```

**Salida**

```text
Resultado: 5
Error: No se puede dividir entre cero
```

**Conclusión.** Una unión discriminada permite representar explícitamente tanto el éxito como el error. Esto obliga a comprobar el resultado antes de acceder a sus propiedades y evita depender exclusivamente de excepciones.

---

### Ejercicio 9 · Comprobación exhaustiva con never

**Explicación.** He añadido la interfaz `Triangulo` a una unión de figuras que inicialmente contenía círculos y rectángulos.

He utilizado un `switch` para calcular el área según el tipo de figura y un bloque `default` con `never` para comprobar que todos los casos están contemplados.

**Código**

```typescript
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
      throw new Error(`Figura desconocida: ${JSON.stringify(nunca)}`);
    }
  }
}

/*
Antes de añadir el case "triangulo", TypeScript
detectaría un error en:

const nunca: never = figura;

Porque figura todavía podría ser Triangulo y no
sería asignable al tipo never.

Al añadir el case, todos los tipos quedan cubiertos.
*/

console.log(area({ tipo: "circulo", radio: 2 }));
console.log(area({ tipo: "rectangulo", base: 3, altura: 4 }));
console.log(area({ tipo: "triangulo", base: 6, altura: 4 }));
```

**Salida**

```text
12.566370614359172
12
12
```

**Conclusión.** La comprobación exhaustiva con `never` permite detectar durante la compilación cuándo se añade un nuevo miembro a una unión discriminada sin actualizar todos los casos del `switch`.

---

## Reto

### Ejercicio 10 · Estados de un formulario de login

**Explicación.** He modelado los cuatro estados posibles de un formulario de inicio de sesión mediante interfaces: `LoginInactivo`, `LoginEnviando`, `LoginExito` y `LoginFallo`.

He utilizado una unión discriminada `EstadoLogin` para agruparlos y he creado tres funciones:

- `describirEstado()` devuelve una descripción del estado mediante `switch` y comprueba todos los casos con `never`.
- `puedeReintentar()` comprueba si el formulario está en estado de fallo y tiene menos de tres intentos.
- `esExito()` es una guarda de tipo que permite identificar los estados correctos y obtener sus tokens mediante `filter()` y `map()`.

**Código**

```typescript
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

type EstadoLogin = LoginInactivo | LoginEnviando | LoginExito | LoginFallo;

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
      throw new Error(`Estado desconocido: ${JSON.stringify(nunca)}`);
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
estados.forEach((e) => {
  console.log(describirEstado(e));
});

// Comprobar los reintentos.
console.log(puedeReintentar(estados[3]!)); // true
console.log(puedeReintentar(estados[5]!)); // false

// Filtrar únicamente los estados de éxito.
const exitos = estados.filter(esExito);

// TypeScript sabe que exitos es LoginExito[].
const tokens = exitos.map((e) => e.token);

console.log(tokens);

// Errores de tipos solicitados.

// console.log(estados[0]!.token);
// Error: Property 'token' does not exist on type 'EstadoLogin'.

// const estadoInvalido: EstadoLogin = { estado: "bloqueado" };
// Error: "bloqueado" no pertenece a los estados permitidos.
```

**Salida**

```text
El formulario está inactivo
Enviando datos. Intento 1
Bienvenido, Ana
Error: Contraseña incorrecta. Intentos: 2
Bienvenido, Luis
Error: Demasiados intentos. Intentos: 3
true
false
[ 'abc123', 'xyz789' ]
```

**Conclusión.** Las uniones discriminadas permiten representar distintos estados de una aplicación y acceder únicamente a las propiedades correspondientes a cada uno.

La guarda `esExito()` permite que TypeScript identifique los elementos filtrados como `LoginExito[]`, por lo que puedo acceder a sus tokens sin utilizar aserciones.

Además, la comprobación exhaustiva con `never` ayuda a detectar estados que no se hayan contemplado en el `switch`.

---

## Compilación y ejecución

Para compilar el proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios del tema:

```bash
node dist/05-unions-and-narrowing/exercises.js
```

Para compilar automáticamente al guardar los cambios:

```bash
npm run watch
```

## Conceptos utilizados

- Uniones de tipos con `|`.
- Estrechamiento de tipos mediante `typeof`.
- Tipos literales de cadenas y números.
- Inferencia de tipos con `let` y `const`.
- Narrowing mediante `Array.isArray()`.
- Propiedades discriminantes en interfaces.
- Uniones discriminadas.
- Comprobaciones de `null` y `undefined`.
- Encadenamiento opcional `?.`.
- Coalescencia nula `??`.
- Comprobación exhaustiva mediante `never`.
- Guardas de tipo con `valor is Tipo`.
- Métodos `filter()`, `map()` y `forEach()`.
- Modelado de estados y resultados mediante tipos.
