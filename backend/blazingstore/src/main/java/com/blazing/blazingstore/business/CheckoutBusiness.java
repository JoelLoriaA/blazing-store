package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.CarritoData;
import com.blazing.blazingstore.data.CarritoDetalleData;
import com.blazing.blazingstore.data.CheckoutSPData;
import com.blazing.blazingstore.data.ParametroSistemaData;
import com.blazing.blazingstore.domain.Carrito;
import com.blazing.blazingstore.domain.CarritoDetalle;
import com.blazing.blazingstore.dto.CheckoutResultDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CheckoutBusiness {

    @Autowired
    private CheckoutSPData checkoutSPData;

    @Autowired
    private ParametroSistemaData parametroSistemaData;

    @Autowired
    private CarritoData carritoData;

    @Autowired
    private CarritoDetalleData carritoDetalleData;

    @Transactional
    public CheckoutResultDTO ejecutarCheckout(Integer idCliente, Integer idDireccion) {
        Carrito carrito = carritoData.findCarritoActivoByCliente(idCliente)
            .orElseThrow(() -> new RuntimeException("No hay carrito activo para el cliente: " + idCliente));

        List<CarritoDetalle> detalles = carritoDetalleData
            .findByCarrito_IdCarrito(carrito.getIdCarrito());

        if (detalles.isEmpty()) {
            throw new RuntimeException("El carrito del cliente " + idCliente + " está vacío");
        }

        BigDecimal subtotal = detalles.stream()
            .map(CarritoDetalle::getSubtotal)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal minimoEnvioGratis = new BigDecimal(
            parametroSistemaData.findByNombre("ENVIO_GRATIS_MINIMO")
                .orElseThrow(() -> new RuntimeException("Parámetro ENVIO_GRATIS_MINIMO no configurado"))
                .getValor()
        );

        BigDecimal tarifaEnvio = new BigDecimal(
            parametroSistemaData.findByNombre("COSTO_ENVIO")
                .orElseThrow(() -> new RuntimeException("Parámetro COSTO_ENVIO no configurado"))
                .getValor()
        );

        boolean envioGratis = subtotal.compareTo(minimoEnvioGratis) >= 0;
        BigDecimal costoEnvio = envioGratis ? BigDecimal.ZERO : tarifaEnvio;

        CheckoutResultDTO resultado = checkoutSPData.ejecutarCheckout(idCliente, idDireccion, costoEnvio);
        resultado.setCostoEnvio(costoEnvio);
        resultado.setEnvioGratis(envioGratis);
        return resultado;
    }
}
