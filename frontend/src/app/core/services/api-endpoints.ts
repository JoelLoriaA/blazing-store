export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/registro',
    me: '/auth/me',
  },

  productos: {
    listar: '/productos',
    detalle: (id: number) => `/productos/${id}`,
    buscar: '/productos/buscar',
    admin: '/admin/productos',
    adminActualizar: (id: number) => `/admin/productos/${id}`,
    adminEliminar: (id: number) => `/admin/productos/${id}`,
    imagenes: (id: number) => `/admin/productos/${id}/imagenes`,
    eliminarImagen: (id: number) => `/admin/productos/imagenes/${id}`,
    items: '/admin/productos/items',
    actualizarItem: (id: number) => `/admin/productos/items/${id}`,
  },

  categorias: {
    listar: '/catalogos/categorias',
    admin: '/admin/catalogos/categorias',
    actualizar: (id: number) => `/admin/catalogos/categorias/${id}`,
    eliminar: (id: number) => `/admin/catalogos/categorias/${id}`,
  },

  marcas: {
    listar: '/catalogos/marcas',
    admin: '/admin/catalogos/marcas',
    actualizar: (id: number) => `/admin/catalogos/marcas/${id}`,
    eliminar: (id: number) => `/admin/catalogos/marcas/${id}`,
  },

  catalogos: {
    tallas: '/catalogos/tallas',
    colores: '/catalogos/colores',
    generos: '/catalogos/generos',
    condiciones: '/catalogos/condiciones',
    impuesto: '/catalogos/impuesto',
  },

  carrito: {
    obtener: '/carrito',
    agregar: '/carrito/agregar',
    actualizar: (id: number) => `/carrito/items/${id}`,
    eliminar: (id: number) => `/carrito/items/${id}`,
  },

  direcciones: {
    listar: '/direcciones',
    crear: '/direcciones',
    editar: (id: number) => `/direcciones/${id}`,
    eliminar: (id: number) => `/direcciones/${id}`,
    principal: (id: number) => `/direcciones/${id}/principal`,
  },

  ordenes: {
    listar: '/ordenes',
    checkout: '/checkout',
  },

  admin: {
    productos: '/admin/productos',
    categorias: '/admin/catalogos/categorias',
    marcas: '/admin/catalogos/marcas',
    parametros: '/admin/parametros',
    empresa: '/admin/empresa',
    reportesClientes: '/admin/reportes/clientes-mes',
    reportesClientesPdf: '/admin/reportes/clientes-mes/pdf',
    reportesTopProductos: '/admin/reportes/top-productos',
    reportesTopProductosPdf: '/admin/reportes/top-productos/pdf',
  },

  parametros: '/admin/parametros',
  empresa: '/empresa',
};
