// Llama: sp_reporte_clientes_mes
//        sp_top_productos_categoria
// Retorna listas de Object[] que el Service convierte a DTO
package com.blazing.blazingstore.data;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.StoredProcedureQuery;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public class ReporteData {

    @PersistenceContext
    private EntityManager em;

    // Reporte 1: ventas por cliente en el último mes
    // Retorna columnas: id_cliente | nombre_cliente | total_comprado
    // El Service mapea esto a ReporteClienteDTO
    @SuppressWarnings("unchecked")
    public List<Object[]> reporteClientesMes() {
        StoredProcedureQuery query = em
            .createStoredProcedureQuery("sp_reporte_clientes_mes");

        query.execute();

        return query.getResultList();
    }

    // Reporte 2: top 2 productos por categoría en el último mes
    // Retorna columnas: id_categoria | nombre_categoria |
    //                   id_producto  | nombre_producto  |
    //                   total_vendido | ranking
    // El Service mapea esto a ReporteTopProductoDTO
    @SuppressWarnings("unchecked")
    public List<Object[]> topProductosPorCategoria() {
        StoredProcedureQuery query = em
            .createStoredProcedureQuery("sp_top_productos_categoria");

        query.execute();

        return query.getResultList();
    }
}

