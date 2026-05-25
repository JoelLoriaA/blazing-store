package com.blazing.blazingstore.dto;

import java.math.BigDecimal;

public class ReporteClienteDTO {

    private Integer    idCliente;
    private String     nombreCliente;
    private BigDecimal totalComprado;

    public ReporteClienteDTO(Integer idCliente, String nombreCliente, BigDecimal totalComprado) {
        this.idCliente     = idCliente;
        this.nombreCliente = nombreCliente;
        this.totalComprado = totalComprado;
    }

    public Integer getIdCliente() { return idCliente; }
    public String getNombreCliente() { return nombreCliente; }
    public BigDecimal getTotalComprado() { return totalComprado; }
}
