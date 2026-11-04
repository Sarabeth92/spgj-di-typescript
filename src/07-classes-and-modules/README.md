# 07 · Clases y módulos

## Básicos

### Ejercicio 1 · Declaración de clases

**Explicación.** He creado una clase `Libro` utilizando propiedades de parámetro públicas para declarar e inicializar `titulo`, `autor` y `paginas` directamente desde el constructor.

También he implementado el método `resumen()`, que devuelve una cadena con la información del libro. La clase incluye los métodos que utilizaré en los ejercicios siguientes.

**Código**

```typescript
interface Comparable {
  comparar(otro: this): number;
}

class Libro implements Comparable {
  private prestado = false;

  constructor(
    public titulo: string,
    public autor: string,
    public paginas: number,
  ) {}

  resumen(): string {
    return `${this.titulo}, de ${this.autor}, tiene ${this.paginas} páginas.`;
  }

  prestar(): void {
    if (this.prestado) {
      throw new Error("El libro ya está prestado");
    }

    this.prestado = true;
  }

  devolver(): void {
    if (!this.prestado) {
      throw new Error("El libro no está prestado");
    }

    this.prestado = false;
  }

  get disponible(): boolean {
    return !this.prestado;
  }

  comparar(otro: this): number {
    return this.paginas - otro.paginas;
  }
}

const libro1 = new Libro("El Hobbit", "J. R. R. Tolkien", 310);

console.log(libro1.resumen());
```

**Salida**

```text
El Hobbit, de J. R. R. Tolkien, tiene 310 páginas.
```

**Conclusión.** Las propiedades de parámetro permiten reducir el código del constructor sin perder el tipado de las propiedades de una clase.

---

### Ejercicio 2 · Encapsulación y modificadores de acceso

**Explicación.** He añadido a `Libro` una propiedad privada `prestado` para controlar si un libro está disponible.

He utilizado los métodos `prestar()` y `devolver()` para modificar su estado, lanzando excepciones cuando se intenta realizar una operación no permitida. También he creado el getter `disponible` para consultar el estado sin acceder directamente a la propiedad privada.

**Código**

```typescript
console.log(libro1.disponible);

libro1.prestar();

console.log(libro1.disponible);

libro1.devolver();

console.log(libro1.disponible);

// console.log(libro1.prestado);
// Error: Property 'prestado' is private and only
// accessible within class 'Libro'.

try {
  libro1.devolver();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

**Salida**

```text
true
false
true
El libro no está prestado
```

**Conclusión.** `private` permite restringir el acceso a las propiedades internas de una clase. Los getters permiten consultar su estado y los métodos controlan las modificaciones.

---

### Ejercicio 3 · Implementación de interfaces

**Explicación.** He declarado la interfaz `Comparable`, que exige implementar un método `comparar(otro: this): number`.

La clase `Libro` implementa esta interfaz mediante `implements Comparable` y compara los libros según su número de páginas.

Después he utilizado `sort()` para ordenar un array de libros de menor a mayor extensión.

**Código**

```typescript
// La interfaz Comparable está declarada antes de Libro.
// Libro la implementa mediante implements Comparable
// y su método comparar() compara el número de páginas.

const libros = [
  new Libro("El Hobbit", "Tolkien", 310),
  new Libro("Drácula", "Bram Stoker", 418),
  new Libro("Frankenstein", "Mary Shelley", 280),
];

libros.sort((a, b) => a.comparar(b));

console.log(libros.map((libro) => libro.titulo));
```

**Salida**

```text
[ 'Frankenstein', 'El Hobbit', 'Drácula' ]
```

**Conclusión.** `implements` permite comprobar que una clase cumple los métodos y propiedades exigidos por una interfaz. El método `comparar()` facilita ordenar objetos según un criterio definido por la propia clase.

---

### Ejercicio 4 · Herencia, protected y override

**Explicación.** He creado una clase `Vehiculo` con una propiedad pública `marca` y una propiedad protegida `velocidad`.

Después he creado `Coche`, que hereda de `Vehiculo` mediante `extends` y sobrescribe el método `acelerar()` utilizando `override`.

He utilizado `Math.min()` para limitar la velocidad máxima del coche a 120.

**Código**

```typescript
class Vehiculo {
  protected velocidad = 0;

