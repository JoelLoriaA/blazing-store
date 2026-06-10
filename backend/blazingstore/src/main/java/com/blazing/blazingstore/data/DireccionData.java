package com.blazing.blazingstore.data;

import com.blazing.blazingstore.domain.Direccion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface DireccionData extends JpaRepository<Direccion, Integer> {

    // Lista todas las direcciones del cliente para el checkout
    List<Direccion> findByCliente_IdCliente(Integer idCliente);

    // Pre-selecciona la dirección principal en el checkout
    Optional<Direccion> findByCliente_IdClienteAndPrincipalTrue(Integer idCliente);

    Optional<Direccion> findByIdDireccionAndCliente_IdCliente(Integer idDireccion, Integer idCliente);
}
