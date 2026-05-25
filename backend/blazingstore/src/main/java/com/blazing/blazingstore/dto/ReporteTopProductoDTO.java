package com.blazing.blazingstore.dto;

public class ReporteTopProductoDTO {

    private Integer idCategoria;
    private String  nombreCategoria;
    private Integer idProducto;
    private String  nombreProducto;
    private Integer totalVendido;
    private Integer ranking;

    public ReporteTopProductoDTO(Integer idCategoria, String nombreCategoria,
                                  Integer idProducto,  String nombreProducto,
                                  Integer totalVendido, Integer ranking) {
        this.idCategoria     = idCategoria;
        this.nombreCategoria = nombreCategoria;
        this.idProducto      = idProducto;
        this.nombreProducto  = nombreProducto;
        this.totalVendido    = totalVendido;
        this.ranking         = ranking;
    }

    public Integer getIdCategoria() { return idCategoria; }
    public String getNombreCategoria() { return nombreCategoria; }
    public Integer getIdProducto() { return idProducto; }
    public String getNombreProducto() { return nombreProducto; }
    public Integer getTotalVendido() { return totalVendido; }
    public Integer getRanking() { return ranking; }
}

