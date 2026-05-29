package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.OrdenBusiness;
import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.UsuarioData;
import com.blazing.blazingstore.domain.Orden;
import com.blazing.blazingstore.domain.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store")
public class OrdenController {

    @Autowired private OrdenBusiness ordenBusiness;
    @Autowired private UsuarioData   usuarioData;
    @Autowired private ClienteData   clienteData;

    // ──────── CLIENTE ────────

    @GetMapping("/ordenes")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> misOrdenes() {
        try {
            return ResponseEntity.ok(ordenBusiness.obtenerOrdenesPorCliente(extraerIdCliente()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/ordenes/{id}")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> obtenerOrden(@PathVariable Integer id) {
        try {
            Integer idCliente = extraerIdCliente();
            Orden orden = ordenBusiness.obtenerOrden(id);
            if (!orden.getCliente().getIdCliente().equals(idCliente)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "No tienes permiso para ver esta orden"));
            }
            return ResponseEntity.ok(orden);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    // ──────── ADMIN ────────

    @GetMapping("/admin/ordenes")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> todasLasOrdenes() {
        try {
            return ResponseEntity.ok(ordenBusiness.listarTodasLasOrdenes());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/ordenes/{id}/estado")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> cambiarEstado(@PathVariable Integer id,
                                           @RequestBody Map<String, Integer> body) {
        try {
            Integer idEstadoOrden = body.get("idEstadoOrden");
            return ResponseEntity.ok(ordenBusiness.cambiarEstadoOrden(id, idEstadoOrden));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    private Integer extraerIdCliente() {
        String correo = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioData.findByCorreo(correo)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + correo));
        return clienteData.findByUsuario_IdUsuario(usuario.getIdUsuario())
            .orElseThrow(() -> new RuntimeException("Perfil de cliente no encontrado"))
            .getIdCliente();
    }
}
