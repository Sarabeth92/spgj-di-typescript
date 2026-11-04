
import Circulo, { distancia, type Punto } from "./geometry.js";
import { Producto, type ProductoDatos } from "./product.js";
import { Inventario } from "./inventory.js";

// BÁSICOS 

/* 1. Escribe class Libro con titulo, autor y paginas como propiedades de parámetro públicas, 
y un método resumen(): string. */

console.log("Ejercicio 1: ");

// Interfaz utilizada por Libro en el ejercicio 3.
interface Comparable {
  comparar(otro: this): number;
}

class Libro implements Comparable {
  private prestado = false;

  constructor(
    public titulo: string,
    public autor: string,
    public paginas: number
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


/* 2. Añade a Libro una propiedad private prestado = false y los métodos prestar() y devolver(),
que lancen un Error si el estado no lo permite, y un getter disponible. Intenta acceder 
a prestado desde fuera y deja el error comentado. */

console.log("Ejercicio 2: ");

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


/* 3. Declara interface Comparable con comparar(otro: this): number y haz que Libro la 
implemente comparando por número de páginas. Ordena un array de libros con ella. */

console.log("Ejercicio 3: ");

// La interfaz Comparable está declarada antes de Libro.
// Libro la implementa mediante implements Comparable
// y su método comparar() compara el número de páginas.

const libros = [
  new Libro("El Hobbit", "Tolkien", 310),
  new Libro("Drácula", "Bram Stoker", 418),
  new Libro("Frankenstein", "Mary Shelley", 280)
];

libros.sort((a, b) => a.comparar(b));

console.log(libros.map(libro => libro.titulo));


/* 4. Escribe class Vehiculo con marca y protected velocidad = 0, y acelerar(cantidad: number). 
Crea class Coche extends Vehiculo que sobrescriba acelerar (con override) limitando la 
velocidad a 120. */

console.log("Ejercicio 4: ");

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


/* 5. Crea geometry.ts que exporte interface Punto, una función distancia y una clase Circulo 
por defecto. Impórtalos en exercises.ts usando type para la interfaz. */

console.log("Ejercicio 5: ");

const puntoA: Punto = { x: 0, y: 0 };
const puntoB: Punto = { x: 3, y: 4 };

console.log(distancia(puntoA, puntoB));

const circulo = new Circulo(puntoA, 2);

console.log(circulo.area());


// PARA PENSAR 

/* 6. Este código compila y funciona, pero rompe una regla de diseño. 
Explica cuál en un comentario y corrígelo con modificadores:

class Contador {
  valor = 0;
  incrementar() { this.valor++; }
}
const c = new Contador();
c.valor = -50;  */

console.log("Ejercicio 6: ");

/* El código original rompe el principio de encapsulación.

La propiedad valor es pública y puede modificarse directamente desde fuera de la clase, 
incluso asignando valores negativos que no deberían permitirse.

La solución es declarar valor como private y permitir su consulta mediante un getter. */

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


/* 7. Escribe abstract class Notificacion con abstract enviar(): void y un método concreto 
programar(segundos: number) que llame a enviar tras ese tiempo con setTimeout. 
Implementa NotificacionEmail y NotificacionSMS. ¿Por qué no puedes hacer new Notificacion()? */

console.log("Ejercicio 7: ");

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

/* No puedo utilizar new Notificacion() porque es una clase abstracta.
Está diseñada para ser heredada y contiene un método abstracto que deben implementar sus hijas. */


/* 8. Quita la extensión .js de un import y anota el mensaje de error completo. 
Después cámbiala por .ts y anota qué ocurre. Explica en un comentario por qué la correcta es .js. */

console.log("Ejercicio 8: ");

// import { distancia } from "./geometry";

/* Con moduleResolution: "NodeNext", TypeScript muestra:

Relative import paths need explicit file extensions in
ECMAScript imports when '--moduleResolution' is 'node16'
or 'nodenext'. Did you mean './geometry.js'? */

// import { distancia } from "./geometry.ts";

/* En una configuración NodeNext que emite JavaScript, TypeScript normalmente muestra:

An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled.

La extensión correcta es .js porque TypeScript compila geometry.ts como geometry.js.
Node ejecuta el JavaScript generado, no el archivo TypeScript original.
Por eso escribimos "./geometry.js" en el import. */

console.log("Import correcto: ./geometry.js");


/* 9. ¿Qué diferencia hay entre private saldo y #saldo? Escribe la misma clase con ambos, 
compila y compara los dos .js generados en dist/. */

console.log("Ejercicio 9: ");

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

/* private es un modificador de TypeScript. La restricción se comprueba durante la compilación,
pero la propiedad sigue siendo normal en JavaScript.

#saldo es una propiedad privada nativa de JavaScript. Su privacidad se mantiene durante la ejecución.

Al compilar con un target moderno, en dist/:
private saldo -> this.saldo
#saldo        -> this.#saldo

Con targets antiguos, TypeScript puede transformar #saldo utilizando mecanismos auxiliares. */


// RETO

/* 10. Modela un pequeño inventario en tres archivos:
product.ts: interface ProductoDatos (nombre, precio, stock) y class Producto implements 
ProductoDatos con propiedades de parámetro, readonly id generado automáticamente (un contador static) 
y un método retirar(cantidad) que no permita dejar el stock negativo.

inventory.ts: class Inventario con un array private de productos y los métodos 
agregar(datos: ProductoDatos): Producto, buscar(id: number): Producto | undefined, 
valorTotal(): number y listar(): readonly Producto[].

exercises.ts: importa ambos (con import type donde corresponda), crea un inventario con tres 
productos, retira stock de uno, intenta retirar más del disponible capturando el error, 
e imprime el valor total.

Comprueba con líneas comentadas que TypeScript rechaza modificar el id de un producto y 
acceder al array interno del inventario desde fuera. */

console.log("Ejercicio 10: ");

const inventario = new Inventario();

const datosTeclado: ProductoDatos = {
  nombre: "Teclado",
  precio: 50,
  stock: 10
};

const tecladoInventario: Producto = inventario.agregar(datosTeclado);

const ratonInventario = inventario.agregar({
  nombre: "Ratón",
  precio: 20,
  stock: 15
});

const monitorInventario = inventario.agregar({
  nombre: "Monitor",
  precio: 200,
  stock: 5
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

/* El inventario contiene:

Teclado: 7 unidades * 50 = 350
Ratón: 15 unidades * 20 = 300
Monitor: 5 unidades * 200 = 1000

Valor total: 1650

readonly impide modificar el id desde TypeScript.

private impide acceder directamente al array
interno del inventario.

El método listar() devuelve una copia del array
tipada como readonly para impedir modificaciones
directas de la colección. */
