package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.ProductoBusiness;
import com.blazing.blazingstore.dto.ProductoDTO;
import com.blazing.blazingstore.dto.ProductoItemDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/blazing-store")
public class ProductoController {

    @Autowired
    private ProductoBusiness productoBusiness;

    // ──────── PÚBLICOS ────────

    @GetMapping("/productos")
    public ResponseEntity<?> listar(Pageable pageable) {
        try {
            return ResponseEntity.ok(productoBusiness.listarProductos(pageable));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/productos/buscar")
    public ResponseEntity<?> buscar(
            @RequestParam(required = false) String nombre,
            @RequestParam(required = false) Integer idCategoria,
            @RequestParam(required = false) Integer idMarca,
            @RequestParam(required = false) Integer idTalla,
            @RequestParam(required = false) Integer idColor) {
        try {
            return ResponseEntity.ok(
                productoBusiness.buscarProductos(nombre, idCategoria, idMarca, idTalla, idColor));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/productos/{id}")
    public ResponseEntity<?> detalle(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(productoBusiness.obtenerDetalle(id));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    // ──────── ADMIN ────────

    @PostMapping("/admin/productos")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> crear(@RequestBody ProductoDTO dto) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(productoBusiness.crearProducto(dto));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/productos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> editar(@PathVariable Integer id, @RequestBody ProductoDTO dto) {
        try {
            return ResponseEntity.ok(productoBusiness.editarProducto(id, dto));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/productos/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> desactivar(@PathVariable Integer id) {
        try {
            productoBusiness.desactivarProducto(id);
            return ResponseEntity.ok(Map.of("mensaje", "Producto desactivado"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/admin/productos/{id}/imagenes")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> agregarImagen(@PathVariable Integer id,
                                           @RequestBody Map<String, Object> body) {
        try {
            String urlImagen = (String)  body.get("urlImagen");
            Boolean principal = (Boolean) body.get("principal");
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(productoBusiness.agregarImagen(id, urlImagen, principal));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/productos/imagenes/{idImagen}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> eliminarImagen(@PathVariable Integer idImagen) {
        try {
            productoBusiness.eliminarImagen(idImagen);
            return ResponseEntity.ok(Map.of("mensaje", "Imagen eliminada"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/admin/productos/items")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> crearItem(@RequestBody ProductoItemDTO dto) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(productoBusiness.crearItem(dto));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/productos/items/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> editarItem(@PathVariable Integer id, @RequestBody ProductoItemDTO dto) {
        try {
            return ResponseEntity.ok(productoBusiness.editarItem(id, dto));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
