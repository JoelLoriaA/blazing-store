package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.CarritoData;
import com.blazing.blazingstore.data.CarritoDetalleData;
import com.blazing.blazingstore.data.CarritoSPData;
import com.blazing.blazingstore.domain.Carrito;
import com.blazing.blazingstore.domain.CarritoDetalle;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.Optional;

@Service
public class CarritoBusiness {

    @Autowired
    private CarritoSPData carritoSPData;

    @Autowired
    private CarritoData carritoData;

    @Autowired
    private CarritoDetalleData carritoDetalleData;

    @Transactional
    public Integer agregarAlCarrito(Integer idCliente, Integer idProductoItem, Integer cantidad) {
        return carritoSPData.agregarAlCarrito(idCliente, idProductoItem, cantidad);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> obtenerCarrito(Integer idCliente) {
        Optional<Carrito> carritoOpt = carritoData.findCarritoActivoByCliente(idCliente);

        Map<String, Object> resultado = new HashMap<>();
        if (carritoOpt.isEmpty()) {
            resultado.put("carrito", null);
            resultado.put("detalles", Collections.emptyList());
            return resultado;
        }

        Carrito carrito = carritoOpt.get();
        List<CarritoDetalle> detalles = carritoDetalleData
            .findByCarrito_IdCarrito(carrito.getIdCarrito());

        resultado.put("carrito", carrito);
        resultado.put("detalles", detalles);
        return resultado;
    }

    @Transactional
    public void modificarCantidad(Integer idCarritoDetalle, Integer cantidad) {
        CarritoDetalle detalle = carritoDetalleData.findById(idCarritoDetalle)
            .orElseThrow(() -> new RuntimeException("Detalle de carrito no encontrado: " + idCarritoDetalle));

        detalle.setCantidad(cantidad);
        detalle.setSubtotal(detalle.getPrecioUnitario().multiply(
            new java.math.BigDecimal(cantidad)
        ));
        carritoDetalleData.save(detalle);
    }

    @Transactional
    public void eliminarItem(Integer idCarritoDetalle) {
        if (!carritoDetalleData.existsById(idCarritoDetalle)) {
            throw new RuntimeException("Detalle de carrito no encontrado: " + idCarritoDetalle);
        }
        carritoDetalleData.deleteById(idCarritoDetalle);
    }
}
