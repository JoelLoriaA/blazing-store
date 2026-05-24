package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "PARAMETRO_SISTEMA")
public class ParametroSistema {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_parametro")
    private Integer idParametro;

    // Ejemplos: "IMPUESTO_VENTA", "ENVIO_GRATIS_MINIMO", "IDIOMA_DEFECTO"
    @Column(name = "nombre", nullable = false, unique = true, length = 100)
    private String nombre;

    // Valor como string — el Service hace la conversión al tipo correcto
    @Column(name = "valor", nullable = false, length = 100)
    private String valor;

    @Column(name = "descripcion", length = 255)
    private String descripcion;

    public ParametroSistema() {}

    public Integer getIdParametro() { return idParametro; }
    public void setIdParametro(Integer idParametro) { this.idParametro = idParametro; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getValor() { return valor; }
    public void setValor(String valor) { this.valor = valor; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
}
