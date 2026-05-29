package com.blazing.blazingstore.dto;

import java.math.BigDecimal;
import java.util.List;

public class ProductoDTO {

    private String       nombre;
    private String       descripcion;
    private String       temporada;
    private BigDecimal   precioBase;
    private Boolean      aplicaImpuesto;
    private Integer      idMarca;
    private Integer      idCondicion;
    private Integer      idGenero;
    private List<Integer> idCategorias;

    public String       getNombre()        { return nombre; }
    public void         setNombre(String v)       { this.nombre = v; }
    public String       getDescripcion()   { return descripcion; }
    public void         setDescripcion(String v)  { this.descripcion = v; }
    public String       getTemporada()     { return temporada; }
    public void         setTemporada(String v)    { this.temporada = v; }
    public BigDecimal   getPrecioBase()    { return precioBase; }
    public void         setPrecioBase(BigDecimal v){ this.precioBase = v; }
    public Boolean      getAplicaImpuesto(){ return aplicaImpuesto; }
    public void         setAplicaImpuesto(Boolean v){ this.aplicaImpuesto = v; }
    public Integer      getIdMarca()       { return idMarca; }
    public void         setIdMarca(Integer v)     { this.idMarca = v; }
    public Integer      getIdCondicion()   { return idCondicion; }
    public void         setIdCondicion(Integer v) { this.idCondicion = v; }
    public Integer      getIdGenero()      { return idGenero; }
    public void         setIdGenero(Integer v)    { this.idGenero = v; }
    public List<Integer> getIdCategorias() { return idCategorias; }
    public void         setIdCategorias(List<Integer> v){ this.idCategorias = v; }
}
