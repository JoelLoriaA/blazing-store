package com.blazing.blazingstore.data;

import jakarta.persistence.EntityManager;
import jakarta.persistence.ParameterMode;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.StoredProcedureQuery;
import org.springframework.stereotype.Repository;

@Repository
public class CarritoSPData {

    @PersistenceContext
    private EntityManager em;

    // Agrega un ítem al carrito del cliente
    // Valida stock, crea carrito si no existe,
    // actualiza cantidad si el ítem ya estaba en el carrito
    // Retorna el id_carrito_detalle generado o actualizado
    public Integer agregarAlCarrito(Integer idCliente,
                                    Integer idProductoItem,
                                    Integer cantidad) {
        StoredProcedureQuery query = em
            .createStoredProcedureQuery("sp_agregar_carrito");

        query.registerStoredProcedureParameter("p_id_cliente",         Integer.class, ParameterMode.IN);
        query.registerStoredProcedureParameter("p_id_producto_item",   Integer.class, ParameterMode.IN);
        query.registerStoredProcedureParameter("p_cantidad",           Integer.class, ParameterMode.IN);
        query.registerStoredProcedureParameter("p_id_carrito_detalle", Integer.class, ParameterMode.OUT);

        query.setParameter("p_id_cliente",       idCliente);
        query.setParameter("p_id_producto_item", idProductoItem);
        query.setParameter("p_cantidad",         cantidad);

        query.execute();

        return (Integer) query.getOutputParameterValue("p_id_carrito_detalle");
    }
}

