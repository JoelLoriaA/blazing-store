package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.ProductoItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductoItemData extends JpaRepository<ProductoItem, Integer> {

    // Trae todas las variantes de un producto (tallas/colores disponibles)
    List<ProductoItem> findByProducto_IdProductoAndActivoTrue(Integer idProducto);

    // Buscar por SKU — único identificador de variante
    Optional<ProductoItem> findBySku(String sku);

    // Verifica stock antes de agregar al carrito
    // Si no encuentra el item con suficiente stock, el Service lanza excepción
    @Query("SELECT pi FROM ProductoItem pi " +
           "WHERE pi.idProductoItem = :id " +
           "AND pi.stock >= :cantidad " +
           "AND pi.activo = true")
    Optional<ProductoItem> findDisponibleConStock(
        @Param("id") Integer id,
        @Param("cantidad") Integer cantidad
    );
}
