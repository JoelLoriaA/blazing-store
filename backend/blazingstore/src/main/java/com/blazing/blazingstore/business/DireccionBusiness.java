package com.blazing.blazingstore.business;

import com.blazing.blazingstore.data.ClienteData;
import com.blazing.blazingstore.data.DireccionData;
import com.blazing.blazingstore.domain.Cliente;
import com.blazing.blazingstore.domain.Direccion;
import com.blazing.blazingstore.dto.DireccionDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DireccionBusiness {

    @Autowired
    private DireccionData direccionData;

    @Autowired
    private ClienteData clienteData;

    @Transactional(readOnly = true)
    public List<Direccion> listarDirecciones(Integer idCliente) {
        return direccionData.findByCliente_IdCliente(idCliente);
    }

    @Transactional
    public Direccion agregarDireccion(Integer idCliente, DireccionDTO dto) {
        Cliente cliente = clienteData.findById(idCliente)
            .orElseThrow(() -> new RuntimeException("Cliente no encontrado: " + idCliente));

        Direccion direccion = new Direccion();
        direccion.setCliente(cliente);
        aplicarDtoADireccion(direccion, dto);
        return direccionData.save(direccion);
    }

    @Transactional
    public Direccion editarDireccion(Integer idCliente, Integer idDireccion, DireccionDTO dto) {
        Direccion direccion = direccionData.findByIdDireccionAndCliente_IdCliente(idDireccion, idCliente)
            .orElseThrow(() -> new RuntimeException(
                "Direccion no encontrada para el cliente autenticado: " + idDireccion));
        aplicarDtoADireccion(direccion, dto);
        return direccionData.save(direccion);
    }

    @Transactional
    public void eliminarDireccion(Integer idCliente, Integer idDireccion) {
        Direccion direccion = direccionData.findByIdDireccionAndCliente_IdCliente(idDireccion, idCliente)
            .orElseThrow(() -> new RuntimeException(
                "Direccion no encontrada para el cliente autenticado: " + idDireccion));
        direccionData.delete(direccion);
    }

    @Transactional
    public Direccion marcarComoPrincipal(Integer idDireccion, Integer idCliente) {
        List<Direccion> todasDelCliente = direccionData.findByCliente_IdCliente(idCliente);

        Direccion principal = todasDelCliente.stream()
            .filter(d -> d.getIdDireccion().equals(idDireccion))
            .findFirst()
            .orElseThrow(() -> new RuntimeException(
                "Direccion " + idDireccion + " no pertenece al cliente " + idCliente));

        todasDelCliente.forEach(d -> d.setPrincipal(false));
        direccionData.saveAll(todasDelCliente);

        principal.setPrincipal(true);
        return direccionData.save(principal);
    }

    private void aplicarDtoADireccion(Direccion d, DireccionDTO dto) {
        d.setProvincia(dto.getProvincia());
        d.setCanton(dto.getCanton());
        d.setDistrito(dto.getDistrito());
        d.setDetalle(dto.getDetalle());
        d.setPrincipal(dto.getPrincipal() != null ? dto.getPrincipal() : false);
    }
}