  constructor(public marca: string) {}

  acelerar(cantidad: number): void {
    if (cantidad > 0) {
      this.velocidad += cantidad;
    }
  }

  consultarVelocidad(): number {
    return this.velocidad;
  }
}

class Coche extends Vehiculo {
  override acelerar(cantidad: number): void {
    if (cantidad > 0) {
      this.velocidad = Math.min(this.velocidad + cantidad, 120);
    }
  }
}

const coche = new Coche("Ford");

coche.acelerar(80);
console.log(coche.consultarVelocidad());

coche.acelerar(100);
console.log(coche.consultarVelocidad());

// console.log(coche.velocidad);
// Error: velocidad es protected.
```

**Salida**

```text
80
120
```

**Conclusión.** `protected` permite que las clases hijas accedan a determinadas propiedades de la clase padre. `override` indica explícitamente que se está sobrescribiendo un método heredado.

---

### Ejercicio 5 · Módulos e importaciones

**Explicación.** He creado un archivo `geometry.ts` que exporta la interfaz `Punto`, una función `distancia()` y una clase `Circulo` como exportación por defecto.

Después he importado estos elementos en `exercises.ts`, utilizando `type` para identificar que `Punto` es una interfaz que solo existe durante la comprobación de tipos.

**Código — geometry.ts**

```typescript
export interface Punto {
  x: number;
  y: number;
}

export function distancia(a: Punto, b: Punto): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export default class Circulo {
  constructor(
    public centro: Punto,
    public radio: number,
  ) {}

  area(): number {
    return Math.PI * this.radio ** 2;
  }
}
```

**Código — exercises.ts**

```typescript
import Circulo, { distancia, type Punto } from "./geometry.js";

const puntoA: Punto = { x: 0, y: 0 };
const puntoB: Punto = { x: 3, y: 4 };

console.log(distancia(puntoA, puntoB));

const circulo = new Circulo(puntoA, 2);

console.log(circulo.area());
```

**Salida**

```text
5
12.566370614359172
```

**Conclusión.** Los módulos permiten organizar el código en distintos archivos. `export default` se utiliza para la exportación principal y `import type` o `type` en un import mixto permite importar tipos sin generar importaciones de valores innecesarias.

---

## Para pensar

### Ejercicio 6 · Principio de encapsulación

**Explicación.** He analizado una clase `Contador` cuya propiedad `valor` era pública. Esto permitía modificarla directamente desde fuera, incluso asignándole valores negativos.

El problema es que se rompe el principio de encapsulación, ya que el estado interno de la clase puede alterarse sin ningún control.

He corregido el código declarando `valor` como `private` y añadiendo un getter para consultar su contenido.

**Código**

```typescript
/*
El código original rompe el principio de encapsulación.

La propiedad valor es pública y puede modificarse
directamente desde fuera de la clase, incluso asignando
valores negativos que no deberían permitirse.

La solución es declarar valor como private y permitir
su consulta mediante un getter.
*/

class Contador {
  private valor = 0;

  incrementar(): void {
    this.valor++;
  }

  get actual(): number {
    return this.valor;
  }
}

const contador = new Contador();

contador.incrementar();
contador.incrementar();

console.log(contador.actual);

// contador.valor = -50;
// Error: valor es private.
```

**Salida**

```text
2
```

**Conclusión.** La encapsulación protege el estado interno de los objetos y permite controlar cómo se modifica mediante métodos públicos.

---

### Ejercicio 7 · Clases abstractas

**Explicación.** He creado una clase abstracta `Notificacion` que define el método abstracto `enviar()` y un método concreto `programar()`.

El método `programar()` utiliza `setTimeout()` para ejecutar `enviar()` después de los segundos indicados.

Después he creado dos clases hijas, `NotificacionEmail` y `NotificacionSMS`, que implementan el método abstracto de diferentes maneras.

**Código**

```typescript
abstract class Notificacion {
  abstract enviar(): void;

