-- ============================================================
--  DATOS DE PRUEBA — Blazing Store
--  Motor: SQL Server
--  Ejecutar como script completo o bloque por bloque.
-- ============================================================
--  CONTRASEÑAS EN TEXTO CLARO (para pruebas):
--    admin@example.com   → <ADMIN_PASSWORD>
--    cliente@example.com → <CLIENT_PASSWORD>
-- ============================================================

-- ============================================================
-- 0. LIMPIEZA (orden inverso de dependencias)
-- ============================================================
DELETE FROM PRODUCTO_CATEGORIA;
DELETE FROM IMAGEN_PRODUCTO;
DELETE FROM ORDEN_DETALLE;
DELETE FROM ORDEN;
DELETE FROM CARRITO_DETALLE;
DELETE FROM CARRITO;
DELETE FROM PRODUCTO_ITEM;
DELETE FROM PRODUCTO;
DELETE FROM PARAMETRO_SISTEMA;
DELETE FROM EMPRESA;
DELETE FROM DIRECCION;
DELETE FROM CLIENTE;
DELETE FROM USUARIO_ROL;
DELETE FROM USUARIO;
DELETE FROM ROL;
DELETE FROM ESTADO_PRODUCTO_ITEM;
DELETE FROM ESTADO_ORDEN;
DELETE FROM ESTADO_CARRITO;
DELETE FROM COLOR;
DELETE FROM TALLA;
DELETE FROM CATEGORIA;
DELETE FROM MARCA;
DELETE FROM CONDICION_PRODUCTO;
DELETE FROM GENERO_PRODUCTO;

-- ============================================================
-- 1. ROLES
-- ============================================================
SET IDENTITY_INSERT ROL ON;
INSERT INTO ROL (id_rol, nombre, descripcion) VALUES (1, 'ROLE_ADMIN', 'Administrador con acceso total al sistema');
INSERT INTO ROL (id_rol, nombre, descripcion) VALUES (2, 'ROLE_CLIENTE', 'Cliente registrado de la tienda');
SET IDENTITY_INSERT ROL OFF;

-- ============================================================
-- 2. USUARIOS  (passwords: <ADMIN_PASSWORD> / <CLIENT_PASSWORD> — BCrypt $2a$10$)
-- ============================================================
SET IDENTITY_INSERT USUARIO ON;
INSERT INTO USUARIO (id_usuario, nombre, correo, password, activo) VALUES (1, 'Administrador Blazing', 'admin@example.com', '<BCRYPT_HASH_PLACEHOLDER>', 1);
INSERT INTO USUARIO (id_usuario, nombre, correo, password, activo) VALUES (2, 'Cliente Prueba', 'cliente@example.com', '<BCRYPT_HASH_PLACEHOLDER>', 1);
SET IDENTITY_INSERT USUARIO OFF;

-- ============================================================
-- 3. USUARIO_ROL
-- ============================================================
INSERT INTO USUARIO_ROL (id_usuario, id_rol) VALUES (1, 1);
INSERT INTO USUARIO_ROL (id_usuario, id_rol) VALUES (2, 2);

-- ============================================================
-- 4. CLIENTE (vinculado al usuario 2)
-- ============================================================
SET IDENTITY_INSERT CLIENTE ON;
INSERT INTO CLIENTE (id_cliente, id_usuario, cedula, telefono) VALUES (1, 2, '112345678', '88887777');
SET IDENTITY_INSERT CLIENTE OFF;

-- ============================================================
-- 5. DIRECCIÓN del cliente
-- ============================================================
SET IDENTITY_INSERT DIRECCION ON;
INSERT INTO DIRECCION (id_direccion, id_cliente, provincia, canton, distrito, detalle, principal) VALUES (1, 1, 'San José', 'Central', 'Catedral', 'Avenida 2, edificio azul, piso 3', 1);
SET IDENTITY_INSERT DIRECCION OFF;

-- ============================================================
-- 6. CATÁLOGOS
-- ============================================================

SET IDENTITY_INSERT ESTADO_CARRITO ON;
INSERT INTO ESTADO_CARRITO (id_estado_carrito, nombre) VALUES (1, 'Activo');
INSERT INTO ESTADO_CARRITO (id_estado_carrito, nombre) VALUES (2, 'Completado');
INSERT INTO ESTADO_CARRITO (id_estado_carrito, nombre) VALUES (3, 'Cancelado');
SET IDENTITY_INSERT ESTADO_CARRITO OFF;

SET IDENTITY_INSERT ESTADO_ORDEN ON;
INSERT INTO ESTADO_ORDEN (id_estado_orden, nombre) VALUES (1, 'Pendiente');
INSERT INTO ESTADO_ORDEN (id_estado_orden, nombre) VALUES (2, 'En proceso');
INSERT INTO ESTADO_ORDEN (id_estado_orden, nombre) VALUES (3, 'Enviada');
INSERT INTO ESTADO_ORDEN (id_estado_orden, nombre) VALUES (4, 'Entregada');
INSERT INTO ESTADO_ORDEN (id_estado_orden, nombre) VALUES (5, 'Cancelada');
SET IDENTITY_INSERT ESTADO_ORDEN OFF;

SET IDENTITY_INSERT ESTADO_PRODUCTO_ITEM ON;
INSERT INTO ESTADO_PRODUCTO_ITEM (id_estado_producto_item, nombre) VALUES (1, 'Disponible');
INSERT INTO ESTADO_PRODUCTO_ITEM (id_estado_producto_item, nombre) VALUES (2, 'Agotado');
INSERT INTO ESTADO_PRODUCTO_ITEM (id_estado_producto_item, nombre) VALUES (3, 'Descontinuado');
SET IDENTITY_INSERT ESTADO_PRODUCTO_ITEM OFF;

