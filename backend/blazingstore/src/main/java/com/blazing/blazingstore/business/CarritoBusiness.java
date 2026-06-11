package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.CarritoData;
import com.blazing.blazingstore.data.CarritoDetalleData;
import com.blazing.blazingstore.data.CarritoSPData;
import com.blazing.blazingstore.data.ParametroSistemaData;
import com.blazing.blazingstore.domain.Carrito;
import com.blazing.blazingstore.domain.CarritoDetalle;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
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

    @Autowired
    private ParametroSistemaData parametroSistemaData;

    @Transactional
    public Integer agregarAlCarrito(Integer idCliente, Integer idProductoItem, Integer cantidad) {
        return carritoSPData.agregarAlCarrito(idCliente, idProductoItem, cantidad);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> obtenerCarrito(Integer idCliente) {
        BigDecimal tasaImpuesto = parametroSistemaData.findByNombre("IMPUESTO_VENTA")
            .map(p -> new BigDecimal(p.getValor()).divide(new BigDecimal("100"), 4, RoundingMode.HALF_UP))
            .orElse(BigDecimal.ZERO);
        BigDecimal costoEnvioParam = parametroSistemaData.findByNombre("COSTO_ENVIO")
            .map(p -> new BigDecimal(p.getValor()))
            .orElse(BigDecimal.ZERO);
        BigDecimal envioGratisMinimo = parametroSistemaData.findByNombre("ENVIO_GRATIS_MINIMO")
            .map(p -> new BigDecimal(p.getValor()))
            .orElse(BigDecimal.ZERO);

        Optional<Carrito> carritoOpt = carritoData.findCarritoActivoByCliente(idCliente);

        Map<String, Object> resultado = new HashMap<>();
        if (carritoOpt.isEmpty()) {
            resultado.put("carrito", null);
            resultado.put("detalles", Collections.emptyList());
            resultado.put("subtotal", BigDecimal.ZERO);
            resultado.put("impuesto", BigDecimal.ZERO);
            resultado.put("costoEnvio", BigDecimal.ZERO);
            resultado.put("total", BigDecimal.ZERO);
            return resultado;
        }

        Carrito carrito = carritoOpt.get();
        List<CarritoDetalle> detalles = carritoDetalleData
            .findByCarrito_IdCarrito(carrito.getIdCarrito());

        List<Map<String, Object>> detallesDto = detalles.stream().map(detalle -> {
            Map<String, Object> d = new HashMap<>();
            d.put("idCarritoDetalle", detalle.getIdCarritoDetalle());
            d.put("cantidad", detalle.getCantidad());
            d.put("precioUnitario", detalle.getPrecioUnitario());
            d.put("subtotal", detalle.getSubtotal());
            d.put("productoItem", detalle.getProductoItem());
            d.put("nombreProducto", detalle.getProductoItem().getProducto().getNombre());
            return d;
        }).collect(java.util.stream.Collectors.toList());

        BigDecimal subtotal = detalles.stream()
            .map(CarritoDetalle::getSubtotal)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal impuesto = detalles.stream()
            .filter(d -> Boolean.TRUE.equals(d.getProductoItem().getProducto().getAplicaImpuesto()))
            .map(d -> d.getSubtotal().multiply(tasaImpuesto).setScale(2, RoundingMode.HALF_UP))
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal costoEnvio = subtotal.compareTo(envioGratisMinimo) >= 0
            ? BigDecimal.ZERO
            : costoEnvioParam;

        BigDecimal total = subtotal.add(impuesto).add(costoEnvio);

        resultado.put("carrito", carrito);
        resultado.put("detalles", detallesDto);
        resultado.put("subtotal", subtotal);
        resultado.put("impuesto", impuesto);
        resultado.put("costoEnvio", costoEnvio);
        resultado.put("total", total);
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