  programar(segundos: number): void {
    setTimeout(() => {
      this.enviar();
    }, segundos * 1000);
  }
}

class NotificacionEmail extends Notificacion {
  constructor(private destinatario: string) {
    super();
  }

  enviar(): void {
    console.log(`Email enviado a ${this.destinatario}`);
  }
}

class NotificacionSMS extends Notificacion {
  constructor(private telefono: string) {
    super();
  }

  enviar(): void {
    console.log(`SMS enviado a ${this.telefono}`);
  }
}

const email = new NotificacionEmail("ana@correo.com");
const sms = new NotificacionSMS("600123456");

email.programar(1);
sms.programar(2);

// const notificacion = new Notificacion();
// Error: Cannot create an instance of an abstract class.

/*
No puedo utilizar new Notificacion() porque es
una clase abstracta.

Está diseñada para ser heredada y contiene un
método abstracto que deben implementar sus hijas.
*/
```

**Salida**

```text
Email enviado a ana@correo.com
SMS enviado a 600123456
```

_Los mensajes aparecen después de uno y dos segundos, respectivamente, por lo que se muestran al final de la ejecución._

**Conclusión.** Las clases abstractas permiten definir una estructura común y obligar a las clases hijas a implementar determinados métodos. No se pueden instanciar directamente porque están diseñadas para servir como clases base.

---

### Ejercicio 8 · Extensiones en los imports de TypeScript

**Explicación.** He analizado qué ocurre al importar un módulo sin extensión y utilizando la extensión `.ts`.

Con la configuración `NodeNext`, los imports relativos de módulos ES deben indicar la extensión que tendrá el archivo después de compilar.

Por eso, aunque el archivo original se llame `geometry.ts`, la importación correcta es `./geometry.js`.

**Código**

```typescript
// import { distancia } from "./geometry";

/*
Con moduleResolution: "NodeNext", TypeScript muestra:

Relative import paths need explicit file extensions in
ECMAScript imports when '--moduleResolution' is 'node16'
or 'nodenext'. Did you mean './geometry.js'?
*/

// import { distancia } from "./geometry.ts";

/*
En una configuración NodeNext que emite JavaScript,
TypeScript normalmente muestra:

An import path can only end with a '.ts' extension
when 'allowImportingTsExtensions' is enabled.

La extensión correcta es .js porque TypeScript
compila geometry.ts como geometry.js.

Node ejecuta el JavaScript generado, no el archivo
TypeScript original.

Por eso escribimos "./geometry.js" en el import.
*/

console.log("Import correcto: ./geometry.js");
```

**Salida**

```text
Import correcto: ./geometry.js
```

**Conclusión.** En proyectos que utilizan módulos ES directamente con Node y resolución `NodeNext`, debo escribir la extensión `.js` en los imports relativos para que funcionen después de compilar.

_Los mensajes de error incluidos son los habituales de esta configuración; no he comprobado experimentalmente ambos imports incorrectos._

---

### Ejercicio 9 · Diferencias entre private y #private

**Explicación.** He creado dos clases para comparar los modificadores de privacidad de TypeScript con las propiedades privadas nativas de JavaScript.

En `CuentaPrivate` he utilizado `private saldo`, que restringe el acceso durante la comprobación de tipos.

En `CuentaRealmentePrivada` he utilizado `#saldo`, que mantiene la privacidad también durante la ejecución de JavaScript.

**Código**

