
export {};

// 1. Declarar una clase
console.log("1. Declarar una clase");

class Producto {
  nombre: string;
  precio: number;
  stock: number;

  constructor(nombre: string, precio: number, stock = 0) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  valorInventario(): number {
    return this.precio * this.stock;
  }
}

const teclado = new Producto("Teclado", 49.99, 12);

console.log(teclado);
console.log(teclado.valorInventario()); // 599.88


// 2. Inicialización de propiedades
console.log("2. Inicialización de propiedades");

class Usuario {
  nombre: string;
  email: string;

  constructor(nombre: string, email: string) {
    this.nombre = nombre;
    this.email = email;
  }
}

const usuario = new Usuario("Ana", "ana@correo.com");

console.log(usuario);

// Si no inicializamos email en el constructor,
// TypeScript muestra un error con strict activado.


// 3. Propiedades de parámetro
console.log("3. Propiedades de parámetro");

class ProductoSimple {
  constructor(
    public nombre: string,
    public precio: number,
    public stock = 0
  ) {}

  valorInventario(): number {
    return this.precio * this.stock;
  }
}

const raton = new ProductoSimple("Ratón", 19.99, 5);

console.log(raton);
console.log(raton.valorInventario());


// 4. Modificadores de acceso
console.log("4. Modificadores de acceso");

class CuentaBancaria {
  readonly iban: string;
  private saldo: number;

  constructor(iban: string, saldoInicial = 0) {
    this.iban = iban;
    this.saldo = saldoInicial;
  }

  ingresar(cantidad: number): void {
    if (cantidad <= 0) {
      throw new Error("La cantidad debe ser positiva");
    }

    this.saldo += cantidad;
  }

  consultar(): number {
    return this.saldo;
  }
}

const cuenta = new CuentaBancaria("ES00 1234", 100);

cuenta.ingresar(50);

console.log(cuenta.iban);
console.log(cuenta.consultar()); // 150

// cuenta.saldo = 1000000;
// Error: saldo es private.

// cuenta.iban = "otro";
// Error: iban es readonly.


// 5. Getters y setters
console.log("5. Getters y setters");

class Temperatura {
  private _celsius = 0;

  get celsius(): number {
    return this._celsius;
  }

  set celsius(valor: number) {
    if (valor < -273.15) {
      throw new Error("Por debajo del cero absoluto");
    }

    this._celsius = valor;
  }

  get fahrenheit(): number {
    return this._celsius * 1.8 + 32;
  }
}

const temperatura = new Temperatura();

temperatura.celsius = 25;

console.log(temperatura.celsius);
console.log(temperatura.fahrenheit); // 77

// temperatura.celsius = -300;
// Error en ejecución: por debajo del cero absoluto.


// 6. Implementar interfaces con implements
console.log("6. Implementar interfaces con implements");

interface Reproducible {
  reproducir(): void;
  pausar(): void;
  readonly duracion: number;
}

class Cancion implements Reproducible {
  constructor(
    public titulo: string,
    public readonly duracion: number
  ) {}

  reproducir(): void {
    console.log(`Reproduciendo: ${this.titulo}`);
  }

  pausar(): void {
    console.log(`Pausando: ${this.titulo}`);
  }
}

const cancion = new Cancion("Mi canción", 180);

cancion.reproducir();
cancion.pausar();

console.log(cancion.duracion);

// Si faltase el método pausar(),
// TypeScript mostraría un error en la clase Cancion.


// 7. Herencia con extends y super
console.log("7. Herencia con extends y super");

class Empleado {
  constructor(
    public nombre: string,
    protected salarioBase: number
  ) {}

  salario(): number {
    return this.salarioBase;
  }
}

class Directivo extends Empleado {
  constructor(
    nombre: string,
    salarioBase: number,
    private bonus: number
  ) {
    super(nombre, salarioBase);
  }

  override salario(): number {
    return this.salarioBase + this.bonus;
  }
}

const directivo = new Directivo("Eva", 40000, 8000);

console.log(directivo.nombre);
console.log(directivo.salario()); // 48000

// console.log(directivo.salarioBase);
// Error: salarioBase es protected.


// 8. Clases abstractas
console.log("8. Clases abstractas");

abstract class Figura {
  constructor(public nombre: string) {}

  abstract area(): number;

  describir(): string {
    return `${this.nombre}: ${this.area().toFixed(2)}`;
  }
}

class Circulo extends Figura {
  constructor(private radio: number) {
    super("Círculo");
  }

  area(): number {
    return Math.PI * this.radio ** 2;
  }
}

const circulo = new Circulo(3);

console.log(circulo.area());
console.log(circulo.describir());

// const figura = new Figura("Figura");
// Error: no se puede instanciar una clase abstracta.


// 9. Métodos estáticos
console.log("9. Métodos estáticos");

class Calculadora {
  static sumar(a: number, b: number): number {
    return a + b;
  }

  static multiplicar(a: number, b: number): number {
    return a * b;
  }
}

console.log(Calculadora.sumar(5, 3));
console.log(Calculadora.multiplicar(4, 2));

// Los métodos static se llaman desde la clase,
// sin crear una instancia.


// 10. Módulos e importaciones
console.log("10. Módulos e importaciones");

// Para este ejemplo utilizaremos shapes.ts.
//
// import Segmento, { distancia, type Punto } from "./shapes.js";
//
// const a: Punto = { x: 0, y: 0 };
// const b: Punto = { x: 3, y: 4 };
//
// console.log(distancia(a, b));             // 5
// console.log(new Segmento(a, b).longitud()); // 5
//
// El import se deja comentado para poder ejecutar
// examples.ts de forma independiente.
//
// En NodeNext se escribe .js aunque el archivo
// original tenga extensión .ts.


// 11. import type
console.log("11. import type");

// Cuando solo necesitamos una interfaz o un tipo:
//
// import type { Punto } from "./shapes.js";
//
// Cuando necesitamos tipos y valores:
//
// import { distancia, type Punto } from "./shapes.js";
//
// Las interfaces y los alias desaparecen al compilar.
// import type indica que la importación solo se
// utiliza durante la comprobación de tipos.
