package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "COLOR")
public class Color {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_color")
    private Integer idColor;

    @Column(name = "nombre", nullable = false, length = 50)
    private String nombre;

    // Ejemplo: "#FFFFFF", "#000000"
    @Column(name = "codigo_hex", length = 10)
    private String codigoHex;

    public Color() {}

    public Integer getIdColor() { return idColor; }
    public void setIdColor(Integer idColor) { this.idColor = idColor; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getCodigoHex() { return codigoHex; }
    public void setCodigoHex(String codigoHex) { this.codigoHex = codigoHex; }
}