```typescript
class CuentaPrivate {
  private saldo: number;

  constructor(saldoInicial: number) {
    this.saldo = saldoInicial;
  }

  consultar(): number {
    return this.saldo;
  }
}

class CuentaRealmentePrivada {
  #saldo: number;

  constructor(saldoInicial: number) {
    this.#saldo = saldoInicial;
  }

  consultar(): number {
    return this.#saldo;
  }
}

const cuentaPrivate = new CuentaPrivate(100);
const cuentaReal = new CuentaRealmentePrivada(200);

console.log(cuentaPrivate.consultar());
console.log(cuentaReal.consultar());

// console.log(cuentaPrivate.saldo);
// Error: saldo es private.

// console.log(cuentaReal.#saldo);
// Error: #saldo solo es accesible dentro de su clase.

/*
private es un modificador de TypeScript.
La restricción se comprueba durante la compilación,
pero la propiedad sigue siendo normal en JavaScript.

#saldo es una propiedad privada nativa de JavaScript.
Su privacidad se mantiene durante la ejecución.

Al compilar con un target moderno, en dist/:

private saldo -> this.saldo
#saldo        -> this.#saldo

Con targets antiguos, TypeScript puede transformar
#saldo utilizando mecanismos auxiliares.
*/
```

**Salida**

```text
100
200
```

**Conclusión.** `private` proporciona privacidad a nivel de TypeScript, mientras que `#` utiliza el mecanismo de privacidad real de JavaScript.

La representación concreta de `#saldo` en el archivo compilado depende del `target` configurado en TypeScript.

---

## Reto

### Ejercicio 10 · Sistema de inventario con clases y módulos

**Explicación.** He desarrollado un pequeño sistema de inventario dividido en tres archivos: `product.ts`, `inventory.ts` y `exercises.ts`.

En `product.ts` he definido la interfaz `ProductoDatos` y una clase `Producto` que la implementa. Cada producto recibe automáticamente un identificador único mediante un contador estático, y el método `retirar()` impide retirar cantidades superiores al stock disponible.

En `inventory.ts` he creado una clase `Inventario` con un array privado de productos y métodos para agregarlos, buscarlos, listarlos y calcular su valor total.

Finalmente, en `exercises.ts` he creado tres productos, retirado unidades de uno de ellos, capturado un error por stock insuficiente y calculado el valor total del inventario.

**Código — product.ts**

```typescript
export interface ProductoDatos {
  nombre: string;
  precio: number;
  stock: number;
}

export class Producto implements ProductoDatos {
  private static contador = 0;

  public readonly id: number;

  constructor(
    public nombre: string,
    public precio: number,
    public stock: number,
  ) {
    this.id = ++Producto.contador;
  }

  retirar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error("La cantidad debe ser positiva");
    }

    if (cantidad > this.stock) {
      throw new Error("Stock insuficiente");
    }

    this.stock -= cantidad;
  }
}
```

**Código — inventory.ts**

```typescript
import { Producto, type ProductoDatos } from "./product.js";

export class Inventario {
  private productos: Producto[] = [];

  agregar(datos: ProductoDatos): Producto {
    const producto = new Producto(datos.nombre, datos.precio, datos.stock);

    this.productos.push(producto);

    return producto;
  }

  buscar(id: number): Producto | undefined {
    return this.productos.find((producto) => producto.id === id);
  }

  valorTotal(): number {
    return this.productos.reduce(
      (total, producto) => total + producto.precio * producto.stock,
      0,
    );
  }

  listar(): readonly Producto[] {
    return [...this.productos];
  }
}
```

**Código — exercises.ts**

