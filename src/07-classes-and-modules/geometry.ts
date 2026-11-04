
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
    public radio: number
  ) {}

  area(): number {
    return Math.PI * this.radio ** 2;
  }
}
