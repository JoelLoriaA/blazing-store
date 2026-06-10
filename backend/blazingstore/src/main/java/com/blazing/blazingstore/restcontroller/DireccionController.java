package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.DireccionBusiness;
import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.UsuarioData;
import com.blazing.blazingstore.domain.Usuario;
import com.blazing.blazingstore.dto.DireccionDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/direcciones")
public class DireccionController {

    @Autowired private DireccionBusiness direccionBusiness;
    @Autowired private UsuarioData       usuarioData;
    @Autowired private ClienteData       clienteData;

    @GetMapping
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> listar() {
        try {
            return ResponseEntity.ok(direccionBusiness.listarDirecciones(extraerIdCliente()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> agregar(@RequestBody DireccionDTO dto) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(direccionBusiness.agregarDireccion(extraerIdCliente(), dto));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> editar(@PathVariable Integer id, @RequestBody DireccionDTO dto) {
        try {
            return ResponseEntity.ok(direccionBusiness.editarDireccion(extraerIdCliente(), id, dto));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        try {
            direccionBusiness.eliminarDireccion(extraerIdCliente(), id);
            return ResponseEntity.ok(Map.of("mensaje", "Dirección eliminada"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}/principal")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> marcarPrincipal(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(
                direccionBusiness.marcarComoPrincipal(id, extraerIdCliente()));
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
