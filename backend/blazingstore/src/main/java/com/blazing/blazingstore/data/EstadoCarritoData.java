package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.EstadoCarrito;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface EstadoCarritoData extends JpaRepository<EstadoCarrito, Integer> {
    // Necesario para buscar "Activo", "Convertido", "Abandonado"
    Optional<EstadoCarrito> findByNombre(String nombre);
}

