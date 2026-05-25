package com.blazing.blazingstore.dto;

public class CheckoutResultDTO {

    private Integer idOrden;
    private String  numeroFactura;

    public CheckoutResultDTO(Integer idOrden, String numeroFactura) {
        this.idOrden       = idOrden;
        this.numeroFactura = numeroFactura;
    }

    public Integer getIdOrden() { return idOrden; }
    public String getNumeroFactura() { return numeroFactura; }
}

