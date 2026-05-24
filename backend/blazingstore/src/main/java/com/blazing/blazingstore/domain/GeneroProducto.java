package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "GENERO_PRODUCTO")
public class GeneroProducto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_genero")
    private Integer idGenero;

    // Ejemplos: "Hombre", "Mujer", "Unisex"
    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    public GeneroProducto() {}

    public Integer getIdGenero() { return idGenero; }
    public void setIdGenero(Integer idGenero) { this.idGenero = idGenero; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
