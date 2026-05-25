package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Orden;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface OrdenData extends JpaRepository<Orden, Integer> {

    // Historial de compras del cliente
    List<Orden> findByCliente_IdClienteOrderByFechaDesc(Integer idCliente);

    // Para buscar una orden y generar su factura PDF
    Optional<Orden> findByNumeroFactura(String numeroFactura);

    // Para el reporte sp_reporte_clientes_mes
    // Trae órdenes en un rango de fechas, excluyendo canceladas
    @Query("SELECT o FROM Orden o " +
           "WHERE o.fecha >= :inicio " +
           "AND o.fecha <= :fin " +
           "AND o.estadoOrden.nombre != 'Cancelada'")
    List<Orden> findOrdenesPorPeriodo(
        @Param("inicio") LocalDateTime inicio,
        @Param("fin") LocalDateTime fin
    );
}
