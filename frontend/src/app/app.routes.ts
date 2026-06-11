import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Catalogo } from './pages/catalogo/catalogo';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';
import { Carrito } from './pages/carrito/carrito';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Checkout } from './pages/checkout/checkout';
import { Conocenos } from './pages/conocenos/conocenos';

import { AdminProductos } from './pages/admin/admin-productos/admin-productos';
import { AdminCategorias } from './pages/admin/admin-categorias/admin-categorias';
import { AdminMarcas } from './pages/admin/admin-marcas/admin-marcas';
import { AdminConfiguracion } from './pages/admin/admin-configuracion/admin-configuracion';
import { AdminReportes } from './pages/admin/admin-reportes/admin-reportes';
import { adminAuthGuard } from './services/admin-auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'catalogo', component: Catalogo },
  { path: 'producto/:id', component: ProductoDetalle },
  { path: 'carrito', component: Carrito },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'checkout', component: Checkout },
  { path: 'conocenos', component: Conocenos },
  { path: 'admin', component: AdminProductos, canActivate: [adminAuthGuard] },
  { path: 'admin/productos', component: AdminProductos, canActivate: [adminAuthGuard] },
  { path: 'admin/productos/:id/ver', component: ProductoDetalle, canActivate: [adminAuthGuard], data: { adminPreview: true } },
  { path: 'admin/categorias', component: AdminCategorias, canActivate: [adminAuthGuard] },
  { path: 'admin/marcas', component: AdminMarcas, canActivate: [adminAuthGuard] },
  { path: 'admin/configuracion', component: AdminConfiguracion, canActivate: [adminAuthGuard] },
  { path: 'admin/reportes', component: AdminReportes, canActivate: [adminAuthGuard] },
  { path: '**', redirectTo: '' }
];
