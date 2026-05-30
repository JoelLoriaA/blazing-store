// PRODUCTO.java
package com.blazing.blazingstore.domain;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.List;

@Entity
@Table(name = "PRODUCTO")
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_producto")
    private Integer idProducto;

    // Relaciones @ManyToOne: muchos productos → una marca/condicion/genero
    @ManyToOne
    @JoinColumn(name = "id_marca", nullable = false)
    private Marca marca;

    @ManyToOne
    @JoinColumn(name = "id_condicion", nullable = false)
    private CondicionProducto condicion;

    @ManyToOne
    @JoinColumn(name = "id_genero", nullable = false)
    private GeneroProducto genero;

    @Column(name = "nombre", nullable = false, length = 150)
    private String nombre;

    @Column(name = "descripcion", length = 500)
    private String descripcion;

    @Column(name = "temporada", length = 50)
    private String temporada;

    @Column(name = "precio_base", nullable = false, precision = 10, scale = 2)
    private BigDecimal precioBase;

    @Column(name = "aplica_impuesto", nullable = false)
    private Boolean aplicaImpuesto = true;

    @Column(name = "activo", nullable = false)
    private Boolean activo = true;

    // Relación N:M con CATEGORIA mediante tabla intermedia PRODUCTO_CATEGORIA
    @ManyToMany
    @JoinTable(
        name = "PRODUCTO_CATEGORIA",
        joinColumns = @JoinColumn(name = "id_producto"),
        inverseJoinColumns = @JoinColumn(name = "id_categoria")
    )
    private List<Categoria> categorias;

    // Relación 1:N con PRODUCTO_ITEM (un producto tiene muchos ítems/variantes)
    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL)
    @JsonManagedReference("producto-items")
    private List<ProductoItem> items;

    // Relación 1:N con IMAGEN_PRODUCTO
    @OneToMany(mappedBy = "producto", cascade = CascadeType.ALL)
    @JsonManagedReference("producto-imagenes")
    private List<ImagenProducto> imagenes;

    public Producto() {}

    // Getters y Setters
    public Integer getIdProducto() { return idProducto; }
    public void setIdProducto(Integer idProducto) { this.idProducto = idProducto; }
    public Marca getMarca() { return marca; }
    public void setMarca(Marca marca) { this.marca = marca; }
    public CondicionProducto getCondicion() { return condicion; }
    public void setCondicion(CondicionProducto condicion) { this.condicion = condicion; }
    public GeneroProducto getGenero() { return genero; }
    public void setGenero(GeneroProducto genero) { this.genero = genero; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public String getTemporada() { return temporada; }
    public void setTemporada(String temporada) { this.temporada = temporada; }
    public BigDecimal getPrecioBase() { return precioBase; }
    public void setPrecioBase(BigDecimal precioBase) { this.precioBase = precioBase; }
    public Boolean getAplicaImpuesto() { return aplicaImpuesto; }
    public void setAplicaImpuesto(Boolean aplicaImpuesto) { this.aplicaImpuesto = aplicaImpuesto; }
    public Boolean getActivo() { return activo; }
    public void setActivo(Boolean activo) { this.activo = activo; }
    public List<Categoria> getCategorias() { return categorias; }
    public void setCategorias(List<Categoria> categorias) { this.categorias = categorias; }
    public List<ProductoItem> getItems() { return items; }
    public void setItems(List<ProductoItem> items) { this.items = items; }
    public List<ImagenProducto> getImagenes() { return imagenes; }
    public void setImagenes(List<ImagenProducto> imagenes) { this.imagenes = imagenes; }
}
