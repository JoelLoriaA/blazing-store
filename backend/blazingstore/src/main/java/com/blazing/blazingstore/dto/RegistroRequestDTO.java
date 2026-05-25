package com.blazing.blazingstore.dto;

public class RegistroRequestDTO {
    private String nombre;
    private String correo;
    private String password;
    private String cedula;
    private String telefono;

    public String getNombre()   { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    public String getCorreo()   { return correo; }
    public void setCorreo(String correo) { this.correo = correo; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getCedula()   { return cedula; }
    public void setCedula(String cedula) { this.cedula = cedula; }
    public String getTelefono() { return telefono; }
    public void setTelefono(String telefono) { this.telefono = telefono; }
}
