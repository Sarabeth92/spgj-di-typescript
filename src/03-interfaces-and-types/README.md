# 03 · Interfaces y type

## Básicos

### Ejercicio 1 · Interfaces y arrays de objetos

**Explicación.** He declarado una interfaz `Libro` para definir las propiedades de los libros y he creado un array `biblioteca` con tres elementos. La interfaz incluye las propiedades que se añaden en el ejercicio 2 para poder reutilizarla.

**Código**

```typescript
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
```

**Salida**

```text
[
  {
    titulo: 'El príncipe cruel',
    autor: 'Holly Black',
    paginas: 320,
    leido: true,
    isbn: '9780000000001',
    valoracion: 5
  },
  {
    titulo: 'La reina de nada',
    autor: 'Holly Black',
    paginas: 336,
    leido: true,
    isbn: '9780000000002',
    valoracion: 4
  },
  {
    titulo: 'El rey malvado',
    autor: 'Holly Black',
    paginas: 336,
    leido: false,
    isbn: '9780000000003'
  }
]
```

---

### Ejercicio 2 · Propiedades readonly y opcionales

**Explicación.** He añadido a `Libro` la propiedad `isbn` como `readonly` y `valoracion` como opcional mediante `?`. He comprobado que TypeScript rechaza la modificación de una propiedad de solo lectura.

**Código**

```typescript
// biblioteca[0]!.isbn = "123456789";
// Error TS2540: Cannot assign to 'isbn' because it is a read-only property.

console.log(biblioteca[0]);
```

**Salida**

```text
{
  titulo: 'El príncipe cruel',
  autor: 'Holly Black',
  paginas: 320,
  leido: true,
  isbn: '9780000000001',
  valoracion: 5
}
```

**Conclusión.** `readonly` impide reasignar una propiedad durante la comprobación de tipos, mientras que `?` permite omitirla al crear el objeto.

---

### Ejercicio 3 · Extensión de interfaces

**Explicación.** He creado `LibroDigital` utilizando `extends Libro`, heredando sus propiedades y añadiendo `formato` y `tamanoMB`. Después he pasado un libro digital a una función que recibe un `Libro`.

**Código**

```typescript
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
```

**Salida**

```text
El príncipe cruel, de Holly Black (320 páginas)
```

**Conclusión.** `LibroDigital` es compatible con `Libro` porque contiene todas sus propiedades obligatorias. Las propiedades adicionales no impiden utilizarlo como un `Libro`.

---

### Ejercicio 4 · Alias de tipo y tuplas

**Explicación.** He utilizado `type` para declarar un identificador que admite texto o números y una tupla que contiene exactamente dos números.

**Código**

```typescript
type Identificador = string | number;
type Rango = [number, number];

const identificador: Identificador = "LIB001";
const rango: Rango = [1, 100];

console.log(identificador);
console.log(rango);
```

**Salida**

```text
LIB001
[ 1, 100 ]
```

---

### Ejercicio 5 · Métodos en interfaces

**Explicación.** He declarado una interfaz `Reproductor` con una propiedad `volumen` y tres métodos. Después he implementado un objeto que permite subir, bajar y silenciar el volumen.

**Código**

```typescript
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
console.log(reproductor.volumen);

reproductor.bajar();
console.log(reproductor.volumen);

console.log(reproductor.silenciar());
console.log(reproductor.volumen);
```

**Salida**

```text
51
50
true
0
```

**Conclusión.** Una interfaz puede definir tanto propiedades como métodos. El objeto que la implementa debe cumplir las firmas establecidas, incluidos los tipos de retorno.

---

## Para pensar

### Ejercicio 6 · Tipado estructural y asignaciones

**Explicación.** He comprobado qué asignaciones son válidas para una interfaz `Punto`. TypeScript exige las propiedades obligatorias y comprueba de forma más estricta los objetos literales asignados directamente.

**Código**

```typescript
interface Punto {
  x: number;
  y: number;
}

const a: Punto = { x: 1, y: 2 };

// const b: Punto = { x: 1 };
// Error TS2741: falta la propiedad obligatoria y.

// const c: Punto = { x: 1, y: 2, z: 3 };
// Error TS2353: z no existe en Punto.

const objeto = { x: 1, y: 2, z: 3 };
const d: Punto = objeto;

console.log(a);
console.log(d);
```

**Salida**

```text
{ x: 1, y: 2 }
{ x: 1, y: 2, z: 3 }
```

