import { Producto } from '../models/producto.model';

export const MOCK_PRODUCTOS: Producto[] = [
  {
    idProducto: 1,
    nombre: 'Nike Dunk Low Panda',
    descripcion: 'Sneaker clásico blanco y negro, estilo urbano premium.',
    categoria: 'Sneakers',
    precio: 89900,
    stock: 4,
    tieneImpuesto: true,
    imagenUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
  },
  {
    idProducto: 2,
    nombre: 'Harley Davidson Vintage Tee',
    descripcion: 'Camiseta vintage con gráfico frontal, pieza única.',
    categoria: 'Vintage',
    precio: 34900,
    stock: 1,
    tieneImpuesto: true,
    imagenUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'
  },
  {
    idProducto: 3,
    nombre: 'Carhartt Work Jacket',
    descripcion: 'Jacket estilo workwear, resistente y versátil.',
    categoria: 'Jackets',
    precio: 75900,
    stock: 2,
    tieneImpuesto: true,
    imagenUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5'
  }
];