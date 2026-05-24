package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "CONDICION_PRODUCTO")
public class CondicionProducto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_condicion")
    private Integer idCondicion;

    // Ejemplos: "Nuevo", "Deadstock", "Usado excelente", "Vintage"
    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    @Column(name = "descripcion", length = 255)
    private String descripcion;

    public CondicionProducto() {}

    public Integer getIdCondicion() { return idCondicion; }
    public void setIdCondicion(Integer idCondicion) { this.idCondicion = idCondicion; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
}
