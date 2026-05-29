package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.ParametroBusiness;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store/admin/parametros")
public class ParametroController {

    @Autowired
    private ParametroBusiness parametroBusiness;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> listar() {
        try {
            return ResponseEntity.ok(parametroBusiness.listarParametros());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{nombre}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> actualizar(@PathVariable String nombre,
                                        @RequestBody Map<String, String> body) {
        try {
            parametroBusiness.actualizarParametro(nombre, body.get("valor"));
            return ResponseEntity.ok(Map.of("mensaje", "Parámetro actualizado: " + nombre));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
