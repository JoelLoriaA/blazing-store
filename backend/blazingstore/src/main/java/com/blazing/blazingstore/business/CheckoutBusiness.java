package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.CarritoData;
import com.blazing.blazingstore.data.CarritoDetalleData;
import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.DireccionData;
import com.blazing.blazingstore.data.EstadoCarritoData;
import com.blazing.blazingstore.data.EstadoOrdenData;
import com.blazing.blazingstore.data.OrdenData;
import com.blazing.blazingstore.data.OrdenDetalleData;
import com.blazing.blazingstore.data.ParametroSistemaData;
import com.blazing.blazingstore.domain.Carrito;
import com.blazing.blazingstore.domain.CarritoDetalle;
import com.blazing.blazingstore.domain.Cliente;
import com.blazing.blazingstore.domain.Direccion;
import com.blazing.blazingstore.domain.EstadoCarrito;
import com.blazing.blazingstore.domain.EstadoOrden;
import com.blazing.blazingstore.domain.Orden;
import com.blazing.blazingstore.domain.OrdenDetalle;
import com.blazing.blazingstore.domain.ProductoItem;
import com.blazing.blazingstore.dto.CheckoutResultDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CheckoutBusiness {

    @Autowired
    private ParametroSistemaData parametroSistemaData;

    @Autowired
    private ClienteData clienteData;

    @Autowired
    private CarritoData carritoData;

    @Autowired
    private CarritoDetalleData carritoDetalleData;

    @Autowired
    private DireccionData direccionData;

    @Autowired
    private EstadoCarritoData estadoCarritoData;

    @Autowired
    private EstadoOrdenData estadoOrdenData;

    @Autowired
    private OrdenData ordenData;

    @Autowired
    private OrdenDetalleData ordenDetalleData;

    @Transactional
    public CheckoutResultDTO ejecutarCheckout(Integer idCliente, Integer idDireccion) {
        if (idDireccion == null) {
            throw new RuntimeException("Debe seleccionar una direccion de envio");
        }

        Cliente cliente = clienteData.findById(idCliente)
            .orElseThrow(() -> new RuntimeException("Cliente no encontrado: " + idCliente));

        Direccion direccion = direccionData.findByIdDireccionAndCliente_IdCliente(idDireccion, idCliente)
            .orElseThrow(() -> new RuntimeException(
                "La direccion seleccionada no pertenece al cliente autenticado"));

        Carrito carrito = carritoData.findCarritoActivoByCliente(idCliente)
            .orElseThrow(() -> new RuntimeException("No hay carrito activo para el cliente: " + idCliente));

        List<CarritoDetalle> detalles = carritoDetalleData
            .findByCarrito_IdCarrito(carrito.getIdCarrito());

        if (detalles.isEmpty()) {
            throw new RuntimeException("El carrito del cliente " + idCliente + " esta vacio");
        }

        BigDecimal subtotal = detalles.stream()
            .map(CarritoDetalle::getSubtotal)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal minimoEnvioGratis = new BigDecimal(
            parametroSistemaData.findByNombre("ENVIO_GRATIS_MINIMO")
                .orElseThrow(() -> new RuntimeException("Parametro ENVIO_GRATIS_MINIMO no configurado"))
                .getValor()
        );

        BigDecimal tarifaEnvio = new BigDecimal(
            parametroSistemaData.findByNombre("COSTO_ENVIO")
                .orElseThrow(() -> new RuntimeException("Parametro COSTO_ENVIO no configurado"))
                .getValor()
        );

        BigDecimal porcentajeImpuesto = new BigDecimal(
            parametroSistemaData.findByNombre("IMPUESTO_VENTA")
                .orElseThrow(() -> new RuntimeException("Parametro IMPUESTO_VENTA no configurado"))
                .getValor()
        ).divide(new BigDecimal("100"), 4, RoundingMode.HALF_UP);

        boolean envioGratis = subtotal.compareTo(minimoEnvioGratis) >= 0;
        BigDecimal costoEnvio = envioGratis ? BigDecimal.ZERO : tarifaEnvio;

        EstadoOrden estadoPendiente = estadoOrdenData.findByNombre("Pendiente")
            .orElseThrow(() -> new RuntimeException("Estado de orden Pendiente no configurado"));

        EstadoCarrito estadoCompletado = estadoCarritoData.findByNombre("Completado")
            .orElseThrow(() -> new RuntimeException("Estado de carrito Completado no configurado"));

        Orden orden = new Orden();
        orden.setCliente(cliente);
        orden.setDireccion(direccion);
        orden.setEstadoOrden(estadoPendiente);
        orden.setFecha(LocalDateTime.now());
        orden.setSubtotal(money(subtotal));
        orden.setCostoEnvio(money(costoEnvio));
        orden.setImpuestoTotal(BigDecimal.ZERO);
        orden.setTotal(BigDecimal.ZERO);
        orden = ordenData.save(orden);

        BigDecimal impuestoTotal = BigDecimal.ZERO;
        BigDecimal totalLineas = BigDecimal.ZERO;

        for (CarritoDetalle detalle : detalles) {
            ProductoItem item = detalle.getProductoItem();
            if (item.getStock() < detalle.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para SKU " + item.getSku());
            }

            BigDecimal lineaSubtotal = money(detalle.getSubtotal());
            BigDecimal impuestoLinea = Boolean.TRUE.equals(item.getProducto().getAplicaImpuesto())
                ? money(lineaSubtotal.multiply(porcentajeImpuesto))
                : BigDecimal.ZERO;
            BigDecimal totalLinea = money(lineaSubtotal.add(impuestoLinea));

            OrdenDetalle ordenDetalle = new OrdenDetalle();
            ordenDetalle.setOrden(orden);
            ordenDetalle.setProductoItem(item);
            ordenDetalle.setCantidad(detalle.getCantidad());
            ordenDetalle.setPrecioUnitario(money(detalle.getPrecioUnitario()));
            ordenDetalle.setSubtotal(lineaSubtotal);
            ordenDetalle.setImpuesto(impuestoLinea);
            ordenDetalle.setTotalLinea(totalLinea);
            ordenDetalleData.save(ordenDetalle);

            item.setStock(item.getStock() - detalle.getCantidad());
            impuestoTotal = impuestoTotal.add(impuestoLinea);
            totalLineas = totalLineas.add(totalLinea);
        }

        orden.setImpuestoTotal(money(impuestoTotal));
        orden.setTotal(money(totalLineas.add(costoEnvio)));
        orden.setNumeroFactura(String.format("FAC-%06d", orden.getIdOrden()));
        orden = ordenData.save(orden);

        carrito.setEstadoCarrito(estadoCompletado);
        carritoData.save(carrito);

        CheckoutResultDTO resultado = new CheckoutResultDTO(
            orden.getIdOrden(),
            orden.getNumeroFactura()
        );
        resultado.setCostoEnvio(money(costoEnvio));
        resultado.setEnvioGratis(envioGratis);
        return resultado;
    }

    private BigDecimal money(BigDecimal value) {
        return value.setScale(2, RoundingMode.HALF_UP);
    }
}