**Conclusión.** La asignación `a` es válida porque contiene `x` e `y`. La asignación `b` falla porque falta `y`, mientras que `c` falla por incluir una propiedad adicional en un objeto literal.

La asignación `d` funciona porque `objeto` ya está declarado y contiene todas las propiedades necesarias. Esto demuestra el tipado estructural de TypeScript.

---

### Ejercicio 7 · Fusión de interfaces

**Explicación.** He declarado dos interfaces con el mismo nombre `Persona` y he comprobado que TypeScript fusiona sus propiedades. Después he probado el mismo concepto con `type`, donde no está permitido repetir el nombre.

**Código**

```typescript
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

// Con type no se pueden repetir nombres.

type PersonaNombre = {
  nombre: string;
};

type PersonaEdad = {
  edad: number;
};

// type PersonaNombre = { edad: number };
// Error TS2300: Duplicate identifier 'PersonaNombre'.

type PersonaCompleta = PersonaNombre & PersonaEdad;

const otraPersona: PersonaCompleta = {
  nombre: "Luis",
  edad: 25,
};

console.log(otraPersona);
```

**Salida**

```text
{ nombre: 'Ana', edad: 30 }
{ nombre: 'Luis', edad: 25 }
```

**Conclusión.** Las interfaces pueden declararse varias veces con el mismo nombre y sus propiedades se fusionan. Los alias `type` no permiten declaraciones duplicadas, aunque pueden combinarse mediante una intersección `&`.

---

### Ejercicio 8 · Compatibilidad entre interface y type

**Explicación.** He definido la misma estructura `Coche` mediante `interface` y `type`. Después he creado una variable de cada tipo y las he asignado entre sí para comprobar su compatibilidad.

**Código**

```typescript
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

coche1 = coche2;
coche2 = coche1;

console.log(coche1);
console.log(coche2);
```

**Salida**

```text
{ marca: 'Seat', modelo: 'Ibiza', anio: 2020 }
{ marca: 'Seat', modelo: 'Ibiza', anio: 2020 }
```

**Conclusión.** Ambas asignaciones funcionan porque TypeScript compara las propiedades y sus tipos, no los nombres de las definiciones. `interface` y `type` son compatibles cuando describen la misma estructura.

---

## Reto

### Ejercicio 9 · Sistema de pedidos

**Explicación.** He modelado un sistema de pedidos mediante tres interfaces: `Cliente`, `LineaPedido` y `Pedido`.

He utilizado `readonly` para los identificadores, una propiedad opcional para el correo electrónico y un alias `EstadoPedido` para limitar los estados permitidos.

También he creado dos funciones: `totalPedido()`, que calcula el importe de todas las líneas, y `resumenPedido()`, que genera una descripción del pedido.

**Código**

```typescript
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
    0,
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
    { producto: "Alfombrilla", cantidad: 1, precioUnitario: 38.5 },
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
```

**Salida**

```text
Pedido 7 de Ana: 3 líneas, 128.47 € (enviado)
```

**Conclusión.** He utilizado interfaces relacionadas entre sí para representar un sistema de pedidos. La función `totalPedido()` utiliza `reduce()` para sumar el importe de cada línea y `toFixed(2)` permite mostrar el total con dos decimales.

TypeScript rechaza estados que no pertenecen a `EstadoPedido` y exige que cada pedido tenga una fecha válida de tipo `Date`.

---

## Compilación y ejecución

Para compilar el proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios del tema:

```bash
node dist/03-interfaces-and-types/exercises.js
```

Para mantener la compilación automática mientras trabajo:

```bash
npm run watch
```

## Conceptos utilizados

- `interface`: definición de estructuras de objetos.
- `type`: alias de tipos, uniones e intersecciones.
- `extends`: extensión de interfaces.
- `readonly`: propiedades que no pueden reasignarse mediante código tipado.
- `?`: propiedades opcionales.
- `&`: combinación de tipos mediante intersección.
- `string | number`: unión de tipos.
- `[number, number]`: tupla con dos posiciones numéricas.
- Métodos declarados dentro de interfaces.
- Fusión de declaraciones de interfaces.
- Tipado estructural y compatibilidad entre objetos.
- Arrays de objetos tipados.
- `Date`: representación de fechas.
- `reduce()`: acumulación de valores de un array.
- `toFixed(2)`: formato numérico con dos decimales.
