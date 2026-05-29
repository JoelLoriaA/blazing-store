package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.CheckoutBusiness;
import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.UsuarioData;
import com.blazing.blazingstore.domain.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store/checkout")
public class CheckoutController {

    @Autowired private CheckoutBusiness checkoutBusiness;
    @Autowired private UsuarioData      usuarioData;
    @Autowired private ClienteData      clienteData;

    @PostMapping
    @PreAuthorize("hasRole('CLIENTE')")
    public ResponseEntity<?> checkout(@RequestBody Map<String, Integer> body) {
        try {
            Integer idCliente   = extraerIdCliente();
            Integer idDireccion = body.get("idDireccion");
            return ResponseEntity.ok(checkoutBusiness.ejecutarCheckout(idCliente, idDireccion));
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
