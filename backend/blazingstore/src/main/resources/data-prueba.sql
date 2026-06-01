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
INSERT INTO ROL (id_rol, nombre, descripcion) VALUES (1, 'ROLE_ADMIN',   'Administrador con acceso total al sistema');
INSERT INTO ROL (id_rol, nombre, descripcion) VALUES (2, 'ROLE_CLIENTE', 'Cliente registrado de la tienda');
SET IDENTITY_INSERT ROL OFF;

-- ============================================================
-- 2. USUARIOS  (passwords: <ADMIN_PASSWORD> / <CLIENT_PASSWORD> — BCrypt $2a$10$)
-- ============================================================
SET IDENTITY_INSERT USUARIO ON;
INSERT INTO USUARIO (id_usuario, nombre, correo, password, activo) VALUES (1, 'Administrador Blazing', 'admin@example.com',   '<BCRYPT_HASH_PLACEHOLDER>', 1);
INSERT INTO USUARIO (id_usuario, nombre, correo, password, activo) VALUES (2, 'Cliente Prueba',        'cliente@example.com', '<BCRYPT_HASH_PLACEHOLDER>', 1);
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
INSERT INTO CONDICION_PRODUCTO (id_condicion, nombre, descripcion) VALUES (1, 'Nuevo',         'Producto sin uso, en empaque original');
INSERT INTO CONDICION_PRODUCTO (id_condicion, nombre, descripcion) VALUES (2, 'Reacondicionado','Producto revisado y certificado por la tienda');
SET IDENTITY_INSERT CONDICION_PRODUCTO OFF;

