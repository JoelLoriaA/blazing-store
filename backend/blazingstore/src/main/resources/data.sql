INSERT INTO ROL (nombre, descripcion) VALUES ('ROLE_ADMIN', 'Administrador');
INSERT INTO ROL (nombre, descripcion) VALUES ('ROLE_CLIENTE', 'Cliente');

-- Estados de orden
INSERT INTO ESTADO_ORDEN (nombre) VALUES ('Pendiente');
INSERT INTO ESTADO_ORDEN (nombre) VALUES ('Pagada');
INSERT INTO ESTADO_ORDEN (nombre) VALUES ('Enviada');
INSERT INTO ESTADO_ORDEN (nombre) VALUES ('Cancelada');

-- Estados de carrito
INSERT INTO ESTADO_CARRITO (nombre) VALUES ('Activo');
INSERT INTO ESTADO_CARRITO (nombre) VALUES ('Convertido');
INSERT INTO ESTADO_CARRITO (nombre) VALUES ('Abandonado');

-- Parámetros del sistema
INSERT INTO PARAMETRO_SISTEMA (nombre, valor, descripcion)
VALUES ('IMPUESTO_VENTA', '13', 'Porcentaje de IVA aplicado')