SET IDENTITY_INSERT GENERO_PRODUCTO ON;
INSERT INTO GENERO_PRODUCTO (id_genero, nombre) VALUES (1, 'Unisex');
INSERT INTO GENERO_PRODUCTO (id_genero, nombre) VALUES (2, 'Hombre');
INSERT INTO GENERO_PRODUCTO (id_genero, nombre) VALUES (3, 'Mujer');
SET IDENTITY_INSERT GENERO_PRODUCTO OFF;

SET IDENTITY_INSERT CONDICION_PRODUCTO ON;
INSERT INTO CONDICION_PRODUCTO (id_condicion, nombre, descripcion) VALUES (1, 'Nuevo', 'Producto sin uso, en empaque original');
INSERT INTO CONDICION_PRODUCTO (id_condicion, nombre, descripcion) VALUES (2, 'Reacondicionado', 'Producto revisado y certificado por la tienda');
SET IDENTITY_INSERT CONDICION_PRODUCTO OFF;

SET IDENTITY_INSERT MARCA ON;
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (1, 'Blazing Sport', 'Línea deportiva de alto rendimiento', 1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (2, 'Blazing Casual', 'Ropa casual y urbana', 1);
SET IDENTITY_INSERT MARCA OFF;

SET IDENTITY_INSERT CATEGORIA ON;
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (1, 'Calzado', 'Zapatos, tenis y zapatillas deportivas', 1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (2, 'Ropa', 'Prendas superiores e inferiores', 1);
SET IDENTITY_INSERT CATEGORIA OFF;

SET IDENTITY_INSERT TALLA ON;
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (1, 'US 9', 'Calzado', 1);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (2, 'US 10', 'Calzado', 2);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (3, 'M', 'Ropa', 3);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (4, 'L', 'Ropa', 4);
SET IDENTITY_INSERT TALLA OFF;

SET IDENTITY_INSERT COLOR ON;
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (1, 'Negro', '#000000');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (2, 'Blanco', '#FFFFFF');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (3, 'Rojo', '#E53935');
SET IDENTITY_INSERT COLOR OFF;

-- ============================================================
-- 7. PRODUCTOS, ITEMS E IMÁGENES
-- ============================================================

SET IDENTITY_INSERT PRODUCTO ON;
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (1, 1, 1, 1, 'Zapatillas Blazing Max', 'Zapatilla de alto rendimiento con suela de amortiguación avanzada.', 'Verano 2025', 42000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (2, 2, 1, 1, 'Hoodie Blazing Classic', 'Sudadera de algodón premium con capucha y bolsillo canguro.', 'Invierno 2025', 22000.00, 1, 1);
SET IDENTITY_INSERT PRODUCTO OFF;

INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (1, 1);
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (2, 2);

SET IDENTITY_INSERT PRODUCTO_ITEM ON;
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (1, 1, 1, 1, 1, 'BLZ-MAX-US9-NGR', 48999.00, 28000.00, 15, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (2, 1, 2, 2, 1, 'BLZ-MAX-US10-BLC', 48999.00, 28000.00, 10, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (3, 2, 3, 1, 1, 'BLZ-HOOD-M-NGR', 26500.00, 13000.00, 25, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (4, 2, 4, 3, 1, 'BLZ-HOOD-L-RJO', 26500.00, 13000.00, 20, 0, 1);
SET IDENTITY_INSERT PRODUCTO_ITEM OFF;

SET IDENTITY_INSERT IMAGEN_PRODUCTO ON;
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (1, 1, 'https://placehold.co/600x600/000000/FFFFFF?text=Blazing+Max+1', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (2, 1, 'https://placehold.co/600x600/000000/FFFFFF?text=Blazing+Max+2', 0);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (3, 2, 'https://placehold.co/600x600/222222/FFFFFF?text=Hoodie+1', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (4, 2, 'https://placehold.co/600x600/222222/FFFFFF?text=Hoodie+2', 0);
SET IDENTITY_INSERT IMAGEN_PRODUCTO OFF;

-- ============================================================
-- 8. PARÁMETROS DEL SISTEMA
-- ============================================================
SET IDENTITY_INSERT PARAMETRO_SISTEMA ON;
INSERT INTO PARAMETRO_SISTEMA (id_parametro, nombre, valor, descripcion) VALUES (1, 'IMPUESTO_VENTA', '13', 'Porcentaje de IVA aplicado a productos gravados');
INSERT INTO PARAMETRO_SISTEMA (id_parametro, nombre, valor, descripcion) VALUES (2, 'ENVIO_GRATIS_MINIMO', '50000', 'Monto mínimo en colones para envío gratuito');
INSERT INTO PARAMETRO_SISTEMA (id_parametro, nombre, valor, descripcion) VALUES (3, 'COSTO_ENVIO', '3500', 'Costo fijo de envío en colones cuando no aplica gratuidad');
SET IDENTITY_INSERT PARAMETRO_SISTEMA OFF;

-- ============================================================
-- 9. EMPRESA
-- ============================================================
SET IDENTITY_INSERT EMPRESA ON;
INSERT INTO EMPRESA (id_empresa, nombre, cedula_juridica, direccion, telefono, correo, logo_url) VALUES (1, 'Blazing Store S.A.', '3-101-888999', 'San José, Costa Rica, Escazú, Zona Franca, local 42', '2200-0000', 'info@example.com', 'https://placehold.co/300x100/E53935/FFFFFF?text=Blazing+Store');
SET IDENTITY_INSERT EMPRESA OFF;

-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================