-- Marcas: 2 propias + 10 reales
SET IDENTITY_INSERT MARCA ON;
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (1,  'Blazing Sport',  'Línea deportiva de alto rendimiento de la tienda',            1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (2,  'Blazing Casual', 'Ropa casual y urbana de la tienda',                           1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (3,  'Nike',           'Just Do It — líder mundial en calzado y ropa deportiva',      1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (4,  'Adidas',         'Impossible Is Nothing — icónica marca alemana de deporte',    1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (5,  'Puma',           'Forever Faster — diseño atlético con estilo urbano',          1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (6,  'New Balance',    'Independiente y enfocada en rendimiento y comodidad',         1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (7,  'Under Armour',   'The Only Way Is Through — ropa técnica de alta demanda',      1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (8,  'Vans',           'Off The Wall — la marca de la cultura skate y streetwear',    1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (9,  'Converse',       'Icónico calzado casual desde 1908',                           1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (10, 'Jordan',         'Air Jordan — el legado de Michael Jordan hecho marca',        1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (11, 'Reebok',         'Be More Human — deportivo con raíces en atletismo clásico',   1);
INSERT INTO MARCA (id_marca, nombre, descripcion, activo) VALUES (12, 'Fila',           'Estilo italiano con tradición deportiva desde 1911',          1);
SET IDENTITY_INSERT MARCA OFF;

-- Categorías: 2 originales + 5 nuevas
SET IDENTITY_INSERT CATEGORIA ON;
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (1, 'Calzado',    'Zapatos, tenis y zapatillas deportivas',          1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (2, 'Ropa',       'Prendas superiores e inferiores',                1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (3, 'Accesorios', 'Gorras, medias, mochilas y complementos',        1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (4, 'Running',    'Equipamiento especializado para corredores',     1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (5, 'Basketball', 'Ropa y calzado para básquetbol',                 1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (6, 'Lifestyle',  'Calzado y ropa casual de uso diario',            1);
INSERT INTO CATEGORIA (id_categoria, nombre, descripcion, activo) VALUES (7, 'Training',   'Equipamiento para entrenamiento y gym',          1);
SET IDENTITY_INSERT CATEGORIA OFF;

-- Tallas de calzado (US 7–12) y ropa (XS–XXL)
SET IDENTITY_INSERT TALLA ON;
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (1,  'US 9',    'Calzado',  1);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (2,  'US 10',   'Calzado',  2);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (3,  'M',       'Ropa',     3);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (4,  'L',       'Ropa',     4);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (5,  'US 7',    'Calzado',  5);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (6,  'US 7.5',  'Calzado',  6);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (7,  'US 8',    'Calzado',  7);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (8,  'US 8.5',  'Calzado',  8);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (9,  'US 9.5',  'Calzado',  9);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (10, 'US 10.5', 'Calzado', 10);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (11, 'US 11',   'Calzado', 11);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (12, 'US 12',   'Calzado', 12);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (13, 'XS',      'Ropa',    13);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (14, 'S',       'Ropa',    14);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (15, 'XL',      'Ropa',    15);
INSERT INTO TALLA (id_talla, nombre, tipo_talla, orden) VALUES (16, 'XXL',     'Ropa',    16);
SET IDENTITY_INSERT TALLA OFF;

-- Paleta de colores ampliada
SET IDENTITY_INSERT COLOR ON;
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (1,  'Negro',      '#000000');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (2,  'Blanco',     '#FFFFFF');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (3,  'Rojo',       '#E53935');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (4,  'Azul Navy',  '#1A237E');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (5,  'Gris',       '#9E9E9E');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (6,  'Verde',      '#2E7D32');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (7,  'Naranja',    '#EF6C00');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (8,  'Morado',     '#6A1B9A');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (9,  'Azul Royal', '#1565C0');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (10, 'Rosa',       '#EC407A');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (11, 'Café',       '#5D4037');
INSERT INTO COLOR (id_color, nombre, codigo_hex) VALUES (12, 'Beige',      '#D7CCC8');
SET IDENTITY_INSERT COLOR OFF;

-- ============================================================
-- 7. PRODUCTOS, ITEMS E IMÁGENES
-- ============================================================

SET IDENTITY_INSERT PRODUCTO ON;
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (1,  1, 1, 1, 'Zapatillas Blazing Max', 'Zapatilla de alto rendimiento con suela de amortiguación avanzada.', 'Verano 2025', 42000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (2,  2, 1, 1, 'Hoodie Blazing Classic', 'Sudadera de algodón premium con capucha y bolsillo canguro.', 'Invierno 2025', 22000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (3,  3, 1, 1, 'Nike Air Force 1 Low', 'Icónico sneaker de cuero con suela vulcanizada. El clásico que nunca pasa de moda.', 'Todo el año', 78000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (4,  3, 1, 1, 'Nike Air Max 270', 'Máxima amortiguación con la unidad Air más grande en el talón.', 'Primavera 2025', 95000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (5,  3, 1, 2, 'Nike Dri-FIT Training Tee', 'Camiseta técnica con tecnología Dri-FIT que aleja el sudor de la piel.', 'Verano 2025', 22000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (6,  4, 1, 1, 'Adidas Stan Smith', 'El tenis más vendido de la historia, ahora ícono del streetwear.', 'Todo el año', 72000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (7,  4, 1, 1, 'Adidas Ultraboost 22', 'Zapatilla de running con tecnología Boost de máxima energía de retorno.', 'Primavera 2025', 115000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (8,  4, 1, 2, 'Adidas Tiro 23 Pants', 'Pantalón de entrenamiento slim con tecnología Aeroready anti-humedad.', 'Invierno 2025', 32000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (9,  5, 1, 1, 'Puma Suede Classic XXI', 'El Suede original reinventado. Gamuza premium, suela de goma, icónico desde 1968.', 'Todo el año', 60000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (10, 5, 1, 1, 'Puma ESS Logo Hoodie', 'Hoodie de forro polar ligero con logo Puma bordado en el pecho.', 'Invierno 2025', 38000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (11, 6, 1, 1, 'New Balance 574 Core', 'Sneaker de lifestyle con upper de ante y malla, amortiguación ENCAP.', 'Todo el año', 65000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (12, 7, 1, 2, 'Under Armour Tech 2.0 Tee', 'Camiseta ligera con tejido UA Tech de secado rápido y tacto suave.', 'Verano 2025', 25000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (13, 8, 1, 1, 'Vans Old Skool', 'El clásico checkerboard de Vans. Caña baja, refuerzo de cuero en el lateral.', 'Todo el año', 52000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (14, 9, 1, 1, 'Converse Chuck Taylor All Star Hi', 'La bota de lona más icónica del mundo. Suela vulcanizada y caña alta.', 'Todo el año', 48000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (15, 10, 1, 2, 'Air Jordan 1 Retro High OG', 'El sneaker que cambió la historia del baloncesto. Piel premium, Jumpman en talón.', 'Limitado 2025', 145000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (16, 11, 1, 1, 'Reebok Classic Leather', 'Cuero suave, amortiguación EVA y estilo atemporal. El clásico que nunca falla.', 'Todo el año', 58000.00, 1, 1);
INSERT INTO PRODUCTO (id_producto, id_marca, id_condicion, id_genero, nombre, descripcion, temporada, precio_base, aplica_impuesto, activo) VALUES (17, 12, 1, 3, 'Fila Disruptor II', 'Chunky sneaker de cuero con suela dentada exagerada. Tendencia streetwear.', 'Primavera 2025', 62000.00, 1, 1);
SET IDENTITY_INSERT PRODUCTO OFF;

-- Categorías por producto (un producto puede tener varias)
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (1,  1); -- Blazing Max    → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (1,  4); -- Blazing Max    → Running
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (2,  2); -- Hoodie Blazing → Ropa
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (2,  6); -- Hoodie Blazing → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (3,  1); -- AF1            → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (3,  6); -- AF1            → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (4,  1); -- Air Max 270    → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (4,  4); -- Air Max 270    → Running
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (5,  2); -- Nike DRY Tee   → Ropa
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (5,  7); -- Nike DRY Tee   → Training
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (6,  1); -- Stan Smith     → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (6,  6); -- Stan Smith     → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (7,  1); -- Ultraboost 22  → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (7,  4); -- Ultraboost 22  → Running
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (8,  2); -- Tiro 23 Pants  → Ropa
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (8,  7); -- Tiro 23 Pants  → Training
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (9,  1); -- Puma Suede     → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (9,  6); -- Puma Suede     → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (10, 2); -- Puma Hoodie    → Ropa
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (10, 6); -- Puma Hoodie    → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (11, 1); -- NB 574         → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (11, 6); -- NB 574         → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (12, 2); -- UA Tech Tee    → Ropa
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (12, 7); -- UA Tech Tee    → Training
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (13, 1); -- Vans OS        → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (13, 6); -- Vans OS        → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (14, 1); -- Converse HI    → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (14, 6); -- Converse HI    → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (15, 1); -- AJ1            → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (15, 5); -- AJ1            → Basketball
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (16, 1); -- Reebok CL      → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (16, 6); -- Reebok CL      → Lifestyle
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (17, 1); -- Fila DSR       → Calzado
INSERT INTO PRODUCTO_CATEGORIA (id_producto, id_categoria) VALUES (17, 6); -- Fila DSR       → Lifestyle

-- ITEMS — variantes por talla y color
-- SKU: [MARCA]-[MODELO]-[TALLA]-[COLOR]
SET IDENTITY_INSERT PRODUCTO_ITEM ON;
-- Zapatillas Blazing Max (prod 1)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (1,  1,  1, 1, 1, 'BLZ-MAX-US9-NGR',    48999.00,  28000.00, 15, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (2,  1,  2, 2, 1, 'BLZ-MAX-US10-BLC',   48999.00,  28000.00, 10, 1, 1);
-- Hoodie Blazing Classic (prod 2)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (3,  2,  3, 1, 1, 'BLZ-HOOD-M-NGR',     26500.00,  13000.00, 25, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (4,  2,  4, 3, 1, 'BLZ-HOOD-L-RJO',     26500.00,  13000.00, 20, 0, 1);
-- Nike Air Force 1 Low (prod 3)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (5,  3,  7, 2, 1, 'NK-AF1-US8-BLC',     88000.00,  52000.00, 18, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (6,  3,  1, 1, 1, 'NK-AF1-US9-NGR',     88000.00,  52000.00, 12, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (7,  3,  2, 2, 1, 'NK-AF1-US10-BLC',    88000.00,  52000.00,  8, 1, 1);
-- Nike Air Max 270 (prod 4)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (8,  4,  8, 1, 1, 'NK-AM270-US85-NGR', 107000.00,  63000.00, 10, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (9,  4,  1, 9, 1, 'NK-AM270-US9-ROY',  107000.00,  63000.00,  7, 1, 1);
-- Nike Dri-FIT Tee (prod 5)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (10, 5, 14, 1, 1, 'NK-DRY-S-NGR',       24900.00,  12000.00, 30, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (11, 5,  3, 2, 1, 'NK-DRY-M-BLC',       24900.00,  12000.00, 30, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (12, 5,  4, 9, 1, 'NK-DRY-L-ROY',       24900.00,  12000.00, 20, 0, 1);
-- Adidas Stan Smith (prod 6)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (13, 6,  7, 2, 1, 'AD-SS-US8-BLC',      81500.00,  47000.00, 15, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (14, 6,  1, 2, 1, 'AD-SS-US9-BLC',      81500.00,  47000.00, 10, 1, 1);
-- Adidas Ultraboost 22 (prod 7)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (15, 7,  8, 1, 1, 'AD-UB22-US85-NGR',  129500.00,  78000.00,  8, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (16, 7,  1, 2, 1, 'AD-UB22-US9-BLC',   129500.00,  78000.00,  6, 1, 1);
-- Adidas Tiro 23 Pants (prod 8)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (17, 8,  3, 1, 1, 'AD-TR23-M-NGR',      36000.00,  19000.00, 22, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (18, 8,  4, 1, 1, 'AD-TR23-L-NGR',      36000.00,  19000.00, 18, 0, 1);
-- Puma Suede Classic XXI (prod 9)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (19, 9,  7, 1, 1, 'PM-SUD-US8-NGR',     68000.00,  39000.00, 12, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (20, 9,  1, 4, 1, 'PM-SUD-US9-NVY',     68000.00,  39000.00,  9, 1, 1);
-- Puma ESS Logo Hoodie (prod 10)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (21,10,  3, 1, 1, 'PM-ESS-M-NGR',       42900.00,  22000.00, 20, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (22,10,  4, 5, 1, 'PM-ESS-L-GRS',       42900.00,  22000.00, 15, 0, 1);
-- New Balance 574 Core (prod 11)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (23,11,  7, 5, 1, 'NB-574-US8-GRS',     73500.00,  43000.00, 14, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (24,11,  1,12, 1, 'NB-574-US9-BGE',     73500.00,  43000.00, 10, 1, 1);
-- Under Armour Tech 2.0 Tee (prod 12)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (25,12, 14, 1, 1, 'UA-TEC-S-NGR',       28200.00,  14000.00, 25, 0, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (26,12,  3, 9, 1, 'UA-TEC-M-ROY',       28200.00,  14000.00, 20, 0, 1);
-- Vans Old Skool (prod 13)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (27,13,  7, 1, 1, 'VN-OS-US8-NGR',      58700.00,  33000.00, 20, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (28,13,  1, 2, 1, 'VN-OS-US9-BLC',      58700.00,  33000.00, 15, 1, 1);
-- Converse Chuck Taylor All Star Hi (prod 14)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (29,14,  7, 1, 1, 'CV-CTHI-US8-NGR',    54200.00,  30000.00, 18, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (30,14,  1, 3, 1, 'CV-CTHI-US9-RJO',    54200.00,  30000.00, 12, 1, 1);
-- Air Jordan 1 Retro High OG (prod 15) — stock intencionalmente bajo (edición limitada)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (31,15,  8, 3, 1, 'AJ1-RHI-US85-RJO',  163500.00,  98000.00,  5, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (32,15,  1, 1, 1, 'AJ1-RHI-US9-NGR',   163500.00,  98000.00,  4, 1, 1);
-- Reebok Classic Leather (prod 16)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (33,16,  7, 2, 1, 'RBK-CL-US8-BLC',     65500.00,  38000.00, 14, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (34,16,  1, 5, 1, 'RBK-CL-US9-GRS',     65500.00,  38000.00, 10, 1, 1);
-- Fila Disruptor II (prod 17)
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (35,17,  6, 2, 1, 'FL-DSR-US75-BLC',    69800.00,  40000.00, 12, 1, 1);
INSERT INTO PRODUCTO_ITEM (id_producto_item, id_producto, id_talla, id_color, id_estado_producto_item, sku, precio_venta, costo_compra, stock, autenticado, activo) VALUES (36,17,  8,10, 1, 'FL-DSR-US85-ROS',    69800.00,  40000.00,  9, 1, 1);
SET IDENTITY_INSERT PRODUCTO_ITEM OFF;

-- Imágenes (placehold.co con colores representativos de cada marca)
SET IDENTITY_INSERT IMAGEN_PRODUCTO ON;
-- Blazing Max (prod 1)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (1,  1,  'https://placehold.co/600x600/000000/FFFFFF?text=Blazing+Max+1', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (2,  1,  'https://placehold.co/600x600/000000/FFFFFF?text=Blazing+Max+2', 0);
-- Hoodie Blazing Classic (prod 2)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (3,  2,  'https://placehold.co/600x600/222222/FFFFFF?text=Hoodie+Classic+1', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (4,  2,  'https://placehold.co/600x600/E53935/FFFFFF?text=Hoodie+Classic+2', 0);
-- Nike Air Force 1 (prod 3)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (5,  3,  'https://placehold.co/600x600/FFFFFF/111111?text=Air+Force+1', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (6,  3,  'https://placehold.co/600x600/111111/FFFFFF?text=Air+Force+1+Black', 0);
-- Nike Air Max 270 (prod 4)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (7,  4,  'https://placehold.co/600x600/1565C0/FFFFFF?text=Air+Max+270', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (8,  4,  'https://placehold.co/600x600/000000/FFFFFF?text=Air+Max+270+Black', 0);
-- Nike Dri-FIT (prod 5)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (9,  5,  'https://placehold.co/600x600/111111/FFFFFF?text=Dri-FIT+Tee', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (10, 5,  'https://placehold.co/600x600/1565C0/FFFFFF?text=Dri-FIT+Royal', 0);
-- Adidas Stan Smith (prod 6)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (11, 6,  'https://placehold.co/600x600/FFFFFF/2E7D32?text=Stan+Smith', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (12, 6,  'https://placehold.co/600x600/EEEEEE/2E7D32?text=Stan+Smith+Alt', 0);
-- Adidas Ultraboost 22 (prod 7)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (13, 7,  'https://placehold.co/600x600/000000/FFFFFF?text=Ultraboost+22', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (14, 7,  'https://placehold.co/600x600/FFFFFF/000000?text=Ultraboost+White', 0);
-- Adidas Tiro 23 (prod 8)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (15, 8,  'https://placehold.co/600x600/111111/FFFFFF?text=Tiro+23+Pants', 1);
-- Puma Suede (prod 9)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (16, 9,  'https://placehold.co/600x600/1A237E/FFFFFF?text=Puma+Suede+Navy', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (17, 9,  'https://placehold.co/600x600/000000/FFFFFF?text=Puma+Suede+Black', 0);
-- Puma ESS Hoodie (prod 10)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (18, 10, 'https://placehold.co/600x600/333333/FFFFFF?text=Puma+ESS+Hoodie', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (19, 10, 'https://placehold.co/600x600/9E9E9E/FFFFFF?text=Puma+ESS+Grey', 0);
-- New Balance 574 (prod 11)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (20, 11, 'https://placehold.co/600x600/9E9E9E/FFFFFF?text=NB+574+Grey', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (21, 11, 'https://placehold.co/600x600/D7CCC8/333333?text=NB+574+Beige', 0);
-- Under Armour Tech Tee (prod 12)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (22, 12, 'https://placehold.co/600x600/000000/FFFFFF?text=UA+Tech+Tee', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (23, 12, 'https://placehold.co/600x600/1565C0/FFFFFF?text=UA+Tech+Royal', 0);
-- Vans Old Skool (prod 13)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (24, 13, 'https://placehold.co/600x600/111111/FFFFFF?text=Vans+Old+Skool', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (25, 13, 'https://placehold.co/600x600/FFFFFF/111111?text=Vans+Old+Skool+White', 0);
-- Converse Chuck Taylor Hi (prod 14)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (26, 14, 'https://placehold.co/600x600/E53935/FFFFFF?text=Chuck+Taylor+Red', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (27, 14, 'https://placehold.co/600x600/111111/FFFFFF?text=Chuck+Taylor+Black', 0);
-- Air Jordan 1 (prod 15)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (28, 15, 'https://placehold.co/600x600/E53935/FFFFFF?text=Jordan+1+Red', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (29, 15, 'https://placehold.co/600x600/111111/FFFFFF?text=Jordan+1+Black', 0);
-- Reebok Classic Leather (prod 16)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (30, 16, 'https://placehold.co/600x600/FFFFFF/333333?text=Reebok+Classic', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (31, 16, 'https://placehold.co/600x600/9E9E9E/FFFFFF?text=Reebok+Grey', 0);
-- Fila Disruptor II (prod 17)
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (32, 17, 'https://placehold.co/600x600/FFFFFF/EC407A?text=Fila+Disruptor+White', 1);
INSERT INTO IMAGEN_PRODUCTO (id_imagen, id_producto, url_imagen, principal) VALUES (33, 17, 'https://placehold.co/600x600/EC407A/FFFFFF?text=Fila+Disruptor+Rosa', 0);
SET IDENTITY_INSERT IMAGEN_PRODUCTO OFF;

-- ============================================================
-- 8. PARÁMETROS DEL SISTEMA
-- ============================================================
SET IDENTITY_INSERT PARAMETRO_SISTEMA ON;
INSERT INTO PARAMETRO_SISTEMA (id_parametro, nombre, valor, descripcion) VALUES (1, 'IMPUESTO_VENTA',     '13',    'Porcentaje de IVA aplicado a productos gravados');
INSERT INTO PARAMETRO_SISTEMA (id_parametro, nombre, valor, descripcion) VALUES (2, 'ENVIO_GRATIS_MINIMO','50000', 'Monto mínimo en colones para envío gratuito');
INSERT INTO PARAMETRO_SISTEMA (id_parametro, nombre, valor, descripcion) VALUES (3, 'COSTO_ENVIO',        '3500',  'Costo fijo de envío en colones cuando no aplica gratuidad');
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
