package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "ESTADO_PRODUCTO_ITEM")
public class EstadoProductoItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_estado_producto_item")
    private Integer idEstadoProductoItem;

    // Ejemplos: "Disponible", "Agotado", "Reservado", "Inactivo"
    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    public EstadoProductoItem() {}

    public Integer getIdEstadoProductoItem() { return idEstadoProductoItem; }
    public void setIdEstadoProductoItem(Integer id) { this.idEstadoProductoItem = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}
