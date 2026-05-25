package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.CarritoDetalle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CarritoDetalleData extends JpaRepository<CarritoDetalle, Integer> {

    List<CarritoDetalle> findByCarrito_IdCarrito(Integer idCarrito);

    // Verifica si el mismo ProductoItem ya está en el carrito
    // Si existe → actualiza cantidad, si no → inserta nuevo detalle
    Optional<CarritoDetalle> findByCarrito_IdCarritoAndProductoItem_IdProductoItem(
        Integer idCarrito,
        Integer idProductoItem
    );
}
