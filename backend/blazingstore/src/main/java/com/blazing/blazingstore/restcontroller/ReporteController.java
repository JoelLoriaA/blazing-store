package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.ReporteBusiness;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store/admin/reportes")
public class ReporteController {

    @Autowired
    private ReporteBusiness reporteBusiness;

    @GetMapping("/clientes-mes")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> clientesMes() {
        try {
            return ResponseEntity.ok(reporteBusiness.reporteClientesMes());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/top-productos")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> topProductos() {
        try {
            return ResponseEntity.ok(reporteBusiness.topProductosCategoria());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }
}
