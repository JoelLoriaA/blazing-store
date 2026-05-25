package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Carrito;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CarritoData extends JpaRepository<Carrito, Integer> {

    // El método más importante del carrito
    // Siempre debe existir máximo 1 carrito Activo por cliente
    // Si no existe → el Service crea uno nuevo
    @Query("SELECT c FROM Carrito c " +
           "WHERE c.cliente.idCliente = :idCliente " +
           "AND c.estadoCarrito.nombre = 'Activo'")
    Optional<Carrito> findCarritoActivoByCliente(@Param("idCliente") Integer idCliente);
}
