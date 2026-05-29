package com.blazing.blazingstore.dto;

import java.math.BigDecimal;

public class ProductoItemDTO {

    private Integer    idProducto;
    private Integer    idTalla;
    private Integer    idColor;
    private Integer    idEstadoProductoItem;
    private String     sku;
    private BigDecimal precioVenta;
    private BigDecimal costoCompra;
    private Integer    stock;
    private Boolean    autenticado;

    public Integer    getIdProducto()          { return idProducto; }
    public void       setIdProducto(Integer v)         { this.idProducto = v; }
    public Integer    getIdTalla()             { return idTalla; }
    public void       setIdTalla(Integer v)            { this.idTalla = v; }
    public Integer    getIdColor()             { return idColor; }
    public void       setIdColor(Integer v)            { this.idColor = v; }
    public Integer    getIdEstadoProductoItem(){ return idEstadoProductoItem; }
    public void       setIdEstadoProductoItem(Integer v){ this.idEstadoProductoItem = v; }
    public String     getSku()                 { return sku; }
    public void       setSku(String v)                 { this.sku = v; }
    public BigDecimal getPrecioVenta()         { return precioVenta; }
    public void       setPrecioVenta(BigDecimal v)     { this.precioVenta = v; }
    public BigDecimal getCostoCompra()         { return costoCompra; }
    public void       setCostoCompra(BigDecimal v)     { this.costoCompra = v; }
    public Integer    getStock()               { return stock; }
    public void       setStock(Integer v)              { this.stock = v; }
    public Boolean    getAutenticado()         { return autenticado; }
    public void       setAutenticado(Boolean v)        { this.autenticado = v; }
}
