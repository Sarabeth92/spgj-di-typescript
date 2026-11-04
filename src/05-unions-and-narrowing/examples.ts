export {};

// 05 · UNIONES Y NARROWING

// 1. Tipos unión
console.log("1. Tipos unión");

// Una variable puede aceptar varios tipos.
let id: string | number;

id = 42;
console.log(id);

id = "abc";
console.log(id);

// id = true;
// Error: boolean no es asignable a string | number.


// 2. Propiedades comunes de una unión
console.log("2. Propiedades comunes de una unión");

function mostrar(id: string | number): void {
  console.log(id.toString());

  // console.log(id.toUpperCase());
  // Error: toUpperCase no existe en number.
}

mostrar(123);
mostrar("abc");


// 3. Narrowing con typeof
console.log("3. Narrowing con typeof");

function formatearId(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }

  return id.toFixed(0);
}

console.log(formatearId("abc"));
console.log(formatearId(42));


// 4. Narrowing con in
console.log("4. Narrowing con in");

interface Perro {
  ladrar(): void;
}

interface Gato {
  maullar(): void;
}

function hablar(animal: Perro | Gato): void {
  if ("ladrar" in animal) {
    animal.ladrar();
  } else {
    animal.maullar();
  }
}

const perro: Perro = {
  ladrar() {
    console.log("Guau");
  },
};

const gato: Gato = {
  maullar() {
    console.log("Miau");
  },
};

hablar(perro);
hablar(gato);


// 5. Narrowing con instanceof
console.log("5. Narrowing con instanceof");

function describir(valor: Date | string): string {
  if (valor instanceof Date) {
    return valor.toISOString();
  }

  return valor.trim();
}

console.log(describir(new Date("2026-09-16T12:00:00Z")));
console.log(describir("  Hola  "));


// 6. Tipos literales
console.log("6. Tipos literales");

type Direccion = "norte" | "sur" | "este" | "oeste";

let rumbo: Direccion = "norte";

console.log(rumbo);

rumbo = "sur";
console.log(rumbo);

// rumbo = "arriba";
// Error: "arriba" no pertenece a Direccion.

type DadoSeis = 1 | 2 | 3 | 4 | 5 | 6;
type Respuesta = true | "pendiente";

const dado: DadoSeis = 6;
const respuesta: Respuesta = "pendiente";

console.log(dado);
console.log(respuesta);


// 7. Inferencia de tipos literales
console.log("7. Inferencia de tipos literales");

const direccionFija = "norte"; // Tipo literal "norte".
let direccionVariable = "norte"; // Tipo string.

console.log(direccionFija);
console.log(direccionVariable);

// let otroRumbo: Direccion = direccionVariable;
// Error: string no es asignable a Direccion.

const config = { modo: "oscuro" };
const config2 = { modo: "oscuro" } as const;

// config.modo es string.
// config2.modo es el literal "oscuro" y readonly.

console.log(config);
console.log(config2);


// 8. Uniones discriminadas
console.log("8. Uniones discriminadas");

interface Circulo {
  tipo: "circulo";
  radio: number;
}

interface Rectangulo {
  tipo: "rectangulo";
  base: number;
  altura: number;
}

type Figura = Circulo | Rectangulo;

function area(figura: Figura): number {
  switch (figura.tipo) {
    case "circulo":
      return Math.PI * figura.radio ** 2;

    case "rectangulo":
      return figura.base * figura.altura;
  }
}

const circulo: Circulo = {
  tipo: "circulo",
  radio: 2,
};

const rectangulo: Rectangulo = {
  tipo: "rectangulo",
  base: 3,
  altura: 4,
};

console.log(area(circulo));
console.log(area(rectangulo));


// 9. Estados de una petición
console.log("9. Estados de una petición");

type EstadoPeticion =
  | { estado: "cargando" }
  | { estado: "listo"; datos: string[] }
  | { estado: "error"; mensaje: string };

function render(p: EstadoPeticion): string {
  switch (p.estado) {
    case "cargando":
      return "Cargando…";

    case "listo":
      return `${p.datos.length} elementos`;

    case "error":
      return `Error: ${p.mensaje}`;
  }
}

console.log(render({ estado: "cargando" }));
console.log(render({ estado: "listo", datos: ["Ana", "Luis"] }));
console.log(render({ estado: "error", mensaje: "Sin conexión" }));


// 10. Comprobación exhaustiva con never
console.log("10. Comprobación exhaustiva con never");

function areaSegura(figura: Figura): number {
  switch (figura.tipo) {
    case "circulo":
      return Math.PI * figura.radio ** 2;

    case "rectangulo":
      return figura.base * figura.altura;

    default: {
      const nunca: never = figura;
      throw new Error(`Figura desconocida: ${JSON.stringify(nunca)}`);
    }
  }
}

console.log(areaSegura(circulo));
console.log(areaSegura(rectangulo));

// Si añadimos un nuevo tipo de figura y no lo tratamos
// en el switch, TypeScript detectará el error en never.


// 11. null y undefined
console.log("11. null y undefined");

function buscar(
  nombres: string[],
  letra: string
): string | undefined {
  return nombres.find(n => n.startsWith(letra));
}

const resultado = buscar(["Ana", "Luis"], "L");

// resultado.toUpperCase();
// Error: resultado podría ser undefined.

if (resultado !== undefined) {
  console.log(resultado.toUpperCase());
}

// Encadenamiento opcional.
console.log(resultado?.toUpperCase());

// Coalescencia nula.
const nombre = resultado ?? "nadie";
console.log(nombre);

const noEncontrado = buscar(["Ana", "Luis"], "Z");
console.log(noEncontrado ?? "nadie");


// 12. Funciones de guarda
console.log("12. Funciones de guarda");

function esCirculo(figura: Figura): figura is Circulo {
  return figura.tipo === "circulo";
}

const figuras: Figura[] = [
  { tipo: "circulo", radio: 2 },
  { tipo: "rectangulo", base: 3, altura: 4 },
  { tipo: "circulo", radio: 5 },
];

const circulos = figuras.filter(esCirculo);

// TypeScript sabe que circulos es Circulo[].
console.log(circulos);

circulos.forEach(circulo => {
  console.log(`Radio: ${circulo.radio}`);
});
