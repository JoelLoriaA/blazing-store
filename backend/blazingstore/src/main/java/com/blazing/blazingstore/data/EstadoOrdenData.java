package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.EstadoOrden;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface EstadoOrdenData extends JpaRepository<EstadoOrden, Integer> {
    // Necesario para asignar "Pendiente" al crear la orden
    Optional<EstadoOrden> findByNombre(String nombre);
}
