package com.blazing.blazingstore.dto;

public class DireccionDTO {

    private String  provincia;
    private String  canton;
    private String  distrito;
    private String  detalle;
    private Boolean principal;

    public String  getProvincia()        { return provincia; }
    public void    setProvincia(String v)       { this.provincia = v; }
    public String  getCanton()           { return canton; }
    public void    setCanton(String v)         { this.canton = v; }
    public String  getDistrito()         { return distrito; }
    public void    setDistrito(String v)       { this.distrito = v; }
    public String  getDetalle()          { return detalle; }
    public void    setDetalle(String v)        { this.detalle = v; }
    public Boolean getPrincipal()        { return principal; }
    public void    setPrincipal(Boolean v)     { this.principal = v; }
}
