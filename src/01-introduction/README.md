# 01 · Introducción a TypeScript

## Básicos

### Ejercicio 1 · Variables con tipos explícitos

**Explicación.** He declarado tres variables utilizando anotaciones de tipo (`string`, `number` y `boolean`) y he mostrado sus valores por consola.

```typescript
let nombre: string = "Sara";
let edad: number = 30;
let esEstudiante: boolean = true;

console.log(nombre, edad, esEstudiante);
```

**Salida**

```text
Sara 30 true
```

---

### Ejercicio 2 · Inferencia de tipos

**Explicación.** He declarado las mismas variables sin indicar sus tipos. TypeScript los deduce automáticamente a partir de los valores asignados.

```typescript
let nombre2 = "Sara";
let edad2 = 30;
let esEstudiante2 = true;

console.log(nombre2, edad2, esEstudiante2);
```

**Salida**

```text
Sara 30 true
```

---

### Ejercicio 3 · Error de asignación

**Explicación.** He intentado asignar un texto a una variable de tipo `number`. TypeScript detecta que los tipos son incompatibles y muestra un error. He dejado la asignación comentada para que el programa compile correctamente.

```typescript
// edad = "treinta";
// Error TS2322: Type 'string' is not assignable to type 'number'.

console.log(edad);
```

**Salida**

```text
30
```

---

### Ejercicio 4 · Función con parámetros tipados

**Explicación.** He creado una función que calcula el precio total multiplicando el precio por la cantidad. He definido los tipos de los parámetros y del retorno. También he comprobado que TypeScript detecta llamadas con tipos incorrectos o argumentos insuficientes.

```typescript
function calcularTotal(precio: number, cantidad: number): number {
  return precio * cantidad;
}

console.log(calcularTotal(19.99, 3));

// calcularTotal("19.99", 3);
// Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

// calcularTotal(19.99);
// Error TS2554: Expected 2 arguments, but got 1.
```

**Salida**

```text
59.97
```

---

## Para pensar

### Ejercicio 5 · Comportamiento de los tipos

**Explicación.** He comprobado cómo se comportan las variables declaradas con `let` y `const`. Una variable cuyo tipo se ha inferido como `number` no admite un `string`, mientras que una constante no puede reasignarse. La variable `c`, al no tener valor inicial ni anotación, permite asignaciones de distintos tipos.

```typescript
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

console.log(a, b, c);
```

**Salida**

```text
20 10 diez
```

**Conclusión.** Aunque TypeScript permite las asignaciones realizadas a `c`, cambiar el tipo de una variable puede provocar errores si posteriormente se realizan operaciones incompatibles. Conviene declarar tipos concretos cuando sea necesario.

---

### Ejercicio 6 · Errores lógicos

**Explicación.** He probado una función que debería calcular el área de un rectángulo, pero suma la base y la altura en lugar de multiplicarlas. TypeScript no detecta el error porque la operación utiliza números y devuelve un número, tal como indican los tipos.

```typescript
function areaRectangulo(base: number, altura: number): number {
  return base + altura;
}

console.log(areaRectangulo(5, 3));
```

**Salida**

```text
8
```

**Conclusión.** El resultado correcto sería `15`. TypeScript comprueba la compatibilidad de los tipos, pero no puede determinar si una operación matemática representa correctamente lo que queremos calcular.

---

### Ejercicio 7 · Compilación de TypeScript

**Explicación.** He compilado el proyecto mediante `npm run build` y he examinado el archivo JavaScript generado en la carpeta `dist/`.

```bash
npm run build
```

**Resultado**

Al compilar:

- Desaparecen las anotaciones de tipo, como `: string`, `: number` y `: boolean`.
- Se mantienen las operaciones, los valores y la lógica de las funciones.
- Se mantienen las llamadas a `console.log`.
- Los comentarios pueden conservarse dependiendo de la configuración del compilador.
- Algunas instrucciones pueden transformarse según el `target` configurado.

**Conclusión.** TypeScript utiliza los tipos durante la compilación, pero el archivo generado es JavaScript que puede ejecutarse con Node.js.

---

## Reto

### Ejercicio 8 · Función de descuento tipada

**Explicación.** He convertido una función JavaScript a TypeScript añadiendo los tipos de sus parámetros y del valor de retorno. Después he probado distintas llamadas incorrectas para comprobar qué errores detecta el compilador.

```typescript
function aplicarDescuento(precio: number, porcentaje: number): number {
  return precio - (precio * porcentaje) / 100;
}

// Llamada correcta.
console.log(aplicarDescuento(100, 20));

// Llamadas incorrectas:

// aplicarDescuento("19.99", 20);
// Error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.

// aplicarDescuento(19.99);
// Error TS2554: Expected 2 arguments, but got 1.

// aplicarDescuento({ precio: 10 }, 20);
// Error TS2345: Argument of type '{ precio: number; }' is not assignable to parameter of type 'number'.

// Porcentaje superior al 100.
console.log(aplicarDescuento(100, 150));
```

**Salida**

```text
80
-50
```

**Conclusión.** TypeScript detecta errores relacionados con tipos incompatibles y argumentos incorrectos, pero no rechaza un descuento del `150 %`, porque sigue siendo un valor de tipo `number`.

Para evitar resultados ilógicos, como un precio negativo, sería necesario añadir una validación que comprobase que el porcentaje está comprendido entre `0` y `100`.

---

## Compilación y ejecución

Para compilar todos los archivos TypeScript del proyecto:

```bash
npm run build
```

Para ejecutar los ejercicios de este tema:

```bash
node dist/01-introduction/exercises.js
```

También puedo utilizar:

```bash
npm run watch
```

para que TypeScript compile automáticamente los cambios cuando guardo los archivos.

## Conceptos aprendidos

- Diferencias entre JavaScript y TypeScript.
- Anotaciones explícitas de tipos.
- Inferencia de tipos.
- Tipado de parámetros y valores de retorno.
- Detección de errores durante la compilación.
- Diferencias entre errores de tipos y errores lógicos.
- Compilación de archivos `.ts` a `.js` mediante `tsc`.
