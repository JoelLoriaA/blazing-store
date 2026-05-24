package com.blazing.blazingstore.domain;

import jakarta.persistence.*;

@Entity
@Table(name = "EMPRESA")
public class Empresa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_empresa")
    private Integer idEmpresa;

    // Datos para el encabezado de factura (requerimiento del enunciado)
    @Column(name = "nombre", nullable = false, length = 150)
    private String nombre;

    @Column(name = "cedula_juridica", length = 50)
    private String cedulaJuridica;

    @Column(name = "direccion", length = 255)
    private String direccion;

    @Column(name = "telefono", length = 30)
    private String telefono;

    @Column(name = "correo", length = 150)
    private String correo;

    // URL del logo para la factura PDF
    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    public Empresa() {}

    public Integer getIdEmpresa() { return idEmpresa; }
    public void setIdEmpresa(Integer idEmpresa) { this.idEmpresa = idEmpresa; }
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getCedulaJuridica() { return cedulaJuridica; }
    public void setCedulaJuridica(String cedulaJuridica) { this.cedulaJuridica = cedulaJuridica; }
    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
    public String getCorreo() { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }
}
