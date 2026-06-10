package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.ReporteBusiness;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/admin/reportes")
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

    @GetMapping("/clientes-mes/pdf")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> clientesMesPdf() {
        try {
            byte[] pdf = reporteBusiness.reporteClientesMesPdf();
            return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"reporte-clientes-mes.pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/top-productos/pdf")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> topProductosPdf() {
        try {
            byte[] pdf = reporteBusiness.topProductosCategoriaPdf();
            return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"reporte-top-productos.pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }
}
