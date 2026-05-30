package com.blazing.blazingstore.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonBackReference;

@Entity
@Table(name = "CARRITO_DETALLE")
public class CarritoDetalle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_carrito_detalle")
    private Integer idCarritoDetalle;

    @ManyToOne
    @JoinColumn(name = "id_carrito", nullable = false)
    @JsonBackReference
    private Carrito carrito;

    //SIEMPRE apunta a PRODUCTO_ITEM (variante), nunca a PRODUCTO
    @ManyToOne
    @JoinColumn(name = "id_producto_item", nullable = false)
    private ProductoItem productoItem;

    @Column(name = "cantidad", nullable = false)
    private Integer cantidad;

    // SNAPSHOT del precio al momento de agregar al carrito
    // No recalcular desde producto luego — regla de negocio
    @Column(name = "precio_unitario", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(name = "subtotal", nullable = false, precision = 10, scale = 2)
    private BigDecimal subtotal;

    public CarritoDetalle() {}

    public Integer getIdCarritoDetalle() { return idCarritoDetalle; }
    public void setIdCarritoDetalle(Integer id) { this.idCarritoDetalle = id; }
    public Carrito getCarrito() { return carrito; }
    public void setCarrito(Carrito carrito) { this.carrito = carrito; }
    public ProductoItem getProductoItem() { return productoItem; }
    public void setProductoItem(ProductoItem productoItem) { this.productoItem = productoItem; }
    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }
    public BigDecimal getSubtotal() { return subtotal; }
    public void setSubtotal(BigDecimal subtotal) { this.subtotal = subtotal; }
}

