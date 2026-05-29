package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.ReporteData;
import com.blazing.blazingstore.dto.ReporteClienteDTO;
import com.blazing.blazingstore.dto.ReporteTopProductoDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ReporteBusiness {

    @Autowired
    private ReporteData reporteData;

    // Columnas SP: id_cliente | nombre_cliente | total_comprado
    @Transactional(readOnly = true)
    public List<ReporteClienteDTO> reporteClientesMes() {
        return reporteData.reporteClientesMes().stream()
            .map(row -> new ReporteClienteDTO(
                ((Number) row[0]).intValue(),
                (String) row[1],
                new BigDecimal(row[2].toString())
            ))
            .toList();
    }

    // Columnas SP: id_categoria | nombre_categoria | id_producto | nombre_producto | total_vendido | ranking
    @Transactional(readOnly = true)
    public List<ReporteTopProductoDTO> topProductosCategoria() {
        return reporteData.topProductosPorCategoria().stream()
            .map(row -> new ReporteTopProductoDTO(
                ((Number) row[0]).intValue(),
                (String) row[1],
                ((Number) row[2]).intValue(),
                (String) row[3],
                ((Number) row[4]).intValue(),
                ((Number) row[5]).intValue()
            ))
            .toList();
    }
}
