package com.blazing.blazingstore.dto;

import java.math.BigDecimal;

public class CheckoutResultDTO {

    private Integer    idOrden;
    private String     numeroFactura;
    private BigDecimal costoEnvio;
    private boolean    envioGratis;

    public CheckoutResultDTO(Integer idOrden, String numeroFactura) {
        this.idOrden       = idOrden;
        this.numeroFactura = numeroFactura;
    }

    public Integer    getIdOrden()       { return idOrden; }
    public String     getNumeroFactura() { return numeroFactura; }
    public BigDecimal getCostoEnvio()    { return costoEnvio; }
    public boolean    isEnvioGratis()    { return envioGratis; }

    public void setCostoEnvio(BigDecimal costoEnvio) { this.costoEnvio = costoEnvio; }
    public void setEnvioGratis(boolean envioGratis)  { this.envioGratis = envioGratis; }
}
