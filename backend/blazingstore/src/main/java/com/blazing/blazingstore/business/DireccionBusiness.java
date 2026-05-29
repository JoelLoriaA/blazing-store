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
    public Direccion editarDireccion(Integer idDireccion, DireccionDTO dto) {
        Direccion direccion = direccionData.findById(idDireccion)
            .orElseThrow(() -> new RuntimeException("Dirección no encontrada: " + idDireccion));
        aplicarDtoADireccion(direccion, dto);
        return direccionData.save(direccion);
    }

    @Transactional
    public void eliminarDireccion(Integer idDireccion) {
        if (!direccionData.existsById(idDireccion)) {
            throw new RuntimeException("Dirección no encontrada: " + idDireccion);
        }
        direccionData.deleteById(idDireccion);
    }

    // Garantiza que solo una dirección sea principal por cliente.
    // Primero pone todas en false, luego marca la seleccionada como true.
    @Transactional
    public Direccion marcarComoPrincipal(Integer idDireccion, Integer idCliente) {
        List<Direccion> todasDelCliente = direccionData.findByCliente_IdCliente(idCliente);

        todasDelCliente.forEach(d -> d.setPrincipal(false));
        direccionData.saveAll(todasDelCliente);

        Direccion principal = todasDelCliente.stream()
            .filter(d -> d.getIdDireccion().equals(idDireccion))
            .findFirst()
            .orElseThrow(() -> new RuntimeException(
                "Dirección " + idDireccion + " no pertenece al cliente " + idCliente));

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
