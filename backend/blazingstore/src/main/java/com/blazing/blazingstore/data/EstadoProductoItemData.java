package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.EstadoProductoItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface EstadoProductoItemData extends JpaRepository<EstadoProductoItem, Integer> {
    // Necesario en sp_actualizar_stock para cambiar a "Agotado"
    Optional<EstadoProductoItem> findByNombre(String nombre);
}
