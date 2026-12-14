import { Categoria } from '../models/categoria.model';
import { Color } from '../models/color.model';
import { Marca } from '../models/marca.model';
import { Producto } from '../models/producto.model';
import { Talla } from '../models/talla.model';

const CATEGORIAS = {
  sneakers: {
    idCategoria: 1,
    nombre: 'Sneakers',
    descripcion: 'Calzado urbano y siluetas premium.',
    activo: true,
  },
  vintage: {
    idCategoria: 2,
    nombre: 'Vintage',
    descripcion: 'Piezas graficas y prendas seleccionadas.',
    activo: true,
  },
  jackets: {
    idCategoria: 3,
    nombre: 'Jackets',
    descripcion: 'Capas superiores para outfits urbanos.',
    activo: true,
  },
} satisfies Record<string, Categoria>;

const MARCAS = {
  blazing: {
    idMarca: 1,
    nombre: 'Blazing Select',
    descripcion: 'Curaduria propia de Blazing.',
    activo: true,
  },
  northline: {
    idMarca: 2,
    nombre: 'Northline',
    descripcion: 'Inspiracion workwear y outdoor urbano.',
    activo: true,
  },
} satisfies Record<string, Marca>;

const TALLAS = {
  s: { idTalla: 1, nombre: 'S', descripcion: 'Small', activo: true },
  m: { idTalla: 2, nombre: 'M', descripcion: 'Medium', activo: true },
  l: { idTalla: 3, nombre: 'L', descripcion: 'Large', activo: true },
  us8: { idTalla: 4, nombre: 'US 8', descripcion: 'Talla de calzado US 8', activo: true },
  us9: { idTalla: 5, nombre: 'US 9', descripcion: 'Talla de calzado US 9', activo: true },
} satisfies Record<string, Talla>;

const COLORES = {
  blancoNegro: { idColor: 1, nombre: 'Blanco/Negro', codigoHex: '#f5f5f5', activo: true },
  negro: { idColor: 2, nombre: 'Negro', codigoHex: '#111111', activo: true },
  crema: { idColor: 3, nombre: 'Crema', codigoHex: '#e8dcc7', activo: true },
  cafe: { idColor: 4, nombre: 'Cafe', codigoHex: '#6b4a2f', activo: true },
} satisfies Record<string, Color>;

export const MOCK_PRODUCTOS: Producto[] = [
  {
    idProducto: 1,
    nombre: 'Dunk Low Panda',
    descripcion: 'Sneaker clasico blanco y negro, estilo urbano premium.',
    marca: MARCAS.blazing,
    categoria: CATEGORIAS.sneakers,
    tieneImpuesto: true,
    activo: true,
    imagenes: [
      {
        idImagenProducto: 1,
        url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        textoAlternativo: 'Sneaker urbano blanco y negro',
        principal: true,
        orden: 1,
      },
    ],
    items: [
      {
        idProductoItem: 101,
        sku: 'BLZ-DLP-BN-US8',
        talla: TALLAS.us8,
        color: COLORES.blancoNegro,
        precio: 89900,
        stock: 2,
        activo: true,
      },
      {
        idProductoItem: 102,
        sku: 'BLZ-DLP-BN-US9',
        talla: TALLAS.us9,
        color: COLORES.blancoNegro,
        precio: 92900,
        stock: 2,
        activo: true,
      },
    ],
  },
  {
    idProducto: 2,
    nombre: 'Vintage Graphic Tee',
    descripcion: 'Camiseta vintage con grafico frontal, pieza de rotacion urbana.',
    marca: MARCAS.blazing,
    categoria: CATEGORIAS.vintage,
    tieneImpuesto: true,
    activo: true,
    imagenes: [
      {
        idImagenProducto: 2,
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
        textoAlternativo: 'Camiseta vintage grafica',
        principal: true,
        orden: 1,
      },
    ],
    items: [
      {
        idProductoItem: 201,
        sku: 'BLZ-VGT-NEG-M',
        talla: TALLAS.m,
        color: COLORES.negro,
        precio: 34900,
        stock: 1,
        activo: true,
      },
      {
        idProductoItem: 202,
        sku: 'BLZ-VGT-CRE-L',
        talla: TALLAS.l,
        color: COLORES.crema,
        precio: 36900,
        stock: 3,
        activo: true,
      },
    ],
  },
  {
    idProducto: 3,
    nombre: 'Workwear Jacket',
    descripcion: 'Jacket estilo workwear, resistente y versatil.',
    marca: MARCAS.northline,
    categoria: CATEGORIAS.jackets,
    tieneImpuesto: true,
    activo: true,
    imagenes: [
      {
        idImagenProducto: 3,
        url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5',
        textoAlternativo: 'Jacket urbana estilo workwear',
        principal: true,
        orden: 1,
      },
    ],
    items: [
      {
        idProductoItem: 301,
        sku: 'NRL-WJK-CAF-M',
        talla: TALLAS.m,
        color: COLORES.cafe,
        precio: 75900,
        stock: 2,
        activo: true,
      },
      {
        idProductoItem: 302,
        sku: 'NRL-WJK-NEG-L',
        talla: TALLAS.l,
        color: COLORES.negro,
        precio: 78900,
        stock: 1,
        activo: true,
      },
    ],
  },
];
