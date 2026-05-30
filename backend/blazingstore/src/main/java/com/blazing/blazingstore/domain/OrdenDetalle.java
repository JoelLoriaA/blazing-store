package com.blazing.blazingstore.domain;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "ORDEN_DETALLE")
public class OrdenDetalle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_orden_detalle")
    private Integer idOrdenDetalle;

    @ManyToOne
    @JoinColumn(name = "id_orden", nullable = false)
    @JsonBackReference("orden-detalles")
    private Orden orden;

    // SIEMPRE apunta a PRODUCTO_ITEM — snapshot permanente
    @ManyToOne
    @JoinColumn(name = "id_producto_item", nullable = false)
    private ProductoItem productoItem;

    @Column(name = "cantidad", nullable = false)
    private Integer cantidad;

    // SNAPSHOT del precio al momento del checkout — nunca recalcular
    @Column(name = "precio_unitario", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(name = "subtotal", nullable = false, precision = 10, scale = 2)
    private BigDecimal subtotal;

    // Impuesto de esta línea (0 si el producto no aplica impuesto)
    @Column(name = "impuesto", nullable = false, precision = 10, scale = 2)
    private BigDecimal impuesto;

    @Column(name = "total_linea", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalLinea;

    public OrdenDetalle() {}

    public Integer getIdOrdenDetalle() { return idOrdenDetalle; }
    public void setIdOrdenDetalle(Integer id) { this.idOrdenDetalle = id; }
    public Orden getOrden() { return orden; }
    public void setOrden(Orden orden) { this.orden = orden; }
    public ProductoItem getProductoItem() { return productoItem; }
    public void setProductoItem(ProductoItem productoItem) { this.productoItem = productoItem; }
    public Integer getCantidad() { return cantidad; }
    public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
    public BigDecimal getPrecioUnitario() { return precioUnitario; }
    public void setPrecioUnitario(BigDecimal precioUnitario) { this.precioUnitario = precioUnitario; }
    public BigDecimal getSubtotal() { return subtotal; }
    public void setSubtotal(BigDecimal subtotal) { this.subtotal = subtotal; }
    public BigDecimal getImpuesto() { return impuesto; }
    public void setImpuesto(BigDecimal impuesto) { this.impuesto = impuesto; }
    public BigDecimal getTotalLinea() { return totalLinea; }
    public void setTotalLinea(BigDecimal totalLinea) { this.totalLinea = totalLinea; }
}
