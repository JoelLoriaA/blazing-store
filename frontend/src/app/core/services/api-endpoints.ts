export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/registro',
    me: '/auth/me'
  },

  productos: {
    listar: '/productos',
    detalle: (id: number) => `/productos/${id}`,
    buscar: '/productos/buscar'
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
    actualizar: (id: number) => `/carrito/items/${id}`,
    eliminar: (id: number) => `/carrito/items/${id}`
  },

  ordenes: {
    listar: '/ordenes',
    checkout: '/checkout'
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