```typescript
import { Producto, type ProductoDatos } from "./product.js";
import { Inventario } from "./inventory.js";

const inventario = new Inventario();

const datosTeclado: ProductoDatos = {
  nombre: "Teclado",
  precio: 50,
  stock: 10,
};

const tecladoInventario: Producto = inventario.agregar(datosTeclado);

const ratonInventario = inventario.agregar({
  nombre: "Ratón",
  precio: 20,
  stock: 15,
});

const monitorInventario = inventario.agregar({
  nombre: "Monitor",
  precio: 200,
  stock: 5,
});

console.log(inventario.listar());

// Retirar unidades del teclado.
tecladoInventario.retirar(3);

console.log(tecladoInventario.stock); // 7

// Intentar retirar más unidades de las disponibles.
try {
  tecladoInventario.retirar(20);
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}

// Buscar un producto por su id.
console.log(inventario.buscar(ratonInventario.id));

// Calcular el valor total del inventario.
console.log(inventario.valorTotal()); // 1650

// Comprobar restricciones de acceso.

// tecladoInventario.id = 100;
// Error: Cannot assign to 'id' because it is a
// read-only property.

// inventario.productos = [];
// Error: Property 'productos' is private and only
// accessible within class 'Inventario'.

// inventario.listar().push(monitorInventario);
// Error: Property 'push' does not exist on type
// 'readonly Producto[]'.

/*
El inventario contiene:

Teclado: 7 unidades * 50 = 350
Ratón: 15 unidades * 20 = 300
Monitor: 5 unidades * 200 = 1000

Valor total: 1650

readonly impide modificar el id desde TypeScript.

private impide acceder directamente al array
interno del inventario.

El método listar() devuelve una copia del array
tipada como readonly para impedir modificaciones
directas de la colección.
*/
```

**Salida**

```text
[
  Producto { nombre: 'Teclado', precio: 50, stock: 10, id: 1 },
  Producto { nombre: 'Ratón', precio: 20, stock: 15, id: 2 },
  Producto { nombre: 'Monitor', precio: 200, stock: 5, id: 3 }
]
7
Stock insuficiente
Producto { nombre: 'Ratón', precio: 20, stock: 15, id: 2 }
1650
```

**Cálculo del valor total**

| Producto  | Precio | Stock final |    Valor |
| --------- | -----: | ----------: | -------: |
| Teclado   |     50 |           7 |      350 |
| Ratón     |     20 |          15 |      300 |
| Monitor   |    200 |           5 |     1000 |
| **Total** |        |             | **1650** |

**Conclusión.** He combinado clases, interfaces, módulos y modificadores de acceso para desarrollar un sistema de inventario sencillo.

El contador `static` permite generar identificadores automáticamente, `readonly` impide reasignarlos desde TypeScript y `private` protege la colección interna del inventario.

Además, he utilizado excepciones para controlar operaciones incorrectas y `reduce()` para calcular el valor total de los productos.

---

## Compilación y ejecución

Para compilar el proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios del tema:

```bash
node dist/07-classes-and-modules/exercises.js
```

La compilación se ha realizado correctamente y la ejecución ha mostrado los resultados esperados.

Las notificaciones del ejercicio 7 aparecen al final de la ejecución debido a los temporizadores de `setTimeout()`.

## Conceptos utilizados

- Declaración de clases con `class`.
- Propiedades tipadas.
- Constructores y propiedades de parámetro.
- Métodos públicos.
- Modificadores de acceso `public`, `private` y `protected`.
- Propiedades `readonly`.
- Getters.
- Implementación de interfaces mediante `implements`.
- Herencia con `extends`.
- Sobrescritura de métodos con `override`.
- Clases abstractas y métodos abstractos.
- Herencia de métodos concretos.
- Temporizadores mediante `setTimeout()`.
- Manejo de excepciones con `throw`, `try` y `catch`.
- Propiedades privadas nativas de JavaScript con `#`.
- Propiedades y contadores `static`.
- Módulos ES con `import` y `export`.
- Exportaciones por defecto mediante `export default`.
- Importación de tipos mediante `type`.
- Extensiones `.js` en imports relativos con NodeNext.
- Arrays de objetos tipados.
- Arrays de solo lectura con `readonly Producto[]`.
- Métodos de arrays `sort()`, `map()`, `find()` y `reduce()`.
- Organización del código en múltiples archivos.
- Encapsulación y protección del estado interno de los objetos.
