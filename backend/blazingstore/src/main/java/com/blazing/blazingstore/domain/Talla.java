package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "TALLA")
public class Talla {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_talla")
    private Integer idTalla;

    @Column(name = "nombre", nullable = false, length = 30)
    private String nombre;

    // Ejemplos: "US Shoes", "Ropa", "Accesorios"
    @Column(name = "tipo_talla", length = 50)
    private String tipoTalla;

    // Para ordenar: US 7 antes que US 14, S antes que XL
    @Column(name = "orden")
    private Integer orden;

    public Talla() {}

    public Integer getIdTalla() { return idTalla; }
    public void setIdTalla(Integer idTalla) { this.idTalla = idTalla; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getTipoTalla() { return tipoTalla; }
    public void setTipoTalla(String tipoTalla) { this.tipoTalla = tipoTalla; }
    public Integer getOrden() { return orden; }
    public void setOrden(Integer orden) { this.orden = orden; }
}

