package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.CarritoBusiness;
import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.UsuarioData;
import com.blazing.blazingstore.domain.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store/carrito")
public class CarritoController {

    @Autowired private CarritoBusiness carritoBusiness;
    @Autowired private UsuarioData     usuarioData;
    @Autowired private ClienteData     clienteData;

    @PostMapping("/agregar")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> agregar(@RequestBody Map<String, Integer> body) {
        try {
            Integer idCliente      = extraerIdCliente();
            Integer idProductoItem = body.get("idProductoItem");
            Integer cantidad       = body.get("cantidad");
            Integer idDetalle = carritoBusiness.agregarAlCarrito(idCliente, idProductoItem, cantidad);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("idCarritoDetalle", idDetalle));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> obtener() {
        try {
            return ResponseEntity.ok(carritoBusiness.obtenerCarrito(extraerIdCliente()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/items/{id}")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> modificarCantidad(@PathVariable Integer id,
                                               @RequestBody Map<String, Integer> body) {
        try {
            carritoBusiness.modificarCantidad(id, body.get("cantidad"));
            return ResponseEntity.ok(Map.of("mensaje", "Cantidad actualizada"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/items/{id}")
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        try {
            carritoBusiness.eliminarItem(id);
            return ResponseEntity.ok(Map.of("mensaje", "Item eliminado del carrito"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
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
