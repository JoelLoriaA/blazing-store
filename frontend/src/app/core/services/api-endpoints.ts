export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    me: '/auth/me'
  },

  productos: {
    listar: '/productos',
    detalle: (id: number) => `/productos/${id}`,
    buscar: '/productos/search'
  },

  categorias: {
    listar: '/categorias'
  },

  marcas: {
    listar: '/marcas'
  },

  carrito: {
    obtener: '/carrito',
    agregar: '/carrito/agregar',
    actualizar: '/carrito/actualizar',
    eliminar: (id: number) => `/carrito/${id}`
  },

  ordenes: {
    listar: '/ordenes',
    checkout: '/ordenes/checkout'
  },

  admin: {
    productos: '/admin/productos',
    categorias: '/admin/categorias',
    marcas: '/admin/marcas',
    inventario: '/admin/inventario',
    reportes: '/admin/reportes'
  },

  parametros: '/parametros',
  empresa: '/empresa'
};