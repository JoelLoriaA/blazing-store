package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.FacturaBusiness;
import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.OrdenData;
import com.blazing.blazingstore.data.UsuarioData;
import com.blazing.blazingstore.domain.Orden;
import com.blazing.blazingstore.domain.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/facturas")
public class FacturaController {

    @Autowired
    private FacturaBusiness facturaBusiness;

    @Autowired
    private OrdenData ordenData;

    @Autowired
    private UsuarioData usuarioData;

    @Autowired
    private ClienteData clienteData;

    @GetMapping("/{idOrden}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<?> descargar(@PathVariable Integer idOrden) {
        try {
            if (!puedeDescargarFactura(idOrden)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(Map.of("error", "No tienes permiso para descargar esta factura"));
            }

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

    private boolean puedeDescargarFactura(Integer idOrden) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        boolean esAdmin = auth.getAuthorities().stream()
            .anyMatch(authority -> "ROLE_ADMIN".equals(authority.getAuthority()));
        if (esAdmin) {
            return true;
        }

        Orden orden = ordenData.findById(idOrden)
            .orElseThrow(() -> new RuntimeException("Orden no encontrada: " + idOrden));

        String correo = auth.getName();
        Usuario usuario = usuarioData.findByCorreo(correo)
            .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + correo));
        Integer idCliente = clienteData.findByUsuario_IdUsuario(usuario.getIdUsuario())
            .orElseThrow(() -> new RuntimeException("Perfil de cliente no encontrado"))
            .getIdCliente();

        return orden.getCliente().getIdCliente().equals(idCliente);
    }
}
