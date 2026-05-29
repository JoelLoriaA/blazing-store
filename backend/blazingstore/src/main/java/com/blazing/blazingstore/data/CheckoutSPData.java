// Llama: sp_checkout
// sp_checkout llama sp_actualizar_stock internamente
package com.blazing.blazingstore.data;

import com.blazing.blazingstore.dto.CheckoutResultDTO;
import jakarta.persistence.EntityManager;
import jakarta.persistence.ParameterMode;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.StoredProcedureQuery;
import org.springframework.stereotype.Repository;

@Repository
public class CheckoutSPData {

    @PersistenceContext
    private EntityManager em;

    // Ejecuta el checkout completo en una sola transacción:
    // verifica stock → crea orden → inserta detalles →
    // actualiza stock → convierte carrito → genera factura
    // Retorna id_orden y numero_factura generados
    public CheckoutResultDTO ejecutarCheckout(Integer idCliente,
                                              Integer idDireccion,
                                              java.math.BigDecimal costoEnvio) {

        StoredProcedureQuery query = em
            .createStoredProcedureQuery("sp_checkout");

        query.registerStoredProcedureParameter("p_id_cliente",     Integer.class,        ParameterMode.IN);
        query.registerStoredProcedureParameter("p_id_direccion",   Integer.class,        ParameterMode.IN);
        query.registerStoredProcedureParameter("p_costo_envio",    java.math.BigDecimal.class, ParameterMode.IN);
        query.registerStoredProcedureParameter("p_id_orden",       Integer.class,        ParameterMode.OUT);
        query.registerStoredProcedureParameter("p_numero_factura", String.class,         ParameterMode.OUT);

        query.setParameter("p_id_cliente",   idCliente);
        query.setParameter("p_id_direccion", idDireccion);
        query.setParameter("p_costo_envio",  costoEnvio);

        query.execute();

        Integer idOrden       = (Integer) query.getOutputParameterValue("p_id_orden");
        String  numeroFactura = (String)  query.getOutputParameterValue("p_numero_factura");

        // DTO simple para retornar los dos valores al Service
        return new CheckoutResultDTO(idOrden, numeroFactura);
    }
}
