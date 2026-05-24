package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "ESTADO_ORDEN")
public class EstadoOrden {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_estado_orden")
    private Integer idEstadoOrden;

    // Ejemplos: "Pendiente", "Pagada", "Enviada", "Entregada", "Cancelada"
    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    public EstadoOrden() {}

    public Integer getIdEstadoOrden() { return idEstadoOrden; }
    public void setIdEstadoOrden(Integer id) { this.idEstadoOrden = id; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}


