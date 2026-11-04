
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
    public stock: number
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
