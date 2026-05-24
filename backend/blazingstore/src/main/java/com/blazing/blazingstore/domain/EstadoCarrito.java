
package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "ESTADO_CARRITO")
public class EstadoCarrito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_estado_carrito")
    private Integer idEstadoCarrito;

    // Ejemplos: "Activo", "Abandonado", "Convertido"
    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    public EstadoCarrito() {}

    public Integer getIdEstadoCarrito() { return idEstadoCarrito; }
    public void setIdEstadoCarrito(Integer id) { this.idEstadoCarrito = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
