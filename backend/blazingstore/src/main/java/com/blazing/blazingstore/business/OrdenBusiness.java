package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.EstadoOrdenData;
import com.blazing.blazingstore.data.OrdenData;
import com.blazing.blazingstore.domain.EstadoOrden;
import com.blazing.blazingstore.domain.Orden;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class OrdenBusiness {

    @Autowired
    private OrdenData ordenData;

    @Autowired
    private EstadoOrdenData estadoOrdenData;

    @Transactional(readOnly = true)
    public Orden obtenerOrden(Integer idOrden) {
        return ordenData.findById(idOrden)
            .orElseThrow(() -> new RuntimeException("Orden no encontrada: " + idOrden));
    }

    @Transactional(readOnly = true)
    public List<Orden> obtenerOrdenesPorCliente(Integer idCliente) {
        return ordenData.findByCliente_IdClienteOrderByFechaDesc(idCliente);
    }

    @Transactional(readOnly = true)
    public List<Orden> listarTodasLasOrdenes() {
        return ordenData.findAll();
    }

    @Transactional
    public Orden cambiarEstadoOrden(Integer idOrden, Integer idEstadoOrden) {
        Orden orden = ordenData.findById(idOrden)
            .orElseThrow(() -> new RuntimeException("Orden no encontrada: " + idOrden));

        EstadoOrden nuevoEstado = estadoOrdenData.findById(idEstadoOrden)
            .orElseThrow(() -> new RuntimeException("Estado de orden no encontrado: " + idEstadoOrden));

        orden.setEstadoOrden(nuevoEstado);
        return ordenData.save(orden);
    }
}
