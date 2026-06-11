package com.blazing.blazingstore.restcontroller;

import com.blazing.blazingstore.business.CatalogoBusiness;
import com.blazing.blazingstore.domain.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("")
public class CatalogoController {

    @Autowired
    private CatalogoBusiness catalogoBusiness;

    // ──────── PÚBLICOS ────────

    @GetMapping("/catalogos/marcas")
    public ResponseEntity<?> listarMarcas() {
        return ResponseEntity.ok(catalogoBusiness.listarMarcas());
    }

    @GetMapping("/catalogos/categorias")
    public ResponseEntity<?> listarCategorias() {
        return ResponseEntity.ok(catalogoBusiness.listarCategorias());
    }

    @GetMapping("/catalogos/tallas")
    public ResponseEntity<?> listarTallas() {
        return ResponseEntity.ok(catalogoBusiness.listarTallas());
    }

    @GetMapping("/catalogos/colores")
    public ResponseEntity<?> listarColores() {
        return ResponseEntity.ok(catalogoBusiness.listarColores());
    }

    @GetMapping("/catalogos/generos")
    public ResponseEntity<?> listarGeneros() {
        return ResponseEntity.ok(catalogoBusiness.listarGeneros());
    }

    @GetMapping("/catalogos/condiciones")
    public ResponseEntity<?> listarCondiciones() {
        return ResponseEntity.ok(catalogoBusiness.listarCondiciones());
    }

    @GetMapping("/catalogos/impuesto")
    public ResponseEntity<?> tasaImpuesto() {
        try {
            return ResponseEntity.ok(catalogoBusiness.obtenerTasaImpuesto());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", e.getMessage()));
        }
    }

    // ──────── ADMIN: MARCAS ────────

    @PostMapping("/admin/catalogos/marcas")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> crearMarca(@RequestBody Marca marca) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(catalogoBusiness.guardarMarca(marca));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/catalogos/marcas/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> editarMarca(@PathVariable Integer id, @RequestBody Marca marca) {
        try {
            marca.setIdMarca(id);
            return ResponseEntity.ok(catalogoBusiness.guardarMarca(marca));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/catalogos/marcas/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> eliminarMarca(@PathVariable Integer id) {
        try {
            catalogoBusiness.eliminarMarca(id);
            return ResponseEntity.ok(Map.of("mensaje", "Marca eliminada"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    // ──────── ADMIN: CATEGORIAS ────────

    @PostMapping("/admin/catalogos/categorias")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> crearCategoria(@RequestBody Categoria categoria) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(catalogoBusiness.guardarCategoria(categoria));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/catalogos/categorias/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> editarCategoria(@PathVariable Integer id,
                                             @RequestBody Categoria categoria) {
        try {
            categoria.setIdCategoria(id);
            return ResponseEntity.ok(catalogoBusiness.guardarCategoria(categoria));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/catalogos/categorias/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> eliminarCategoria(@PathVariable Integer id) {
        try {
            catalogoBusiness.eliminarCategoria(id);
            return ResponseEntity.ok(Map.of("mensaje", "Categoría eliminada"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    // ──────── ADMIN: TALLAS ────────

    @PostMapping("/admin/catalogos/tallas")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> crearTalla(@RequestBody Talla talla) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(catalogoBusiness.guardarTalla(talla));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/catalogos/tallas/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> editarTalla(@PathVariable Integer id, @RequestBody Talla talla) {
        try {
            talla.setIdTalla(id);
            return ResponseEntity.ok(catalogoBusiness.guardarTalla(talla));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/catalogos/tallas/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> eliminarTalla(@PathVariable Integer id) {
        try {
            catalogoBusiness.eliminarTalla(id);
            return ResponseEntity.ok(Map.of("mensaje", "Talla eliminada"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    // ──────── ADMIN: COLORES ────────

    @PostMapping("/admin/catalogos/colores")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> crearColor(@RequestBody Color color) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(catalogoBusiness.guardarColor(color));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/catalogos/colores/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> editarColor(@PathVariable Integer id, @RequestBody Color color) {
        try {
            color.setIdColor(id);
            return ResponseEntity.ok(catalogoBusiness.guardarColor(color));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/catalogos/colores/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> eliminarColor(@PathVariable Integer id) {
        try {
            catalogoBusiness.eliminarColor(id);
            return ResponseEntity.ok(Map.of("mensaje", "Color eliminado"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }
}
