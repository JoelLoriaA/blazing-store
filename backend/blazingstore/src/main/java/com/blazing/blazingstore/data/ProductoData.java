package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Producto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductoData extends JpaRepository<Producto, Integer> {

    // Búsqueda con 3 criterios — requerimiento explícito del enunciado
    // nombre, categoría y marca al mismo tiempo
    // DISTINCT evita duplicados cuando un producto tiene varias categorías
    @Query("SELECT DISTINCT p FROM Producto p " +
           "JOIN p.categorias c " +
           "JOIN p.marca m " +
           "WHERE p.activo = true " +
           "AND (:nombre IS NULL OR LOWER(p.nombre) LIKE LOWER(CONCAT('%',:nombre,'%'))) " +
           "AND (:idCategoria IS NULL OR c.idCategoria = :idCategoria) " +
           "AND (:idMarca IS NULL OR m.idMarca = :idMarca)")
    List<Producto> buscarConFiltros(
        @Param("nombre") String nombre,
        @Param("idCategoria") Integer idCategoria,
        @Param("idMarca") Integer idMarca
    );

    List<Producto> findByActivoTrue();
    Page<Producto> findByActivoTrue(Pageable pageable);
    List<Producto> findByMarca_IdMarcaAndActivoTrue(Integer idMarca);
}
