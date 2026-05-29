package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.FacturaBusiness;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store/facturas")
public class FacturaController {

    @Autowired
    private FacturaBusiness facturaBusiness;

    @GetMapping("/{idOrden}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> descargar(@PathVariable Integer idOrden) {
        try {
            byte[] pdf = facturaBusiness.generarFacturaPDF(idOrden);
            return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                    "inline; filename=\"factura-" + idOrden + ".pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("error", e.getMessage()));
        }
    }
}
