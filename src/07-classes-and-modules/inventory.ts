
import { Producto, type ProductoDatos } from "./product.js";

export class Inventario {
  private productos: Producto[] = [];

  agregar(datos: ProductoDatos): Producto {
    const producto = new Producto(
      datos.nombre,
      datos.precio,
      datos.stock
    );

    this.productos.push(producto);

    return producto;
  }

  buscar(id: number): Producto | undefined {
    return this.productos.find(producto => producto.id === id);
  }

  valorTotal(): number {
    return this.productos.reduce(
      (total, producto) => total + producto.precio * producto.stock,
      0
    );
  }

  listar(): readonly Producto[] {
    return [...this.productos];
  }
}
