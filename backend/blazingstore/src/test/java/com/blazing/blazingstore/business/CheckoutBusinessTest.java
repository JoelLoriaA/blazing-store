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
import com.blazing.blazingstore.domain.ParametroSistema;
import com.blazing.blazingstore.domain.Producto;
import com.blazing.blazingstore.domain.ProductoItem;
import com.blazing.blazingstore.dto.CheckoutResultDTO;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CheckoutBusinessTest {

    @Mock private ParametroSistemaData parametroSistemaData;
    @Mock private ClienteData clienteData;
    @Mock private CarritoData carritoData;
    @Mock private CarritoDetalleData carritoDetalleData;
    @Mock private DireccionData direccionData;
    @Mock private EstadoCarritoData estadoCarritoData;
    @Mock private EstadoOrdenData estadoOrdenData;
    @Mock private OrdenData ordenData;
    @Mock private OrdenDetalleData ordenDetalleData;

    @InjectMocks private CheckoutBusiness checkoutBusiness;

    @Test
    void checkoutCreaOrdenYCompletaCarritoConJpa() {
        Cliente cliente = new Cliente();
        cliente.setIdCliente(1);

        Direccion direccion = new Direccion();
        direccion.setIdDireccion(10);

        EstadoCarrito activo = new EstadoCarrito();
        activo.setNombre("Activo");
        EstadoCarrito completado = new EstadoCarrito();
        completado.setNombre("Completado");

        Carrito carrito = new Carrito();
        carrito.setIdCarrito(20);
        carrito.setCliente(cliente);
        carrito.setEstadoCarrito(activo);

        EstadoOrden pendiente = new EstadoOrden();
        pendiente.setNombre("Pendiente");

        Producto producto = new Producto();
        producto.setAplicaImpuesto(true);

        ProductoItem item = new ProductoItem();
        item.setProducto(producto);
        item.setSku("SKU-1");
        item.setStock(5);

        CarritoDetalle detalle = new CarritoDetalle();
        detalle.setCarrito(carrito);
        detalle.setProductoItem(item);
        detalle.setCantidad(2);
        detalle.setPrecioUnitario(new BigDecimal("1000.00"));
        detalle.setSubtotal(new BigDecimal("2000.00"));

        when(clienteData.findById(1)).thenReturn(Optional.of(cliente));
        when(direccionData.findByIdDireccionAndCliente_IdCliente(10, 1)).thenReturn(Optional.of(direccion));
        when(carritoData.findCarritoActivoByCliente(1)).thenReturn(Optional.of(carrito));
        when(carritoDetalleData.findByCarrito_IdCarrito(20)).thenReturn(List.of(detalle));
        when(parametroSistemaData.findByNombre("ENVIO_GRATIS_MINIMO"))
            .thenReturn(Optional.of(parametro("50000")));
        when(parametroSistemaData.findByNombre("COSTO_ENVIO"))
            .thenReturn(Optional.of(parametro("3500")));
        when(parametroSistemaData.findByNombre("IMPUESTO_VENTA"))
            .thenReturn(Optional.of(parametro("13")));
        when(estadoOrdenData.findByNombre("Pendiente")).thenReturn(Optional.of(pendiente));
        when(estadoCarritoData.findByNombre("Completado")).thenReturn(Optional.of(completado));
        when(ordenData.save(any(Orden.class))).thenAnswer(invocation -> {
            Orden orden = invocation.getArgument(0);
            if (orden.getIdOrden() == null) {
                orden.setIdOrden(55);
            }
            return orden;
        });

        CheckoutResultDTO result = checkoutBusiness.ejecutarCheckout(1, 10);

        assertEquals(55, result.getIdOrden());
        assertEquals("FAC-000055", result.getNumeroFactura());
        assertEquals(new BigDecimal("3500.00"), result.getCostoEnvio());
        assertFalse(result.isEnvioGratis());
        assertEquals(3, item.getStock());
        assertEquals(completado, carrito.getEstadoCarrito());

        ArgumentCaptor<OrdenDetalle> detalleCaptor = ArgumentCaptor.forClass(OrdenDetalle.class);
        verify(ordenDetalleData).save(detalleCaptor.capture());
        assertEquals(new BigDecimal("260.00"), detalleCaptor.getValue().getImpuesto());
        assertEquals(new BigDecimal("2260.00"), detalleCaptor.getValue().getTotalLinea());
        verify(carritoData).save(carrito);
    }

    private ParametroSistema parametro(String valor) {
        ParametroSistema parametro = new ParametroSistema();
        parametro.setValor(valor);
        return parametro;
    }
}
