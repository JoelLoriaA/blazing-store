package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.OrdenDetalle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrdenDetalleData extends JpaRepository<OrdenDetalle, Integer> {
    List<OrdenDetalle> findByOrden_IdOrden(Integer idOrden);
}