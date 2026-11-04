
export interface Punto {
  x: number;
  y: number;
}

export function distancia(a: Punto, b: Punto): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export default class Segmento {
  constructor(
    public inicio: Punto,
    public fin: Punto
  ) {}

  longitud(): number {
    return distancia(this.inicio, this.fin);
  }
}
