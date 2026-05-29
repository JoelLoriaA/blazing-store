package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.EmpresaBusiness;
import com.blazing.blazingstore.domain.Empresa;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store")
public class EmpresaController {

    @Autowired
    private EmpresaBusiness empresaBusiness;

    @GetMapping("/empresa")
    public ResponseEntity<?> obtener() {
        try {
            return ResponseEntity.ok(empresaBusiness.obtenerEmpresa());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/empresa")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> actualizar(@RequestBody Empresa empresa) {
        try {
            return ResponseEntity.ok(empresaBusiness.actualizarEmpresa(empresa));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
