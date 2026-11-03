export {};

// BÁSICOS 

/* 1. Declara nombre (string), edad (number) y esEstudiante (boolean) con anotación explícita 
y muéstralas con console.log. */

console.log("Ejercicio 1: ");

let nombre: string = "Sara";
let edad: number = 30;
let esEstudiante: boolean = true;

console.log(nombre, edad, esEstudiante);


/* 2. Declara las mismas tres variables sin anotación y comprueba, pasando el ratón por encima en VS Code, 
que TypeScript infiere los mismos tipos. */

console.log("Ejercicio 2: ");

let nombre2 = "Sara";
let edad2 = 30;
let esEstudiante2 = true;

console.log(nombre2, edad2, esEstudiante2);


/* 3. Intenta asignar un string a edad. Copia el mensaje de error completo en un comentario y 
déjalo comentado. */

console.log("Ejercicio 3: ");

// edad = "treinta";
// Error TS2322: Type 'string' is not assignable to type 'number'.

console.log(edad);


/* 4. Escribe calcularTotal(precio: number, cantidad: number): number y llámala correctamente. 
Después añade, comentadas, dos llamadas incorrectas con el error que da cada una. */

console.log("Ejercicio 4: ");

function calcularTotal(precio: number, cantidad: number): number {
  return precio * cantidad;
}

console.log(calcularTotal(19.99, 3));

// calcularTotal("19.99", 3);
// Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

// calcularTotal(19.99);
// Error TS2554: Expected 2 arguments, but got 1.


// PARA PENSAR 

/* 5. Predice si cada línea compila antes de probarlo, y luego comprueba:

let a = 10;
a = 20;
a = "veinte";

const b = 10;
b = 20;

let c;
c = 10;
c = "diez";

Una de las tres variables acepta ambos tipos sin error. 
Explica en un comentario por qué y qué tiene de peligroso. */

console.log("Ejercicio 5: ");

let a = 10;
a = 20;
// a = "veinte";
// Error TS2322: Type 'string' is not assignable to type 'number'.

const b = 10;
// b = 20;
// Error TS2588: Cannot assign to 'b' because it is a constant.

let c;
c = 10;
c = "diez";

/* La variable c acepta ambos tipos porque no tiene un valor inicial ni una anotación de tipo.

TypeScript permite estas asignaciones, pero cambiar el tipo de una variable puede provocar 
errores si después intentamos realizar operaciones incompatibles. */

console.log(a, b, c);


/* 6. Esta función compila sin errores pero tiene un fallo lógico. 
TypeScript no puede detectarlo: explica en un comentario por qué el tipado estático no ayuda aquí.

function areaRectangulo(base: number, altura: number): number {
  return base + altura;
} */

console.log("Ejercicio 6: ");

function areaRectangulo(base: number, altura: number): number {
  return base + altura;
}

console.log(areaRectangulo(5, 3)); // 8

/* La función debería multiplicar la base por la altura, pero está sumando los valores.
TypeScript no detecta el error porque los parámetros son number y la suma también devuelve un number.
El compilador comprueba los tipos, no si la operación matemática es la correcta. */


/* 7. Compila exercises.ts y abre el .js generado en dist/. 
Anota en un comentario qué ha desaparecido y qué se ha mantenido respecto al .ts. */

console.log("Ejercicio 7: ");

/* Al compilar TypeScript:

- Desaparecen las anotaciones de tipo.
- Se mantienen las operaciones y la lógica de las funciones.
- Se mantienen los valores y los console.log.
- Los comentarios pueden mantenerse según la configuración.
- Algunas instrucciones pueden transformarse según el target.

El archivo JavaScript generado ya no contiene los tipos. */


// RETO 

/* 8. Convierte a TypeScript esta función de JavaScript, con tipos en parámetros y retorno. 
Después demuestra con llamadas comentadas que cada uno de los tres usos incorrectos del 
principio del apartado ("19.99", un solo argumento, un objeto) es rechazado por el compilador, 
copiando el mensaje de error junto a cada uno.

function aplicarDescuento(precio, porcentaje) {
  return precio - (precio * porcentaje) / 100;
}

Añade una cuarta llamada con porcentaje igual a 150. ¿La rechaza TypeScript? 
Explica en un comentario qué tipo de errores sí detecta el compilador y cuáles no. */

console.log("Ejercicio 8: ");

function aplicarDescuento(precio: number, porcentaje: number): number {
  return precio - (precio * porcentaje) / 100;
}

// Llamada correcta.
console.log(aplicarDescuento(100, 20)); // 80

// Llamadas incorrectas:

// aplicarDescuento("19.99", 20);
// Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

// aplicarDescuento(19.99);
// Error TS2554: Expected 2 arguments, but got 1.

// aplicarDescuento({ precio: 10 }, 20);
// Error TS2345: Argument of type '{ precio: number; }' is not assignable to parameter of type 'number'.

// Porcentaje superior al 100.
console.log(aplicarDescuento(100, 150)); // -50

/* TypeScript no rechaza el porcentaje 150 porque es un number.

El compilador detecta errores de tipos, argumentos incorrectos
y propiedades inexistentes.

No detecta errores lógicos, como aplicar un descuento superior
al 100 % o utilizar una operación matemática equivocada.

Para evitar esos errores hay que validar los valores. */
