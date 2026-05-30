// PRODUCTO_ITEM.java — variante vendible real
package com.blazing.blazingstore.domain;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "PRODUCTO_ITEM")
public class ProductoItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_producto_item")
    private Integer idProductoItem;

    @ManyToOne
    @JoinColumn(name = "id_producto", nullable = false)
    @JsonBackReference("producto-items")
    private Producto producto;

    @ManyToOne
    @JoinColumn(name = "id_talla", nullable = false)
    private Talla talla;

    @ManyToOne
    @JoinColumn(name = "id_color", nullable = false)
    private Color color;

    @ManyToOne
    @JoinColumn(name = "id_estado_producto_item", nullable = false)
    private EstadoProductoItem estadoProductoItem;

    @Column(name = "sku", nullable = false, unique = true, length = 80)
    private String sku;

    @Column(name = "precio_venta", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioVenta;

    @Column(name = "costo_compra", precision = 10, scale = 2)
    private BigDecimal costoCompra;

    @Column(name = "stock", nullable = false)
    private Integer stock;

    @Column(name = "autenticado", nullable = false)
    private Boolean autenticado = false;

    @Column(name = "activo", nullable = false)
    private Boolean activo = true;

    public ProductoItem() {}

    // Getters y Setters
    public Integer getIdProductoItem() { return idProductoItem; }
    public void setIdProductoItem(Integer idProductoItem) { this.idProductoItem = idProductoItem; }
    public Producto getProducto() { return producto; }
    public void setProducto(Producto producto) { this.producto = producto; }
    public Talla getTalla() { return talla; }
    public void setTalla(Talla talla) { this.talla = talla; }
    public Color getColor() { return color; }
    public void setColor(Color color) { this.color = color; }
    public EstadoProductoItem getEstadoProductoItem() { return estadoProductoItem; }
    public void setEstadoProductoItem(EstadoProductoItem estado) { this.estadoProductoItem = estado; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public BigDecimal getPrecioVenta() { return precioVenta; }
    public void setPrecioVenta(BigDecimal precioVenta) { this.precioVenta = precioVenta; }
    public BigDecimal getCostoCompra() { return costoCompra; }
    public void setCostoCompra(BigDecimal costoCompra) { this.costoCompra = costoCompra; }
    public Integer getStock() { return stock; }
    public void setStock(Integer stock) { this.stock = stock; }
    public Boolean getAutenticado() { return autenticado; }
    public void setAutenticado(Boolean autenticado) { this.autenticado = autenticado; }
    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }
}